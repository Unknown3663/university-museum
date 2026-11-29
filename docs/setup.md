# Local setup

Use Node.js 22 or later and pnpm with support for the workspace's `allowBuilds` setting. The [root lockfile](../pnpm-lock.yaml) covers both apps and `shared`.

## Install and configure

Run from the repository root.

```sh
pnpm install --frozen-lockfile
cp -n public-site/.env.local.example public-site/.env.local
cp -n museum-dashboard/.env.local.example museum-dashboard/.env.local
```

Fill in each `.env.local` for a configured Supabase project. Use the same project in both apps to see dashboard changes on the corresponding public site.

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | The project's HTTPS API URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | A Supabase publishable key, or the project's legacy `anon` key |

The environment variable name stays the same for either key type. These variables can reach the browser. Keep elevated keys, database credentials, and session tokens out of them and out of the repository. Use a staff account provisioned by the Supabase project administrator to sign in to the dashboard. See [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys) and [project security](security.md).

A fresh Supabase project also needs the [database and storage contract](database.md) and [access policies](security.md#supabase-access-to-verify). The repository has no schema migrations or seed data. Use a configured development project for content and permission checks.

## Run the apps

Run each command from the repository root in its own terminal.

| Command | URL |
| --- | --- |
| `pnpm dev:public` or `pnpm dev` | [Public site on port 3000](http://localhost:3000) |
| `pnpm dev:dashboard` | [Dashboard sign-in on port 3001](http://localhost:3001/login) |

## Build and check

```sh
pnpm -F public-site build
pnpm -F museum-dashboard build
```

The package build scripts call `install:shared` before running `next build --webpack`. The dashboard build also fetches Inter through `next/font/google`. To serve a completed build locally, run `pnpm -F public-site start` or `pnpm -F museum-dashboard start`.

Run TypeScript checks after generating Next.js types through a build or dev start.

```sh
pnpm -F public-site exec tsc --noEmit
pnpm -F museum-dashboard exec tsc --noEmit
```

Both package manifests still use `next lint`, which Next.js 16 removed. The repository has no configured test command. See [Next.js 16 lint migration](https://nextjs.org/docs/app/guides/upgrading/version-16#next-lint-removed) and the [deployment smoke checks](deployment.md#smoke-checks).
