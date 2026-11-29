# Authentication and security

## Dashboard sign-in

The [login page](../museum-dashboard/app/login/page.tsx) uses Supabase email and password sign-in and displays a generic failure message. The [browser client](../museum-dashboard/lib/supabaseClient.ts) synchronizes the session to a [browser-readable cookie](../museum-dashboard/lib/authCookie.ts) with `SameSite=Lax` and `Secure` over HTTPS. Sign-out clears the cookie after Supabase sign-out succeeds.

The [Next.js proxy](../museum-dashboard/proxy.ts) checks the access token with Supabase on requests to `/dashboard/:path*`. [ProtectedRoute](../museum-dashboard/app/dashboard/components/ProtectedRoute.tsx) performs a client-side check inside the dashboard. Both checks establish a signed-in user. The dashboard performs database and storage operations from the browser, so authorization depends on Supabase grants and policies. The application has no staff role check or MFA challenge flow.

## Supabase access to verify

Hosted policies and Auth settings are managed in Supabase. Check the following in the target environment before relying on draft privacy or staff-only access.

| Area | Expected access |
| --- | --- |
| `exhibits` and `workshops` | Enable row-level security. Anonymous reads should return published rows only, including through the Supabase Data API. Staff need draft reads and the supported writes |
| Table grants and policies | Verify access as a signed-out client, a staff account, and any non-staff authenticated role the project supports. Restrict writes and draft reads to staff if the project permits any other sign-in |
| `exhibit-images` | Public delivery for referenced images. Limit object writes and deletes to authorized staff and to this bucket |
| Supabase Auth | Restrict account provisioning to authorized staff. Verify sign-up, password, session, and MFA settings directly with the project administrator |

The public website's `published = true` queries control what the website returns. Row-level security controls what callers using the browser-safe key can read directly. A public image remains accessible independently of its exhibit or workshop's publication status. Use [Supabase Data API security](https://supabase.com/docs/guides/api/securing-your-api) and [Storage access control](https://supabase.com/docs/guides/storage/security/access-control) when checking the target project.

## Credentials and headers

- Configure only the project URL and browser-safe publishable or legacy `anon` key in the app's `NEXT_PUBLIC_` variables. Keep secret and `service_role` keys, personal access tokens, database passwords, and session material out of source, docs, and logs. Keep real values in ignored app-local `.env.local` files or the deployment environment. Commit placeholder templates and leave generated `.next/` builds out of Git. [Supabase key types](https://supabase.com/docs/guides/getting-started/api-keys)
- Both apps set Content Security Policy, HSTS, frame restrictions, and related headers in their Next.js configs. The dashboard currently allows inline scripts and `unsafe-eval`. The public site allows `unsafe-eval` in development and emits production browser source maps. Treat browser bundles and source maps as public. [Public config](../public-site/next.config.js) · [Dashboard config](../museum-dashboard/next.config.js)
