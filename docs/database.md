# Database and storage

Both apps use Supabase. This guide describes the fields the application reads or writes. Inspect the target project's schema, grants, and policies in Supabase before provisioning or modifying an environment. This repository has no migrations that establish the hosted settings.

## Data contract

| Table | Public read projection | Dashboard write behavior |
| --- | --- | --- |
| `exhibits` | `id`, `title`, `description`, `title_translations`, `description_translations`, `image_url`, `published`, `created_at` | The dashboard form writes the content fields and publication flag |
| `workshops` | `id`, `title`, `description`, `date`, `order`, `image_url`, `published`, `created_at` | `title_translations` and `description_translations` are sent on creates and edits, including when the maps are empty |

- The apps treat IDs as strings, publication flags as booleans, workshop order as an integer, and dates and creation times as strings. Creates rely on the database to supply IDs and creation times.
- Workshop descriptions and image URLs can be null. The dashboard requires an exhibit title, description, and image for new exhibits.
- Translation fields are JSON objects keyed by locale, such as `{"ar-EG":"عنوان"}`. The public workshop query omits the two maps, so workshop translations saved by the dashboard do not appear in that query's results. If the target schema lacks those columns, the form's create and edit payloads need to be reconciled with the schema before saving can work.
- The public exhibit projection omits `category`. The public team roster is maintained [in source](../public-site/app/team/page.tsx).

Sources for changes to the contract are the [public queries](../public-site/lib/publicData.ts), [dashboard data client](../museum-dashboard/lib/supabaseClient.ts), [exhibit form](../museum-dashboard/app/dashboard/components/UploadForm.tsx), and [workshop form](../museum-dashboard/app/dashboard/components/WorkshopForm.tsx).

## Image storage

The dashboard uploads both kinds of images to the `exhibit-images` bucket and stores a public object URL in `image_url`. It uses a UUID filename and an extension based on the reported MIME type. Both forms accept JPEG, PNG, WebP, and GIF up to 5 MiB. Enable corresponding size and MIME restrictions in Supabase Storage for server-side enforcement.

Anyone with a public object URL can retrieve the image, including an image uploaded for a draft. Only upload images approved for public access. Changing publication status affects the row's visibility in listings and leaves the storage object in place. [Supabase bucket visibility](https://supabase.com/docs/guides/storage/buckets/fundamentals)

Image uploads and row writes are separate operations. Replacing an image or deleting a workshop can leave an unused object. Exhibit deletion attempts image removal before deleting the row. When cleaning up storage, check references from both tables.

See [Supabase access to verify](security.md#supabase-access-to-verify) for the expected read and write permissions.
