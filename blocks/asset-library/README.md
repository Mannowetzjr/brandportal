# Asset Library block

Grid of downloadable brand assets (preview, title, description, format, Download button, search),
with a detail page per asset. Authors add files from **AEM Assets** in Experience Workspace —
in the table (content view) or by drag and drop on the page (layout view).

## Content model

Each asset is its own **Asset** block, so layout view can select, move and delete a tile:

| Asset                              |                  |                        |
| ---------------------------------- | ---------------- | ---------------------- |
| image or link (AEM Assets)         | Title (optional) | Description (optional) |

All Asset blocks of a section are shown as one grid. An **Asset Library** block without rows,
placed above them in the same section, adds the search box, the count and detail pages
(`?asset=<slug>`). Optional row `Search | false` hides the search box.

## Editing in layout view

- **Add a tile:** drag the **Asset** block from the Blocks library next to a tile, then drag an
  image from the AEM Assets panel onto its placeholder (layout view can only *replace* images with
  dropped assets, so new tiles carry a placeholder image). Placeholder tiles are never shown on the
  published site.
- **Remove a tile:** select the tile and use **Delete** (trash icon) in the block toolbar.
- **Replace an image:** drag another image from AEM Assets onto the tile's image.
- **Edit text:** click the title or description and type.
- Use **links** for files that aren't images (PDF, ZIP, PSD, fonts…) and for SVGs.
- An editor-only tips bar on the Asset Library block summarises these steps.

Library: `/library/blocks.json` lists `Asset` (`/library/blocks/asset`, with the placeholder
`asset-library-placeholder.png`, 1203 × 902) and `Asset Library` (`/library/blocks/asset-library`);
the site configuration's `library` sheet points to it.

Older pages that list assets as rows of the Asset Library block itself still render.

### Titles and descriptions from AEM metadata

`tools/asset-metadata/sync.js` fills tile text from the AEM asset's metadata
(`<asset>/jcr:content/metadata.json` on publish): title = `dc:title` → `autogen:title` → file
name; description = `dc:description` → `autogen:description`. Alt text follows the title.

```
node tools/asset-metadata/sync.js [--dry-run] content/asset-library/*.plain.html
```

- Empty title / description / alt → filled. Text typed by authors → kept.
- `tools/asset-metadata/state.json` records what the tool wrote for which asset: if a tile still
  shows text written for a *different* asset (the image was swapped), it is refreshed.
- Tables keep three columns (extra cells are removed).
- It edits local files only; sync the pages from Document Authoring first and upload afterwards.
- Tiles show at most three lines of description; the detail page shows all of it.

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
