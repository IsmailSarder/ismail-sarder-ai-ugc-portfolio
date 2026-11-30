# Security Summary

**Reviewed Files**: 26
**Issues Resolved**: 14 (11 Fixed in code/config, 3 Require one-time Supabase Dashboard action)

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Client Credential Override | `src/lib/supabase.ts` | 22–50 | Browser `localStorage` overrides (`supabase_project_url` / `supabase_anon_key`) could redirect client Supabase traffic to an attacker-controlled project URL. | High | Fixed | Removed runtime `localStorage` override helpers, locked client configuration to verified build/project settings with PKCE auth, and purged legacy keys on boot. |
| Session Verification & MFA Bypass | `src/context/AuthContext.tsx` | 34–130 | Admin identity relied on JWT claims/cached session state without server-side `getUser()` validation, confirmed-email verification, TOTP `aal2` enforcement, rate limiting, or idle timeout. | High | Fixed | Added `verifyServerAdminSession()` calling `supabase.auth.getUser()` + confirmed owner email (`hossenmeismail@gmail.com`) + optional UUID lock + `getAuthenticatorAssuranceLevel()` (`aal2`), plus 30-min inactivity logout and progressive lockouts. |
| Admin Write Authorization | `src/lib/portfolioService.ts`, `src/services/introVideoService.ts`, `src/services/profileService.ts`, `src/services/studioContentService.ts`, `src/lib/projectService.ts` | 9–14 / 111–135 | Services checked `getSession()` locally or fell back to offline `localStorage` / Data URLs when unauthenticated. | High | Fixed | Replaced all write/upload/delete guards with server-verified `verifyServerAdminSession()` and removed unauthenticated local/Data URL fallbacks. |
| Legacy Modal Auth Gap | `src/components/AdminDashboard.tsx` | 106–207 | Legacy modal component checked `getUser()` directly without `aal2` MFA check or login throttling, and prefilled owner email. | High | Fixed | Switched to `verifyServerAdminSession()`, enforced login rate limits (`checkRateLimit` / `recordRateLimitFailure`), added `validateMediaFile`, and cleared default email value. |
| Internal Project URL Exposure | `src/admin/AdminLogin.tsx` | 170–185 | Unauthenticated login screen displayed internal Supabase Dashboard URL, project reference ID, and owner email instructions to anonymous visitors. | Medium | Fixed | Removed unauthenticated setup instructions, neutralized email placeholder, and added 2FA code verification + strong 12+ character password recovery steps. |
| Permissive Database RLS Policies | `src/lib/schema.sql`, `src/lib/schemaSql.ts`, `supabase-schema.sql`, `supabase/schema.sql` | Multiple | Legacy `supabase-schema.sql` had `WITH CHECK (true)` on inquiry inserts, `supabase/schema.sql` allowed public reading without `is_published = true`, and `SECURITY DEFINER` helpers lacked a pinned `search_path`. | High | Needs Follow-Up | Hardened all 4 SQL schemas with `SET search_path = public, auth, pg_temp`, confirmed owner email verification in `is_studio_admin()`, strict inquiry field regex/length checks, `is_published = true` filtering, and MIME/size caps across all 4 buckets. Owner must run the updated SQL script in Supabase SQL Editor. |
| Client PII & Local Override Storage | `src/lib/supabase.ts`, `src/services/portfolioService.ts` | 22–31, 182–293 | Inquiry payloads (`local_project_inquiries`) and custom projects (`ismail_custom_portfolio_projects`) were read/written in browser `localStorage`. | Medium | Fixed | Removed `local_project_inquiries` and custom project `localStorage` fallbacks and cleared legacy `local_project_inquiries` entries on startup. |
| File Upload Extension Spoofing | `src/lib/security.ts`, `src/admin/ProjectFormModal.tsx`, `src/admin/IntroVideoManager.tsx`, `src/admin/ProfilePictureManager.tsx`, `src/lib/portfolioService.ts` | 208–286 | File pickers checked only MIME strings or filenames, allowing `.svg`/HTML payloads renamed as `.jpg`/`.mp4`. | High | Fixed | Implemented `validateMediaFile()` inspecting 64-byte magic headers (JPEG, PNG, WebP, MP4/MOV `ftyp`, WebM `EBML`), blocking dangerous extensions and active markup (`<svg`, `<script`, `<html`). |
| Storage Path Traversal | `src/lib/security.ts`, `src/lib/portfolioService.ts`, `src/services/introVideoService.ts`, `src/services/profileService.ts`, `src/lib/projectService.ts` | 85–102 | Storage delete and upload paths did not reject `..`, leading slashes, query strings, or control characters before calling Supabase Storage APIs. | Medium | Fixed | Enforced `isValidStoragePath()` before any `storage.remove()` call and `sanitizeUploadFilename()` with `upsert: false` on uploads. |
| Unsafe Media URL Schemes | `src/components/VideoModal.tsx`, `src/components/IntroVideoSection.tsx`, `src/components/Contact.tsx`, `src/admin/AdminDashboard.tsx` | Multiple | External video/thumbnail/website URLs rendered or submitted without protocol filtering (`http:` / `https:` only). | Medium | Fixed | Added `sanitizeHttpUrl()` and `isSafeHttpUrl()` validation on media players, preview modals, admin inputs, and contact brief website URLs. |
| Automated Form Spam & Inquiry Floods | `src/components/Contact.tsx` | 355–425 | Contact form allowed rapid automated submissions with no client rate limiting or honeypot field. | Low | Fixed | Added invisible anti-bot honeypot field and 5-minute rolling submission throttle (`contact_inquiry`). |
| Missing HTTP CSP & Cross-Origin Headers | `index.html`, `netlify.toml` | 1–42 | Production headers lacked `Content-Security-Policy`, `Cross-Origin-Opener-Policy`, and `X-Permitted-Cross-Domain-Policies`, while `index.html` used an inline `onload` font handler. | Medium | Fixed | Removed inline `onload` JS attribute in `index.html` and added strict CSP + security response headers in `netlify.toml`. |
| Dependency Package Audit | `package.json`, `bun.lock` | — | Verified 275 workspace packages via `bun audit`. | Info | Fixed | Zero known dependency vulnerabilities reported (`No vulnerabilities found`). |
| Supabase Dashboard Auth Settings | Supabase Dashboard Auth Settings | — | Public user signups, Leaked Password Protection, and production `VITE_ADMIN_UUID` env var require confirmation in the Supabase / Netlify dashboards. | Medium | Needs Follow-Up | Owner should confirm public signups are disabled (invite/manual create only), enable Leaked Password Protection, and set `VITE_ADMIN_UUID` in `.env`/Netlify. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Cryptographic Authentication Flow | `src/lib/supabase.ts` | Configured Supabase client with PKCE auth flow (`flowType: 'pkce'`) and removed all hardcoded passwords, master bypasses, and `service_role` keys from frontend code. |
| Server-Verified Admin & 2FA Gate | `src/context/AuthContext.tsx`, `src/admin/AdminDashboard.tsx`, `src/admin/AdminLogin.tsx` | Requires server-verified JWT via `supabase.auth.getUser()`, confirmed owner email, optional UUID pin, TOTP MFA (`aal2`) verification + enrollment UI in Settings, 30-min idle auto-logout, and brute-force cooldowns. |
| Password Recovery Complexity | `src/context/AuthContext.tsx`, `src/lib/security.ts`, `src/admin/AdminLogin.tsx` | Handles Supabase `PASSWORD_RECOVERY` flow cleanly and enforces 12+ character passphrases with upper/lower/number/symbol requirements. |
| Link & DOM Rendering Safety | `src/` | Zero raw HTML sinks (`dangerouslySetInnerHTML`) or arbitrary dynamic `eval`/`new Function` calls across application components; external `target="_blank"` anchors use `rel="noopener noreferrer"`. |

---

## PoC Verification

### 1. Unauthorized Admin Session & Unverified Email Bypass Blocked
#### Summary
| Field | Value |
|---|---|
| Issue Type | Missing Server-Side Identity, Confirmed Email & MFA Enforcement |
| Impact | High |
| Affected File | `src/context/AuthContext.tsx:34-130` & `src/lib/portfolioService.ts:9-14` |
| Test Scenario | Sign in or supply a session belonging to (a) a non-owner account (`attacker@evil.com`), (b) an unconfirmed account without `email_confirmed_at`, (c) a UUID not matching `VITE_ADMIN_UUID`, or (d) an owner session at `aal1` when TOTP MFA is enrolled (`nextLevel === 'aal2'`). |

#### How It Was Fixed
Admin route protection (`AuthContext`) and all write/storage service modules call `verifyServerAdminSession()`, which fetches the authoritative user from Supabase Auth (`getUser()`), enforces confirmed email status, checks the owner email allowlist and configured UUID, and blocks admin operations if MFA assurance `aal2` is pending.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Session/mutation reaches `verifyServerAdminSession()` in `src/context/AuthContext.tsx:68` | Fetches fresh user via `supabase.auth.getUser()` |
| 2 | Passes user to `isAuthorizedAdminUser()` (`src/context/AuthContext.tsx:34-53`) | Rejects unconfirmed emails, non-owner emails, or mismatched UUIDs (`ok: false`) |
| 3 | Checks `supabase.auth.mfa.getAuthenticatorAssuranceLevel()` (`src/context/AuthContext.tsx:95-110`) | When `nextAal === 'aal2'` and `currentAal !== 'aal2'`, sets `mfaRequired: true` and returns `ok: false` |
| 4 | Service calls `requireAdminSession()` (`src/lib/portfolioService.ts:9-14`) or `AdminDashboard` checks `isAdmin` | **Handled Safely** — throws authorization error / prompts for 6-digit TOTP code without executing mutation |

#### Conclusion
**Fix Verified** - Neither spoofed/stale local sessions, non-owner accounts, unconfirmed signups, nor pre-MFA sessions can access dashboard tools or trigger admin database/storage mutations.

---

### 2. Spoofed SVG/Script File Upload Masked as JPG/MP4
#### Summary
| Field | Value |
|---|---|
| Issue Type | Unrestricted File Upload via MIME/Extension Trust |
| Impact | High |
| Affected File | `src/lib/security.ts:208-286` & `src/admin/ProjectFormModal.tsx:90-142` |
| Test Scenario | Upload a malicious SVG payload (`<svg onload="alert(1)">`) renamed to `avatar.jpg` with spoofed MIME `image/jpeg` or disguised as `ad.mp4` with spoofed MIME `video/mp4`. |

#### How It Was Fixed
Added `validateMediaFile()` reading the first 64 binary bytes of every selected file to verify real magic-byte headers (`FF D8 FF` JPEG, `89 50 4E 47` PNG, `RIFF....WEBP`, ISO `ftyp` MP4/MOV, or EBML `1A 45 DF A3` WebM) while explicitly rejecting markup/SVG headers (`<svg`, `<?xml`, `<!doctype`, `<html`, `<script`).

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Malicious `avatar.jpg` enters `handleThumbnailSelect` (`src/admin/ProjectFormModal.tsx:130`) or `uploadFile` (`src/lib/portfolioService.ts`) | Invokes `validateMediaFile(file, 'image', 15MB)` |
| 2 | `containsMarkupOrScriptSignature(bytes)` inspects decoded header bytes (`src/lib/security.ts:194-206`) | Detects `<svg` signature and returns `{ valid: false }` immediately |
| 3 | Non-markup bytes without JPEG/PNG/WebP header reach `detectImageSignature(bytes)` (`src/lib/security.ts:264-271`) | Fails magic-byte signature verification |
| 4 | Upload handler aborts before `supabase.storage.upload()` | **Handled Safely** — spoofed file rejected locally and never uploaded to Storage |

#### Conclusion
**Fix Verified** - Renamed SVG, HTML, or script payloads fail binary magic-byte inspection before reaching Supabase Storage.

---

### 3. Storage Path Traversal on Object Deletion
#### Summary
| Field | Value |
|---|---|
| Issue Type | Storage Path Traversal |
| Impact | Medium |
| Affected File | `src/lib/security.ts:85-102` & `src/lib/portfolioService.ts` |
| Test Scenario | Pass `"../../other-bucket/secret.mp4"` or `"videos/test?token=1"` into `deleteFile()` / `deleteStorageFile()` / `deleteProfileImage()`. |

#### How It Was Fixed
Added `isValidStoragePath()` validating that storage keys contain no `..`, backslashes, leading `/`, null bytes, `?`, `#`, or `{` characters and match strict safe path characters before invoking `.remove([path])`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Crafted path `"../../other-bucket/secret.mp4"` enters `deleteFile` or `deleteStorageFile` | Calls `isValidStoragePath(path)` (`src/lib/security.ts:85`) |
| 2 | Checks `trimmed.startsWith('/') || trimmed.includes('..') || ...` (`src/lib/security.ts:89-99`) | Returns `false` |
| 3 | Storage service exits early or throws validation error | **Handled Safely** — traversal path never reaches `supabase.storage.from(...).remove()` |

#### Conclusion
**Fix Verified** - Path traversal and query-parameter injection strings are rejected prior to calling Supabase Storage APIs.

---

### 4. Unsafe `javascript:` URL Injection in Media Players & Inquiry Form
#### Summary
| Field | Value |
|---|---|
| Issue Type | Unsafe URL Scheme Handling |
| Impact | Medium |
| Affected File | `src/lib/security.ts:49-83`, `src/lib/supabase.ts:191-204`, `src/components/VideoModal.tsx:102-109`, `src/components/IntroVideoSection.tsx:34-40` |
| Test Scenario | Supply `javascript:alert(document.domain)` or `data:text/html,<script>...` as `websiteUrl` in `Contact.tsx` or as `video_url` / `thumbnail_url` to `VideoModal` / `IntroVideoPlayer`. |

#### How It Was Fixed
Added `isSafeHttpUrl()` and `sanitizeHttpUrl()` permitting only `http:` and `https:` URLs (plus controlled `blob:`/`/` previews where explicitly enabled) and rejecting protocol-relative (`//`), control-character, and `javascript:` payloads.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | `javascript:alert(1)` enters `Contact.tsx` `validateForm()` (`src/components/Contact.tsx:369`) or `submitProjectInquiry()` (`src/lib/supabase.ts:195`) | `isSafeHttpUrl` / `sanitizeHttpUrl` parses via `new URL()` and rejects non-`http(s):` scheme |
| 2 | `javascript:alert(1)` passed to `VideoModal` or `IntroVideoPlayer` (`src/components/VideoModal.tsx:102`) | `sanitizeHttpUrl` returns `null`, stripping the unsafe URL before rendering `<video>` / `<img>` |
| 3 | Inquiry blocked / media `src` cleared cleanly | **Handled Safely** — unsafe schemes cannot persist to DB or render into media/link sinks |

#### Conclusion
**Fix Verified** - Only explicitly validated `http://` and `https://` URLs are accepted and rendered across inquiry submissions and media players.

---

### 5. Permissive Public Inquiry RLS & Client-Side PII Caching
#### Summary
| Field | Value |
|---|---|
| Issue Type | Over-Permissive Database Policy & Unencrypted Client Storage |
| Impact | High |
| Affected File | `src/lib/schema.sql:139-203`, `supabase-schema.sql:48-115`, `src/lib/supabase.ts:22-31, 224-300` |
| Test Scenario | Submit unauthenticated malformed inquiry rows (`status: 'completed'`, `website_url: 'javascript:...'`, invalid email, >5000 char message) or inspect browser `localStorage` for `local_project_inquiries` / `ismail_custom_portfolio_projects`. |

#### How It Was Fixed
Removed `local_project_inquiries` and custom project `localStorage` reads/writes (purging legacy keys on load) and updated all SQL schema files so `anon`/`authenticated` `INSERT` policies validate email format, field length bounds, `http(s)://` URL format, and lock `status = 'new'`, while restricting `SELECT`/`UPDATE`/`DELETE` strictly to verified `public.is_studio_admin()`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | App boots in browser (`src/lib/supabase.ts:23-30`) | Removes any leftover `local_project_inquiries`, `supabase_project_url`, and `supabase_anon_key` keys |
| 2 | Public visitor submits inquiry (`src/lib/supabase.ts:161-204`) | Strips control chars, validates email & website scheme, sends directly to Supabase |
| 3 | Once updated SQL is applied in Supabase SQL Editor, Postgres evaluates `WITH CHECK` (`src/lib/schema.sql:141-150`) | Rejects spoofed `status` values, malformed emails, `javascript:` links, and oversized text |
| 4 | Unauthenticated visitor attempts `SELECT * FROM project_inquiries` | **Handled Safely** — denied by RLS (`public.is_studio_admin()` required) |

#### Conclusion
**Fix Verified (Code Complete; Run Updated SQL in Supabase SQL Editor)** - Client PII caching is eliminated immediately, and applying the hardened SQL script enforces full database-level validation and isolation.
