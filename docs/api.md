# Public API

The public site exposes two JSON endpoints for published content. Both are unauthenticated and read through [the public data module](../public-site/lib/publicData.ts). The [public site architecture](architecture.md#public-site) describes how the pages use these endpoints.

## GET `/api/exhibits`

Returns one page of published exhibits. [Route source](../public-site/app/api/exhibits/route.ts)

| Parameter | Default | Behavior |
| --- | --- | --- |
| `search` | Empty | Case-insensitive substring search in base title and description. The data helper trims the term, takes the first 100 characters, and removes selected PostgREST and wildcard characters |
| `sort` | `newest` | `newest` or `oldest` by creation time, `az` or `za` by base title |
| `page` | `1` | Accepted parsed range from 1 to 10,000 |
| `limit` | `6` | Accepted parsed range from 1 to 100 |

The handler uses integer parsing and falls back to the default for missing, unparseable, or zero values. The supported filters are search and sort.

```http
GET /api/exhibits?search=pottery&sort=az&page=1&limit=6
```

A successful response has `exhibits` and `pagination`. Exhibit rows contain `id`, `title`, `description`, `title_translations`, `description_translations`, `image_url`, `published`, and `created_at`. Pagination has `page`, `limit`, `total`, `totalPages` (minimum 1), and `hasMore`.

| Status | Body |
| --- | --- |
| `400` | `{"error":"Invalid pagination parameters"}` or `{"error":"Invalid sort parameter"}` |
| `500` | `{"error":"Internal server error"}` |

## GET `/api/workshops`

Returns `{ "workshops": [...] }` with published workshops sorted by ascending `order`. Each row contains `id`, `title`, `description`, `date`, `order`, `image_url`, `published`, and `created_at`. The handler takes no query parameters. On failure it returns `500` with `{"error":"Internal server error"}`. [Route source](../public-site/app/api/workshops/route.ts)

## Caching

| Endpoint | Next.js data revalidation | Successful response header |
| --- | --- | --- |
| `/api/exhibits` | 30 seconds | `public, s-maxage=30, stale-while-revalidate=60` |
| `/api/workshops` | 60 seconds | `public, s-maxage=60, stale-while-revalidate=120` |

Dashboard changes can take time to appear publicly because the data and successful API responses are cached. The exhibit gallery also caches page responses in the browser tab.
