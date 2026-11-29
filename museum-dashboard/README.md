# Museum dashboard

Museum staff use the dashboard to manage exhibits and workshops. For installation and environment variables, use the [workspace setup guide](../docs/setup.md). For an account or the deployed dashboard address, contact the project administrator.

## Manage exhibits

1. Open **Upload** to create an exhibit. Supply the main title, description, and image. Fill in translation fields when available.
2. Leave **Publish immediately** off for a draft, or select it to publish when saving.
3. Open **Exhibits** to edit, publish, unpublish, or delete an existing exhibit. When editing, leave the file input empty to keep the current image.

## Manage workshops

1. Open **Workshops** to create or edit a workshop on the same page as the list.
2. Supply a title, date, and positive display order. Lower order numbers appear first. The description and banner are optional.
3. Use the status control to publish or unpublish an existing workshop. The form accepts translations, but the public workshops page currently displays the base title and description.

Both forms accept JPEG, PNG, WebP, and GIF up to 5 MiB. Uploaded images use public storage even on drafts. Only upload images approved for public access. Publication changes may take time to appear on the public site because it serves cached data. [Image storage](../docs/database.md#image-storage) · [Public caching](../docs/api.md#caching)

Use the top navigation to sign out when finished. See [dashboard routes](../docs/architecture.md#museum-dashboard) and [dashboard sign-in](../docs/security.md#dashboard-sign-in) for implementation details.
