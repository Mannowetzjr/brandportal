# Asset Library block

Lists **public** brand assets loaded live from **AEM Assets**. No sign-in, no Content Fragments
and no Dynamic Media needed: a small service searches AEM author for published assets that carry
the page's category tag **and** the public tag, and the browser downloads the files from AEM publish.

```
Browser (portal)                    asset-library service (App Builder)        AEM Assets
------------------------------      ---------------------------------------    --------------------------------
Asset Library block ─ ?category= ─▶ technical account, QueryBuilder:          author: /bin/querybuilder.json
                                    path + category tag + public tag
                                    + published (Activate)               ─▶
            ◀── { items: [...] } ──
Previews / downloads ─────────────────────────────────────────────────────▶ publish: /content/dam/…
```

## Authoring

| Asset Library |                                                     |
| ------------- | --------------------------------------------------- |
| Category      | `Logos`, `Imagery`, `Templates` or `Fonts & Icons`  |
| Endpoint      | optional — overrides `assetService` in `scripts/portal-config.js` |
| Search        | optional — `false` hides the search box             |

While no service URL is set the block shows "This asset library is being connected to AEM Assets".

## Setup checklist

### AEM Assets
1. Create the tags, e.g. `brandportal:access/public` and
   `brandportal:category/logos`, `…/imagery`, `…/templates`, `…/fonts-icons`.
2. Put the portal's assets under one DAM folder (e.g. `/content/dam/brandportal`), add one category
   tag and the public tag to each asset, and **publish** the assets.
   Only assets with both tags that are published are listed; untagging or unpublishing removes them.
3. Fill in title (`dc:title`) and description (`dc:description`) — they appear on the cards.
4. Check that anonymous visitors can read the folder on publish (no closed user group) and that the
   Dispatcher allows `/content/dam/…` and its renditions.

### Adobe Developer Console
1. Create a project with an **OAuth Server-to-Server** credential that can call your AEM author
   (`TECH_CLIENT_ID`, `TECH_CLIENT_SECRET`, `TECH_SCOPES` — keep secret, service only).
2. In AEM, give the technical account's user **read** access to the DAM folder — nothing more.

### Service (`services/asset-library/`, Adobe App Builder)
Deploy `index.js` as a web action using `app.config.yaml`, with these environment values:

| Variable            | Example                                                        |
| ------------------- | -------------------------------------------------------------- |
| `AUTHOR_HOST`       | `https://author-p12345-e67890.adobeaemcloud.com`               |
| `PUBLISH_HOST`      | `https://publish-p12345-e67890.adobeaemcloud.com` or your CDN domain |
| `ASSET_ROOT`        | `/content/dam/brandportal`                                     |
| `PUBLIC_TAG`        | `brandportal:access/public`                                    |
| `CATEGORY_TAGS`     | `{"Logos":"brandportal:category/logos","Imagery":"brandportal:category/imagery","Templates":"brandportal:category/templates","Fonts & Icons":"brandportal:category/fonts-icons"}` |
| `TECH_CLIENT_ID` / `TECH_CLIENT_SECRET` / `TECH_SCOPES` | Server-to-Server credential |
| `ALLOWED_ORIGINS`   | `https://main--brandportal--mannowetzjr.aem.page,https://main--brandportal--mannowetzjr.aem.live` + production domain |
| `PREVIEW_RENDITION` | optional, default `cq5dam.thumbnail.319.319.png`               |

Then set the action URL in `scripts/portal-config.js` → `assetService`.

## Notes
- Results are cached for 5 minutes, so new or removed assets show up within a few minutes.
- The service only returns published assets with the public tag from `ASSET_ROOT`; the technical
  account should have read access to that folder only.
- Up to 200 assets per category are listed.
