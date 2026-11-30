// Shared security utilities: URL validation, text sanitization, magic-byte file verification,
// storage path traversal guards, password strength validation, and client rate limiting.
// All browser storage access is guarded for SSR/prerender safety.

const CONTROL_CHAR_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const EMAIL_REGEX = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

export const ALLOWED_IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp']);
export const ALLOWED_VIDEO_EXTENSIONS = new Set(['mp4', 'mov', 'webm', 'm4v']);
export const BLOCKED_DANGEROUS_EXTENSIONS = new Set([
  'svg',
  'html',
  'htm',
  'xhtml',
  'js',
  'mjs',
  'cjs',
  'ts',
  'jsx',
  'tsx',
  'php',
  'phtml',
  'exe',
  'bat',
  'cmd',
  'sh',
  'ps1',
  'dll',
  'msi',
  'jar',
]);

export function sanitizeText(value: unknown, maxLength = 2000): string {
  if (typeof value !== 'string') return '';
  return value.replace(CONTROL_CHAR_REGEX, '').trim().slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  const clean = sanitizeText(email, 254).toLowerCase();
  return clean.length > 3 && clean.length <= 254 && EMAIL_REGEX.test(clean);
}

export interface SafeUrlOptions {
  allowRelative?: boolean;
  allowBlob?: boolean;
  allowedProtocols?: string[];
}

export function isSafeHttpUrl(rawUrl: unknown, options: SafeUrlOptions = {}): boolean {
  if (typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.replace(CONTROL_CHAR_REGEX, '').trim();
  if (!trimmed) return false;

  // Reject scheme smuggling via leading whitespace/control chars or protocol-relative URLs
  if (trimmed.startsWith('//')) return false;

  if (options.allowRelative && trimmed.startsWith('/')) {
    return !trimmed.includes('..') && !trimmed.includes('\\');
  }

  if (options.allowBlob && trimmed.startsWith('blob:')) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    const allowed = options.allowedProtocols ?? ['https:', 'http:'];
    return allowed.includes(parsed.protocol.toLowerCase());
  } catch {
    return false;
  }
}

export function sanitizeHttpUrl(
  rawUrl: unknown,
  options: SafeUrlOptions = {}
): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.replace(CONTROL_CHAR_REGEX, '').trim();
  if (!trimmed) return null;
  if (!isSafeHttpUrl(trimmed, options)) return null;
  return trimmed;
}

export function isValidStoragePath(path: unknown): path is string {
  if (typeof path !== 'string') return false;
  const trimmed = path.trim();
  if (!trimmed || trimmed.length > 512) return false;
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('\\') ||
    trimmed.includes('..') ||
    trimmed.includes('\\') ||
    trimmed.includes('\0') ||
    trimmed.includes('{') ||
    trimmed.includes('?') ||
    trimmed.includes('#')
  ) {
    return false;
  }
  return /^[a-zA-Z0-9][a-zA-Z0-9/_\-.]*$/.test(trimmed);
}

export function sanitizeUploadFilename(filename: string, fallbackExt: string): string {
  const parts = (filename || '').split('.');
  const rawExt = parts.length > 1 ? (parts.pop() || '').toLowerCase().replace(/[^a-z0-9]/g, '') : '';
  const safeExt = rawExt && !BLOCKED_DANGEROUS_EXTENSIONS.has(rawExt) ? rawExt : fallbackExt;
  const baseName = parts
    .join('.')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^[._-]+/, '')
    .slice(0, 60);
  return `${baseName || 'media'}.${safeExt}`;
}

export function validateStrongPassword(password: string): {
  valid: boolean;
  reason?: string;
} {
  if (typeof password !== 'string' || password.length < 12) {
    return { valid: false, reason: 'Password must be at least 12 characters long.' };
  }
  if (password.length > 128) {
    return { valid: false, reason: 'Password must be 128 characters or fewer.' };
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, reason: 'Password must include at least one lowercase letter.' };
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, reason: 'Password must include at least one uppercase letter.' };
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, reason: 'Password must include at least one number.' };
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return { valid: false, reason: 'Password must include at least one symbol.' };
  }
  return { valid: true };
}

function matchesAscii(bytes: Uint8Array, offset: number, ascii: string): boolean {
  if (bytes.length < offset + ascii.length) return false;
  for (let i = 0; i < ascii.length; i++) {
    if (bytes[offset + i] !== ascii.charCodeAt(i)) return false;
  }
  return true;
}

function detectImageSignature(bytes: Uint8Array): 'jpeg' | 'png' | 'webp' | null {
  if (bytes.length < 12) return null;
  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'jpeg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return 'png';
  }
  // WebP: RIFF....WEBP
  if (matchesAscii(bytes, 0, 'RIFF') && matchesAscii(bytes, 8, 'WEBP')) {
    return 'webp';
  }
  return null;
}

function detectVideoSignature(bytes: Uint8Array): 'mp4' | 'webm' | null {
  if (bytes.length < 12) return null;
  // ISO Base Media File Format (MP4 / MOV / M4V): size(4) + 'ftyp'
  if (matchesAscii(bytes, 4, 'ftyp')) {
    return 'mp4';
  }
  // Matroska / WebM EBML header: 1A 45 DF A3
  if (
    bytes[0] === 0x1a &&
    bytes[1] === 0x45 &&
    bytes[2] === 0xdf &&
    bytes[3] === 0xa3
  ) {
    return 'webm';
  }
  return null;
}

function containsMarkupOrScriptSignature(bytes: Uint8Array): boolean {
  const sample = new TextDecoder('utf-8', { fatal: false })
    .decode(bytes.slice(0, 64))
    .trimStart()
    .toLowerCase();
  return (
    sample.startsWith('<svg') ||
    sample.startsWith('<?xml') ||
    sample.startsWith('<!doctype') ||
    sample.startsWith('<html') ||
    sample.startsWith('<script')
  );
}

export async function validateMediaFile(
  file: File,
  kind: 'image' | 'video',
  maxSizeBytes: number
): Promise<{ valid: boolean; error?: string }> {
  if (!file || typeof file.name !== 'string') {
    return { valid: false, error: 'Invalid file selected.' };
  }

  if (file.size <= 0) {
    return { valid: false, error: 'Selected file is empty.' };
  }

  if (file.size > maxSizeBytes) {
    const mb = Math.round((maxSizeBytes / (1024 * 1024)) * 10) / 10;
    return { valid: false, error: `File size exceeds the ${mb} MB security limit.` };
  }

  const ext = (file.name.split('.').pop() || '').trim().toLowerCase();
  if (!ext || BLOCKED_DANGEROUS_EXTENSIONS.has(ext)) {
    return { valid: false, error: 'This file format is blocked for security reasons.' };
  }

  const allowedExts = kind === 'image' ? ALLOWED_IMAGE_EXTENSIONS : ALLOWED_VIDEO_EXTENSIONS;
  if (!allowedExts.has(ext)) {
    return {
      valid: false,
      error:
        kind === 'image'
          ? 'Unsupported image extension. Allowed: JPG, JPEG, PNG, WebP.'
          : 'Unsupported video extension. Allowed: MP4, MOV, WebM, M4V.',
    };
  }

  const mime = (file.type || '').trim().toLowerCase();
  if (kind === 'image') {
    if (mime && !['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(mime)) {
      return { valid: false, error: 'Invalid image MIME type. Only JPG, PNG, and WebP are permitted.' };
    }
  } else {
    if (
      mime &&
      !['video/mp4', 'video/quicktime', 'video/webm', 'video/x-m4v'].includes(mime)
    ) {
      return { valid: false, error: 'Invalid video MIME type. Only MP4, MOV, and WebM are permitted.' };
    }
  }

  try {
    const headerBuffer = await file.slice(0, 64).arrayBuffer();
    const bytes = new Uint8Array(headerBuffer);

    if (containsMarkupOrScriptSignature(bytes)) {
      return { valid: false, error: 'Active markup or SVG payloads cannot be uploaded.' };
    }

    if (kind === 'image') {
      const detected = detectImageSignature(bytes);
      if (!detected) {
        return {
          valid: false,
          error: 'File content failed image signature verification (JPG, PNG, or WebP required).',
        };
      }
    } else {
      const detected = detectVideoSignature(bytes);
      if (!detected) {
        return {
          valid: false,
          error: 'File content failed video signature verification (MP4, MOV, or WebM required).',
        };
      }
    }
  } catch {
    return { valid: false, error: 'Unable to verify file header signature.' };
  }

  return { valid: true };
}

interface RateLimitRecord {
  failures: number[];
  lockedUntil: number;
}

const memoryRateLimits = new Map<string, RateLimitRecord>();

function readRateLimitRecord(storageKey: string): RateLimitRecord {
  const fallback: RateLimitRecord = memoryRateLimits.get(storageKey) || {
    failures: [],
    lockedUntil: 0,
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.sessionStorage.getItem(`rl_${storageKey}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<RateLimitRecord>;
    return {
      failures: Array.isArray(parsed.failures)
        ? parsed.failures.filter((ts): ts is number => typeof ts === 'number')
        : [],
      lockedUntil: typeof parsed.lockedUntil === 'number' ? parsed.lockedUntil : 0,
    };
  } catch {
    return fallback;
  }
}

function writeRateLimitRecord(storageKey: string, record: RateLimitRecord): void {
  memoryRateLimits.set(storageKey, record);
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(`rl_${storageKey}`, JSON.stringify(record));
  } catch {
    // Ignore storage quota errors
  }
}

export function checkRateLimit(
  bucketKey: string,
  windowMs = 15 * 60 * 1000
): { allowed: boolean; retryAfterSeconds: number; recentAttempts: number } {
  const now = Date.now();
  const record = readRateLimitRecord(bucketKey);
  const activeFailures = record.failures.filter((ts) => now - ts < windowMs);

  if (record.lockedUntil > now) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((record.lockedUntil - now) / 1000)),
      recentAttempts: activeFailures.length,
    };
  }

  return {
    allowed: true,
    retryAfterSeconds: 0,
    recentAttempts: activeFailures.length,
  };
}

export function recordRateLimitFailure(
  bucketKey: string,
  maxAttempts = 5,
  windowMs = 15 * 60 * 1000,
  baseCooldownMs = 30 * 1000
): { locked: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const record = readRateLimitRecord(bucketKey);
  const failures = [...record.failures.filter((ts) => now - ts < windowMs), now];

  let lockedUntil = record.lockedUntil > now ? record.lockedUntil : 0;
  if (failures.length >= maxAttempts) {
    const multiplier = Math.min(8, Math.pow(2, failures.length - maxAttempts));
    lockedUntil = Math.max(lockedUntil, now + baseCooldownMs * multiplier);
  }

  writeRateLimitRecord(bucketKey, { failures, lockedUntil });

  if (lockedUntil > now) {
    return {
      locked: true,
      retryAfterSeconds: Math.max(1, Math.ceil((lockedUntil - now) / 1000)),
    };
  }
  return { locked: false, retryAfterSeconds: 0 };
}

export function clearRateLimit(bucketKey: string): void {
  memoryRateLimits.delete(bucketKey);
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(`rl_${bucketKey}`);
  } catch {
    // Ignore storage errors
  }
}
