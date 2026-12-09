# Asset Library metadata sync

Fills Asset Library tile titles, descriptions and alt text from AEM Assets metadata
(`dc:title` → `autogen:title`, `dc:description` → `autogen:description`, read from
`<asset>/jcr:content/metadata.json` on AEM publish). Text typed by authors is kept; text the
sync wrote earlier is refreshed when the image is swapped or the metadata changes in AEM.
Rules: see `lib.js`.

## How it is triggered

| Trigger | What happens |
| ------- | ------------ |
| **Every 5 minutes** (GitHub Actions schedule) | All pages under `/asset-library`: new tiles get their text, changed AEM metadata is picked up |
| **AEM metadata changed** (AEM Assets event → `services/asset-metadata-events` → workflow) | Pages using that asset, about a minute after the change |
| **Run workflow** (GitHub → Actions → *Asset metadata sync*) | On demand, optionally for one asset path |

Each run (`sync-da.js`) reads the pages from Document Authoring, saves a page only if nobody
edited it during the run (otherwise the next run retries), then previews and publishes it.
Its record of generated text is `/.asset-metadata/state.json` in Document Authoring.

> AEM metadata is read from **publish**: after editing an asset's metadata in AEM, publish the asset
> so the change reaches publish.

## One-time setup

1. **Technical account** — Adobe Developer Console → project → add an *OAuth Server-to-Server*
   credential. Give its technical account write access to the site in Document Authoring
   (organisation configuration → permissions: `/brandportal/ + **`, action `write`).
2. **GitHub secrets** (repository → Settings → Secrets and variables → Actions):
   - `IMS_CLIENT_ID`, `IMS_CLIENT_SECRET` — from the credential above
   - `AEM_ADMIN_API_KEY` — a site Admin API key with the `publish` role
     (`POST https://admin.hlx.page/config/{org}/sites/{site}/apiKeys.json`, body
     `{"description":"asset metadata sync","roles":["publish"]}`; keys expire — rotate them)
   - variable `IMS_SCOPES` — the scopes listed on the credential
   Until these exist, scheduled runs log "not configured" and do nothing.
3. **AEM events** (for immediate updates) —
   - deploy `services/asset-metadata-events` as an App Builder web action
     (`app.config.yaml`; environment `GITHUB_REPO=Mannowetzjr/brandportal`, `GITHUB_TOKEN` = a
     fine-grained token for this repository with *Contents: read and write*, optional
     `ASSET_ROOT=/content/dam/Nature's Bounty`)
   - Developer Console → *Add event* → *AEM Assets* (your environment) → asset metadata updated →
     webhook = the action's URL.

## Manual run on local files

```
node tools/asset-metadata/sync.js [--dry-run] content/asset-library/*.plain.html   # local files
node tools/asset-metadata/sync-da.js --dry-run [--asset "/content/dam/…"]           # reads DA, writes nothing
```
