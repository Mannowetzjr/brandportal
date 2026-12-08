# Asset Library block

Grid of downloadable brand assets (preview, title, description, format, Download button, search).
Authors pick the files from **AEM Assets** in Document Authoring; the files are delivered from
AEM publish.

## Authoring

One row per asset, or several assets in one cell:

| Asset Library                                   |                   |                               |
| ----------------------------------------------- | ----------------- | ----------------------------- |
| link to the asset (inserted with AEM Assets)    | Title (optional)  | Description (optional)        |
| link 1 ⏎ link 2 ⏎ link 3 (one per line)         |                   |                               |

- To add assets quickly in Experience Workspace: click into the first cell of a row (or of the
  last row), press Enter for a new line, and insert the next file with the AEM Assets picker.
  Every link (or inserted image) in the cell becomes its own tile.
- **Title** and **Description** cells apply only when the cell holds a single asset; otherwise the
  title comes from the file name (`Social_Post_Template.psd` → "Social Post Template").
- Every tile gets a detail page at `<category page>?asset=<title-as-slug>`.
- The format pill comes from the file extension.
- Links to images on AEM publish (`/content/dam/…`) show AEM's thumbnail rendition
  (`cq5dam.thumbnail.319.319.png`) as preview, with the original as fallback. The Download button
  always points to the original file.
- Links without a file extension (e.g. a web page) show an **Open** button instead of Download.
- Reversed artwork (title containing "Cream", "White", "Reversed"; or a description saying
  "for dark backgrounds") gets a dark preview background.
- Optional last row `Search | false` hides the search box.

## Connect Document Authoring to AEM Assets

Requires AEM as a Cloud Service with a publish tier; assets must be **published**.

1. **Cloud Manager** → environment → *Environment variables* → add
   `ADOBE_PROVIDED_CLIENT_ID` = `darkalley` (step: All, type: Normal). The environment restarts
   (10–20 minutes).
2. **Document Authoring** → site root → gear icon (site configuration) → add rows:

   | key                     | value                                         |
   | ----------------------- | --------------------------------------------- |
   | `aem.repositoryId`      | `author-pXXXX-eYYYY.adobeaemcloud.com`        |
   | `aem.assets.image.type` | `link` — insert images as links to the original file (recommended here) |

3. Open an Asset Library page in Document Authoring, put the cursor in a row's first cell and use
   the **AEM Assets** (image) icon in the toolbar to pick a file. Preview and publish the page.

See https://www.aem.live/docs/ew/administering/set-up-aem-assets

## Optional: live list from a service

If a block has **no asset rows**, it loads assets from a service instead:

| Asset Library |                                                       |
| ------------- | ----------------------------------------------------- |
| Category      | `Logos`                                               |
| Endpoint      | service URL (or `assetService` in `scripts/portal-config.js`) |

`services/asset-library/` contains an App Builder action that searches AEM author (QueryBuilder,
technical account) for published assets tagged with the category tag and a public tag. See the
header comment in `services/asset-library/index.js` for its settings.
