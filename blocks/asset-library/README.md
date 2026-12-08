# Asset Library block

Lists downloadable brand assets loaded live from **AEM Assets** (Dynamic Media with OpenAPI),
with **tag-based access**: visitors who are not signed in see assets tagged as public; visitors
who sign in with their **Adobe account** see everything AEM's access rules allow them.
No Content Fragments are needed.

```
Browser (portal)                     asset-library service (App Builder)       AEM Assets delivery tier
---------------------------------    ---------------------------------------    ------------------------
Asset Library block ── ?category= ─▶ no token: technical account,              POST /adobe/assets/search
  (+ visitor IMS token if signed in)   filter on category tag + PUBLIC tag  ─▶
                                     visitor token: search as the visitor,
                                       AEM applies its access rules        ─▶
             ◀── { items: [...] } ──
Public files:     <img>/<a href> ───────────────────────────────────────────▶ /adobe/assets/{id}/…
Restricted files: fetch + Bearer visitor token ─────────────────────────────▶ /adobe/assets/{id}/original/as/{name}
```

## Authoring

| Asset Library |                                                     |
| ------------- | --------------------------------------------------- |
| Category      | `Logos`, `Imagery`, `Templates` or `Fonts & Icons`  |
| Endpoint      | optional — overrides `assetService` in `scripts/portal-config.js` |
| Search        | optional — `false` hides the search box             |

While no service URL is set the block shows "This asset library is being connected to AEM Assets".

## Setup checklist

### AEM Assets (Cloud Manager / Assets admin)
1. Enable **Dynamic Media with OpenAPI capabilities** for the environment (licence required).
2. Create the tags, e.g. under `brandportal:`
   - `access/public` — assets anyone may download
   - `access/<audience>` (e.g. `access/retail-partners`) — used by your access rules
   - `category/logos`, `category/imagery`, `category/templates`, `category/fonts-icons`
3. Configure your tag-based access rules so restricted assets are only delivered to the right
   Adobe users / groups (Admin Console groups).
4. Tag the assets (one category tag + access tags) and **approve** them for delivery.
5. Note each tag's **tag ID** (UUID) — the search filters on `assetMetadata.xcm:keywords.tagId`.
6. Allow the portal origins for delivery-tier CORS, so the browser can fetch restricted files with
   the visitor's token: `https://main--brandportal--mannowetzjr.aem.page`,
   `https://main--brandportal--mannowetzjr.aem.live` and the production domain.

### Adobe Developer Console (one project)
1. Add the **AEM Assets / Dynamic Media with OpenAPI** API.
2. Credential **OAuth Single-Page App** for portal visitors — redirect URIs: the portal origins.
   Put its client ID in `scripts/portal-config.js` → `imsClientId` (public value) and as
   `PORTAL_CLIENT_ID` in the service. Add its scopes to `imsScope`.
3. Credential **OAuth Server-to-Server** for the service (public listing) →
   `TECH_CLIENT_ID`, `TECH_CLIENT_SECRET`, `TECH_SCOPES` (keep secret — service only).
4. Add the visitors (or their groups) to the AEM product profile that the access rules use.

### Service (`services/asset-library/`, Adobe App Builder)
Deploy `index.js` as a web action using `app.config.yaml`, with these environment values:

| Variable           | Example                                                         |
| ------------------ | --------------------------------------------------------------- |
| `DELIVERY_HOST`    | `https://delivery-p12345-e67890.adobeaemcloud.com`              |
| `PORTAL_CLIENT_ID` | client ID of the Single-Page App credential                     |
| `TECH_CLIENT_ID` / `TECH_CLIENT_SECRET` / `TECH_SCOPES` | Server-to-Server credential |
| `PUBLIC_TAG_ID`    | tag ID of `access/public`                                       |
| `CATEGORY_TAGS`    | `{"Logos":"<id>","Imagery":"<id>","Templates":"<id>","Fonts & Icons":"<id>"}` |
| `ALLOWED_ORIGINS`  | the portal origins, comma separated                             |
| `TAG_FIELD`        | optional, default `assetMetadata.xcm:keywords.tagId`            |

Then set the action URL in `scripts/portal-config.js` → `assetService`.

## Notes
- Public results are cached for 5 minutes; signed-in results are never cached.
- Restricted previews and downloads are fetched with the visitor's token, so copied links don't
  work for anyone else.
- To verify in your environment: that the visitor's Single-Page App token is accepted by the
  search API with that client ID as `X-Api-Key`, and the exact tag field your access rules use.
