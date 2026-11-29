# Tourist Guidance Museum (TGM)

The Tourist Guidance Museum is the digital museum of the Faculty of Tourism and Hotels at Minia University. It supports the “It's Your Own: Protect Your Identity” initiative with the Grand Egyptian Museum.

[Public museum website](https://tgm-minia.vercel.app/) · [Museum team](https://tgm-minia.vercel.app/team)

## Repository

| Directory                                | Purpose                                                                                 |
| ---------------------------------------- | --------------------------------------------------------------------------------------- |
| [`public-site/`](public-site/)           | Public home page, exhibit gallery, workshops, team page, and read-only API              |
| [`museum-dashboard/`](museum-dashboard/) | Staff sign-in, content overview, and exhibit and workshop management                    |
| [`shared/`](shared/)                     | Shared TypeScript models, locale dictionaries, language provider, and language switcher |

Both apps use Next.js App Router, React, TypeScript, and Tailwind CSS in a pnpm workspace. Supabase provides the database, dashboard authentication, and image storage.

## Get started

Follow the [local setup guide](docs/setup.md) to install workspace dependencies, configure Supabase, and run the public site on port 3000 and the dashboard on port 3001.

- [Documentation index](docs/README.md)
- [Dashboard operator guide](museum-dashboard/README.md)
- [Museum glossary](CONTEXT.md)
