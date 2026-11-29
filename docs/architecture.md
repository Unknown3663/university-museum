# Architecture

The repository contains two independent Next.js App Router apps and a [pnpm workspace package](../shared/package.json) for shared source. Both apps import TypeScript and JSON from the sibling `shared/` directory. The dev and build scripts use webpack with app-specific resolution configured in [the public site](../public-site/next.config.js) and [the dashboard](../museum-dashboard/next.config.js).

## Public site

| Route | Entry point and behavior |
| --- | --- |
| `/` | [Home](../public-site/app/page.tsx) introduces the museum and describes its aims |
| `/exhibits` | [Server page](../public-site/app/exhibits/page.tsx) loads the first view using URL search, sort, and page inputs. [Client gallery](../public-site/app/exhibits/ExhibitsClient.tsx) handles subsequent searches, sort changes, and pagination using the API |
| `/workshops` | [Server page](../public-site/app/workshops/page.tsx) loads published workshops by display order and hands them to [the client list](../public-site/app/workshops/WorkshopsClient.tsx) |
| `/team` | [Team page](../public-site/app/team/page.tsx) owns the faculty and team rosters |
| `/api/exhibits`, `/api/workshops` | [Public JSON endpoints](api.md) read from the same server-side data module as the pages |

[The public data module](../public-site/lib/publicData.ts) uses a sessionless Supabase client, explicit column projections, `published = true`, and Next.js data caching. The workshop page calls this module directly. The navbar's [search dropdown](../public-site/app/components/SearchBar.tsx) requests up to five exhibit matches after a 300 ms debounce and a minimum of two trimmed characters. The gallery uses a 250 ms debounce and keeps successful responses in tab-scoped `sessionStorage` for five minutes.

[Public image loading](../public-site/lib/supabaseImageSrc.ts) resolves stored Supabase paths to public URLs. Content cards and search thumbnails use the original uploads. Local backgrounds and logos use the public app's built-in Next.js image optimization. The exhibits and workshops routes have [loading skeletons](../public-site/app/components/CollectionSkeleton.tsx) and adapt their grids from one column to two at `sm` and three at `lg`. [Public styles](../public-site/app/globals.css) reduce CSS animation and smooth scrolling when the visitor requests reduced motion.

## Museum dashboard

| Route | Entry point and behavior |
| --- | --- |
| `/`, `/login` | [Root redirect](../museum-dashboard/app/page.tsx) and [staff sign-in](../museum-dashboard/app/login/page.tsx) |
| `/dashboard` | [Overview](../museum-dashboard/app/dashboard/page.tsx) reads exhibit and workshop counts |
| `/dashboard/exhibits` | [Exhibit list](../museum-dashboard/app/dashboard/exhibits/page.tsx) with edit, delete, and publication controls |
| `/dashboard/upload` | [Exhibit form page](../museum-dashboard/app/dashboard/upload/page.tsx) for new exhibits and edits |
| `/dashboard/workshops` | [Workshop management](../museum-dashboard/app/dashboard/workshops/page.tsx) with the form and list on one page |

[Dashboard components](../museum-dashboard/app/dashboard/components/) read and write through the [browser Supabase client](../museum-dashboard/lib/supabaseClient.ts). This includes database writes and image uploads. Supabase policies control access to those operations. See [the dashboard operator guide](../museum-dashboard/README.md) and [authentication and security](security.md).

## Shared code and localization

[Shared models](../shared/types/index.ts) describe app data, including exhibits and workshops. The [public API response contract](api.md) documents the actual selected fields. Use the query projections and payloads alongside the models when changing the data contract.

[The language provider](../shared/i18n/LanguageContext.tsx) starts in English and restores the browser's saved locale after mount. The [dictionaries](../shared/locales/) cover English, Egyptian Arabic, German, Spanish, Italian, and French. The provider uses `localStorage` per origin and sets the document's language and direction, including RTL for `ar-EG`. Locale selection leaves route URLs unchanged.

Use `useLanguage().t()` for interface copy and add keys to the locale files. [The translation function](../shared/i18n/index.ts) supports dot-separated keys, interpolation, and English fallback. Exhibit cards resolve each content field from its locale map and fall back to the base field when the translation is missing or blank. Search and alphabetical sorting use the base fields. Workshop cards support locale maps, but the public workshop query currently supplies base fields only. Some public controls, workshop dates, and dashboard forms and lists still use English.
