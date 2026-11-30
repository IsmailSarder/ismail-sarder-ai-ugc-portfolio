import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Factor, Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase.ts';
import {
  checkRateLimit,
  clearRateLimit,
  recordRateLimitFailure,
  validateStrongPassword,
} from '../lib/security.ts';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ADMIN_IDLE_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes inactivity timeout

const RAW_ADMIN_UUID = (
  import.meta.env.VITE_ADMIN_UUID ||
  import.meta.env.VITE_SUPABASE_ADMIN_UUID ||
  ''
)
  .trim()
  .toLowerCase();

export const CONFIGURED_ADMIN_UUID = UUID_REGEX.test(RAW_ADMIN_UUID) ? RAW_ADMIN_UUID : '';
export const IS_ADMIN_UUID_CONFIGURED = Boolean(CONFIGURED_ADMIN_UUID);

const RAW_ADMIN_EMAILS = [
  'hossenmeismail@gmail.com',
  import.meta.env.VITE_ADMIN_EMAIL || '',
]
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export const AUTHORIZED_ADMIN_EMAILS = Array.from(new Set(RAW_ADMIN_EMAILS));

export function isAuthorizedAdminUser(candidate: User | null | undefined): boolean {
  if (!candidate || !candidate.id) return false;

  // Require verified/confirmed email identity before granting studio owner privileges
  const isConfirmed = Boolean(candidate.email_confirmed_at || candidate.confirmed_at);
  if (!isConfirmed) return false;

  // Always enforce the authorized owner email allowlist (even when UUID is configured)
  const email = (candidate.email || '').trim().toLowerCase();
  if (!email || !AUTHORIZED_ADMIN_EMAILS.includes(email)) {
    return false;
  }

  if (IS_ADMIN_UUID_CONFIGURED) {
    const userUuid = candidate.id.trim().toLowerCase();
    return userUuid === CONFIGURED_ADMIN_UUID;
  }

  return true;
}

export interface VerifiedAdminSessionResult {
  ok: boolean;
  user: User | null;
  mfaRequired: boolean;
  mfaFactorId: string | null;
  aal: 'aal1' | 'aal2' | null;
  error: string | null;
}

/**
 * Server-verified JWT + owner email/UUID + MFA AAL2 check.
 * Used by both AuthContext and admin data/storage services.
 */
export async function verifyServerAdminSession(): Promise<VerifiedAdminSessionResult> {
  try {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    const verifiedUser = userData?.user ?? null;

    if (userError || !verifiedUser) {
      return {
        ok: false,
        user: null,
        mfaRequired: false,
        mfaFactorId: null,
        aal: null,
        error: 'Authentication required. Please sign in again.',
      };
    }

    if (!isAuthorizedAdminUser(verifiedUser)) {
      return {
        ok: false,
        user: null,
        mfaRequired: false,
        mfaFactorId: null,
        aal: null,
        error: 'Access denied: this account is not authorized to access the studio admin.',
      };
    }

    const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    const currentAal = (aalData?.currentLevel as 'aal1' | 'aal2' | null) ?? null;
    const nextAal = (aalData?.nextLevel as 'aal1' | 'aal2' | null) ?? null;

    if (nextAal === 'aal2' && currentAal !== 'aal2') {
      const { data: factorData } = await supabase.auth.mfa.listFactors();
      const verifiedTotp = (factorData?.totp || []).find((f) => f.status === 'verified') || null;
      return {
        ok: false,
        user: verifiedUser,
        mfaRequired: true,
        mfaFactorId: verifiedTotp?.id ?? null,
        aal: currentAal,
        error: 'Two-factor authentication code verification required.',
      };
    }

    return {
      ok: true,
      user: verifiedUser,
      mfaRequired: false,
      mfaFactorId: null,
      aal: currentAal,
      error: null,
    };
  } catch {
    return {
      ok: false,
      user: null,
      mfaRequired: false,
      mfaFactorId: null,
      aal: null,
      error: 'Unable to verify authentication session.',
    };
  }
}

interface TotpEnrollmentResult {
  factorId: string;
  qrCode: string;
  secret: string;
  uri: string;
  error: Error | null;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAdmin: boolean;
  mfaRequired: boolean;
  mfaFactorId: string | null;
  mfaFactors: Factor[];
  aal: 'aal1' | 'aal2' | null;
  isPasswordRecovery: boolean;
  authError: string | null;
  adminUuidConfigured: boolean;
  configuredAdminUuid: string | null;
  signIn: (email: string, password: string) => Promise<{ error: Error | null; mfaRequired?: boolean }>;
  verifyMfaCode: (code: string) => Promise<{ error: Error | null }>;
  enrollTotpMfa: () => Promise<TotpEnrollmentResult>;
  confirmTotpEnrollment: (factorId: string, code: string) => Promise<{ error: Error | null }>;
  unenrollTotpMfa: (factorId: string) => Promise<{ error: Error | null }>;
  refreshMfaFactors: () => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: Error | null }>;
  completePasswordRecovery: (newPassword: string) => Promise<{ error: Error | null }>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [mfaRequired, setMfaRequired] = useState(false);
  const [mfaFactorId, setMfaFactorId] = useState<string | null>(null);
  const [mfaFactors, setMfaFactors] = useState<Factor[]>([]);
  const [aal, setAal] = useState<'aal1' | 'aal2' | null>(null);
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false);

  const loadMfaFactors = useCallback(async () => {
    try {
      const { data } = await supabase.auth.mfa.listFactors();
      setMfaFactors(data?.totp || []);
    } catch {
      setMfaFactors([]);
    }
  }, []);

  const verifyAndApplySession = useCallback(
    async (nextSession: Session | null, eventName?: string) => {
      if (eventName === 'PASSWORD_RECOVERY') {
        setIsPasswordRecovery(true);
      }

      if (!nextSession || !nextSession.user) {
        setSession(null);
        setUser(null);
        setMfaRequired(false);
        setMfaFactorId(null);
        setMfaFactors([]);
        setAal(null);
        setLoading(false);
        return;
      }

      const check = await verifyServerAdminSession();
      if (!check.user) {
        await supabase.auth.signOut().catch(() => {});
        if (check.error && !check.error.startsWith('Authentication required')) {
          setAuthError(check.error);
        }
        setSession(null);
        setUser(null);
        setMfaRequired(false);
        setMfaFactorId(null);
        setMfaFactors([]);
        setAal(null);
        setLoading(false);
        return;
      }

      setAuthError(null);
      setSession(nextSession);
      setUser(check.user);
      setMfaRequired(check.mfaRequired);
      setMfaFactorId(check.mfaFactorId);
      setAal(check.aal);
      await loadMfaFactors();
      setLoading(false);
    },
    [loadMfaFactors]
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('ismail_studio_admin_auth');
      } catch {
        // Ignore storage errors
      }
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data: { session: activeSession } }) => {
        if (mounted) {
          void verifyAndApplySession(activeSession);
        }
      })
      .catch(() => {
        if (mounted) {
          setSession(null);
          setUser(null);
          setLoading(false);
        }
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, activeSession) => {
      if (mounted) {
        void verifyAndApplySession(activeSession, event);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [verifyAndApplySession]);

  const signOut = useCallback(async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.warn('Signout error:', e);
    }
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('ismail_studio_admin_auth');
      } catch {
        // Ignore storage errors
      }
    }
    setUser(null);
    setSession(null);
    setMfaRequired(false);
    setMfaFactorId(null);
    setMfaFactors([]);
    setAal(null);
    setIsPasswordRecovery(false);
    setAuthError(null);
  }, []);

  // Inactivity timeout on authenticated admin sessions
  useEffect(() => {
    if (!user || !session || typeof window === 'undefined') return;

    let timer: number | undefined;
    const resetIdleTimer = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setAuthError('Session signed out due to 30 minutes of inactivity.');
        void signOut();
      }, ADMIN_IDLE_TIMEOUT_MS);
    };

    const events = ['mousedown', 'keydown', 'touchstart', 'scroll'];
    events.forEach((evt) => window.addEventListener(evt, resetIdleTimer, { passive: true }));
    resetIdleTimer();

    return () => {
      if (timer) window.clearTimeout(timer);
      events.forEach((evt) => window.removeEventListener(evt, resetIdleTimer));
    };
  }, [user, session, signOut]);

  const signIn = async (email: string, password: string) => {
    try {
      setAuthError(null);
      const rateCheck = checkRateLimit('admin_login');
      if (!rateCheck.allowed) {
        const msg = `Too many failed sign-in attempts. Wait ${rateCheck.retryAfterSeconds}s before trying again.`;
        setAuthError(msg);
        return { error: new Error(msg) };
      }

      const normalizedEmail = email.trim().toLowerCase();
      if (!normalizedEmail || !password) {
        return { error: new Error('Please enter both your admin email and password.') };
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });

      if (error || !data.user || !data.session) {
        const penalty = recordRateLimitFailure('admin_login', 5, 15 * 60 * 1000, 30 * 1000);
        const msg = penalty.locked
          ? `Too many failed sign-in attempts. Locked for ${penalty.retryAfterSeconds}s.`
          : 'Invalid email or password.';
        setAuthError(msg);
        return { error: new Error(msg) };
      }

      if (!isAuthorizedAdminUser(data.user)) {
        await supabase.auth.signOut().catch(() => {});
        recordRateLimitFailure('admin_login', 5, 15 * 60 * 1000, 30 * 1000);
        const deniedMsg =
          'Access denied. Only the verified studio owner account can access the Admin Dashboard.';
        setAuthError(deniedMsg);
        setUser(null);
        setSession(null);
        return { error: new Error(deniedMsg) };
      }

      clearRateLimit('admin_login');
      const check = await verifyServerAdminSession();
      setUser(check.user ?? data.user);
      setSession(data.session);
      setMfaRequired(check.mfaRequired);
      setMfaFactorId(check.mfaFactorId);
      setAal(check.aal);
      await loadMfaFactors();
      setAuthError(null);
      return { error: null, mfaRequired: check.mfaRequired };
    } catch (err) {
      return {
        error: err instanceof Error ? err : new Error('Authentication service error.'),
      };
    }
  };

  const verifyMfaCode = async (code: string) => {
    try {
      setAuthError(null);
      const rateCheck = checkRateLimit('admin_mfa');
      if (!rateCheck.allowed) {
        const msg = `Too many invalid 2FA codes. Wait ${rateCheck.retryAfterSeconds}s before retrying.`;
        setAuthError(msg);
        return { error: new Error(msg) };
      }

      const cleanCode = code.replace(/\s+/g, '');
      if (!/^\d{6}$/.test(cleanCode)) {
        return { error: new Error('Enter the 6-digit verification code from your authenticator app.') };
      }

      let targetFactorId = mfaFactorId;
      if (!targetFactorId) {
        const { data: factors } = await supabase.auth.mfa.listFactors();
        const verifiedTotp = (factors?.totp || []).find((f) => f.status === 'verified');
        targetFactorId = verifiedTotp?.id ?? null;
      }

      if (!targetFactorId) {
        return { error: new Error('No verified 2FA authenticator factor was found for this account.') };
      }

      const { error } = await supabase.auth.mfa.challengeAndVerify({
        factorId: targetFactorId,
        code: cleanCode,
      });

      if (error) {
        const penalty = recordRateLimitFailure('admin_mfa', 5, 15 * 60 * 1000, 30 * 1000);
        const msg = penalty.locked
          ? `Too many invalid 2FA attempts. Locked for ${penalty.retryAfterSeconds}s.`
          : error.message || 'Invalid verification code.';
        setAuthError(msg);
        return { error: new Error(msg) };
      }

      clearRateLimit('admin_mfa');
      const {
        data: { session: refreshedSession },
      } = await supabase.auth.getSession();
      await verifyAndApplySession(refreshedSession);
      return { error: null };
    } catch (err) {
      return { error: err instanceof Error ? err : new Error('2FA verification failed.') };
    }
  };

  const enrollTotpMfa = async (): Promise<TotpEnrollmentResult> => {
    try {
      const { data, error } = await supabase.auth.mfa.enroll({
        factorType: 'totp',
        friendlyName: 'Studio Owner Authenticator',
      });
      if (error || !data) {
        return {
          factorId: '',
          qrCode: '',
          secret: '',
          uri: '',
          error: new Error(error?.message || 'Unable to start 2FA enrollment.'),
        };
      }
      return {
        factorId: data.id,
        qrCode: data.totp.qr_code,
        secret: data.totp.secret,
        uri: data.totp.uri,
        error: null,
      };
    } catch (err) {
      return {
        factorId: '',
        qrCode: '',
        secret: '',
        uri: '',
        error: err instanceof Error ? err : new Error('Failed to start 2FA setup.'),
      };
    }
  };

  const confirmTotpEnrollment = async (factorId: string, code: string) => {
    try {
      const cleanCode = code.replace(/\s+/g, '');
      if (!/^\d{6}$/.test(cleanCode)) {
        return { error: new Error('Please enter a valid 6-digit authenticator code.') };
      }
      const { error } = await supabase.auth.mfa.challengeAndVerify({
        factorId,
        code: cleanCode,
      });
      if (error) {
        return { error: new Error(error.message || 'Failed to verify 2FA code.') };
      }
      const {
        data: { session: refreshedSession },
      } = await supabase.auth.getSession();
      await verifyAndApplySession(refreshedSession);
      return { error: null };
    } catch (err) {
      return { error: err instanceof Error ? err : new Error('Failed to confirm 2FA setup.') };
    }
  };

  const unenrollTotpMfa = async (factorId: string) => {
    try {
      const { error } = await supabase.auth.mfa.unenroll({ factorId });
      if (error) {
        return { error: new Error(error.message) };
      }
      await loadMfaFactors();
      const {
        data: { session: refreshedSession },
      } = await supabase.auth.getSession();
      await verifyAndApplySession(refreshedSession);
      return { error: null };
    } catch (err) {
      return { error: err instanceof Error ? err : new Error('Failed to remove 2FA factor.') };
    }
  };

  const resetPassword = async (email: string) => {
    try {
      const rateCheck = checkRateLimit('password_reset');
      if (!rateCheck.allowed) {
        return {
          error: new Error(
            `Password reset cooldown active. Please wait ${rateCheck.retryAfterSeconds}s.`
          ),
        };
      }

      const normalizedEmail = email.trim().toLowerCase();
      if (!AUTHORIZED_ADMIN_EMAILS.includes(normalizedEmail)) {
        recordRateLimitFailure('password_reset', 3, 15 * 60 * 1000, 60 * 1000);
        return { error: new Error('Password recovery is restricted to the registered studio owner email.') };
      }

      recordRateLimitFailure('password_reset', 3, 15 * 60 * 1000, 60 * 1000);
      const { error } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
        redirectTo: `${window.location.origin}/#admin`,
      });
      return { error: error ? new Error(error.message) : null };
    } catch (err) {
      return {
        error: err instanceof Error ? err : new Error('Failed to send reset link.'),
      };
    }
  };

  const completePasswordRecovery = async (newPassword: string) => {
    try {
      const check = validateStrongPassword(newPassword);
      if (!check.valid) {
        return { error: new Error(check.reason || 'Password does not meet complexity requirements.') };
      }
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        return { error: new Error(error.message) };
      }
      setIsPasswordRecovery(false);
      return { error: null };
    } catch (err) {
      return {
        error: err instanceof Error ? err : new Error('Failed to update password.'),
      };
    }
  };

  const isAdmin = Boolean(
    user &&
      session &&
      isAuthorizedAdminUser(user) &&
      !mfaRequired &&
      !isPasswordRecovery
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        isAdmin,
        mfaRequired,
        mfaFactorId,
        mfaFactors,
        aal,
        isPasswordRecovery,
        authError,
        adminUuidConfigured: IS_ADMIN_UUID_CONFIGURED,
        configuredAdminUuid: IS_ADMIN_UUID_CONFIGURED ? CONFIGURED_ADMIN_UUID : null,
        signIn,
        verifyMfaCode,
        enrollTotpMfa,
        confirmTotpEnrollment,
        unenrollTotpMfa,
        refreshMfaFactors: loadMfaFactors,
        signOut,
        resetPassword,
        completePasswordRecovery,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
