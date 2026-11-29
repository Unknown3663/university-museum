# Deployment

The repository is set up for separate Next.js deployments from one pnpm workspace. The public site's configured canonical URL is [tgm-chi.vercel.app](https://tgm-chi.vercel.app/). Use the dashboard deployment address provided to museum staff.

## Vercel project setup

| Setting | Public site | Museum dashboard |
| --- | --- | --- |
| Root Directory | `public-site` | `museum-dashboard` |
| Framework | Next.js | Next.js |
| Build Command | `pnpm run build` | `pnpm run build` |

Use the repository-root `pnpm-lock.yaml` and `pnpm-workspace.yaml` for installs. Make sibling sources available to both builds by enabling Vercel's option to include source files outside the Root Directory. Each app imports `../shared` source through relative paths. If shared-only changes are skipped by affected-project detection, deploy both apps since the relative imports are outside the declared package dependency graph. [Vercel monorepo guide](https://vercel.com/docs/monorepos) · [Build access to shared sources](https://vercel.com/docs/monorepos/monorepo-faq)

Set the two [Supabase environment variables](setup.md#install-and-configure) in each applicable Vercel environment. Pair apps with the same Supabase project when dashboard changes should appear on that public site. Set the variables before building because Next.js can inline `NEXT_PUBLIC_` values. Configure preview deployments against a separate Supabase project when running write tests.

If the public domain changes, update the canonical and Open Graph URLs, [sitemap](../public-site/app/sitemap.ts), and [robots.txt](../public-site/public/robots.txt). The [public root layout](../public-site/app/layout.tsx) also defines Museum structured data and includes Vercel Analytics and Speed Insights.

## Smoke checks

1. Load home, exhibits, workshops, and team. Check images, exhibit search and pagination, and language switching, including Arabic direction.
2. Confirm signed-out access to a dashboard route goes to sign-in. Confirm a staff account can sign in and sign out.
3. In a test environment, create, edit, publish, unpublish, and delete one exhibit and one workshop. Verify public visibility after caches refresh and check image handling.
4. Verify the [Supabase access rules](security.md#supabase-access-to-verify) directly for that environment. Page checks alone cannot establish database or storage permissions.
