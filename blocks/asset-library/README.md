# Asset Library block

Grid of downloadable brand assets (preview, title, description, format, Download button, search),
with a detail page per asset. Authors add files from **AEM Assets** in Experience Workspace —
in the table (content view) or by drag and drop on the page (layout view).

## Adding assets

### Layout view (drag and drop)

- **Add a tile:** select the Asset Library block and choose **Add item** in the block toolbar.
  A new row with the placeholder image appears as a dashed **New asset** tile (editor only).
  Drag an image from the AEM Assets panel onto the placeholder, then type the title and
  description. (Layout view can only *replace* images with dropped assets — it can't insert an
  asset into an empty spot — which is why new rows carry a placeholder image.)
- Placeholder rows are never shown on the published site.
- "Add item" copies the first row of the library example (`/library/blocks/asset-library`); it is
  enabled by the `editor` sheet in `/library/blocks.json` (`block: Asset Library`,
  `property: multi`) and the site configuration's `library` sheet (`Blocks` →
  `/library/blocks.json`). The placeholder is `asset-library-placeholder.png` (1203 × 902 px).
- An empty row (e.g. from "Add row below") can't take a dropped asset: delete it and use
  **Add item** instead.
- **Replace:** drag a different image from the picker onto a tile's image.
- **Edit text:** click a tile's title or description and type (rows with Title/Description cells).
- Inside the editor, tiles don't link to the detail page, so clicks select content.

- **Remove a tile:** type **remove** (or *delete* / *hide*) as the tile's title. In the editor it
  is greyed out with a "Removed" label; on the published site it disappears (no tile, no detail
  page, not counted). Type a real title again to restore it. Layout view offers no row delete
  (table commands only exist in content view), which is why removal works through the title.
  The next metadata sync (`tools/asset-metadata/sync.js`) deletes rows marked this way.
  In content view you can also delete the row directly (cursor in the row → **Delete row**).
- An editor-only tips bar above the grid summarises these steps.

### Titles and descriptions from AEM metadata

`tools/asset-metadata/sync.js` fills tile text from the AEM asset's metadata
(`<asset>/jcr:content/metadata.json` on publish):
title = `dc:title` → `autogen:title` → file name; description = `dc:description` →
`autogen:description`. Alt text follows the title.

```
node tools/asset-metadata/sync.js [--dry-run] content/asset-library/*.plain.html
```

- A 4th cell records which AEM asset the text belongs to (not shown on the page).
- Same asset as recorded → only **empty** fields are filled: text typed by authors is kept.
- Asset swapped (recorded ≠ current) → title, description and alt are refreshed.
- It edits local files only; sync the pages from Document Authoring first and upload afterwards.
- Tiles show at most three lines of description; the detail page shows all of it.

### Content view (table)

| Asset Library                         |                   |                         |
| ------------------------------------- | ----------------- | ----------------------- |
| image or link (AEM Assets picker)     | Title (optional)  | Description (optional)  |
| image 1 ⏎ image 2 ⏎ link 3            |                   |                         |

- Title / Description cells belong to the asset when the row holds a single image or link;
  otherwise titles come from alt text (images) or the file name (links).
- Use **links** for files that aren't images (PDF, ZIP, PSD, fonts…) and for SVGs.
- Links without a file extension (e.g. a web page) show an **Open** button.
- Optional last row `Search | false` hides the search box.

## How the block treats authored content

The block keeps Experience Workspace's editing hooks intact: the authored `<picture>`/`<img>`
(with `data-image-*`) and the Title/Description cells (with `data-prose-index`) are **moved**
into the tiles, never copied; wrappers carry the styling. Search only shows/hides tiles.

## Downloads and file details

- **Images on the page** are delivered from the site's media store (`./media_<hash>.<ext>`):
  Download saves the stored original (AVIF/WebP copies as PNG) under a name built from the title.
  Same domain, so no CORS setup is needed. Dimensions come from the image itself.
- **Links to AEM publish** (`/content/dam/…`) download the original from AEM; saving it under its
  own name needs CORS on publish (see `services/aem-publish-cors`), otherwise it opens in a tab.
  Their preview is AEM's thumbnail rendition (`cq5dam.thumbnail.319.319.png`).
- Detail pages: `<category page>?asset=<title-as-slug>`.
- Preview background: once an image loads, a 64×64 copy is measured. Transparent artwork with
  light shapes (white/cream logos, badges) gets the Deep Green background; transparent artwork
  with dark shapes gets the light one. Photos (no transparency) are unaffected. If the image can't
  be measured (file host without CORS), the title/description keywords decide ("Cream", "White",
  "Reversed", "for dark backgrounds").

## Connect Experience Workspace to AEM Assets

Requires AEM as a Cloud Service with a publish tier; assets must be **published**.

1. **Cloud Manager** → environment → *Environment variables* → add
   `ADOBE_PROVIDED_CLIENT_ID` = `darkalley` (step: All, type: Normal).
2. **Site configuration** (site root → gear icon): `aem.repositoryId` =
   `author-pXXXX-eYYYY.adobeaemcloud.com`. Don't set `aem.assets.image.type` = `link` if you want
   to drop and replace images in layout view — that setting inserts images as links.

See https://www.aem.live/docs/ew/administering/set-up-aem-assets and
https://www.aem.live/docs/ew/developing/layout-view

## Optional: live list from a service

If a block has **no asset rows** (and no images in its section), it loads assets from a service:

| Asset Library |                                                       |
| ------------- | ----------------------------------------------------- |
| Category      | `Logos`                                               |
| Endpoint      | service URL (or `assetService` in `scripts/portal-config.js`) |

`services/asset-library/` contains an App Builder action that searches AEM author (QueryBuilder,
technical account) for published assets tagged with the category tag and a public tag.
