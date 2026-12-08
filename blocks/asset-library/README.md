# Asset Library block

Lists downloadable brand assets, loaded live from AEM Assets through an AEM GraphQL
persisted query. Each asset is a Content Fragment that references a file in the DAM.

## Authoring

| Asset Library |                                                                                   |
| ------------- | --------------------------------------------------------------------------------- |
| Endpoint      | `https://publish-pXXXX-eYYYY.adobeaemcloud.com/graphql/execute.json/brandportal/brand-assets` |
| Category      | `Logos` (or `Imagery`, `Templates`, `Fonts & Icons`)                               |
| Search        | `true` (optional; `false` hides the search box)                                    |

While **Endpoint** is empty the block shows "This asset library is being connected to AEM Assets".
The category is sent as the `category` query variable (`…/brand-assets;category=Logos`) and is
also applied in the browser, so a query that returns every category still works.

## AEM setup

### 1. Content Fragment model `Brand Asset` (`brandAsset`)

| Field               | Type                                                          |
| ------------------- | ------------------------------------------------------------- |
| `title`             | Single line text (required)                                   |
| `description`       | Multi line text (plain text)                                  |
| `category`          | Enumeration: Logos, Imagery, Templates, Fonts & Icons         |
| `tags`              | Single line text, multiple (optional; used by search)         |
| `asset`             | Content Reference to the DAM file (image, PDF, ZIP, font…)    |
| `previewBackground` | Enumeration: light, dark (optional; `dark` for reversed logos)|

Create one fragment per downloadable file, for example under
`/content/dam/brandportal/asset-library/`.

### 2. Persisted query `brandportal/brand-assets`

```graphql
query BrandAssets($category: String) {
  brandAssetList(
    filter: { category: { _expressions: [{ value: $category, _operator: EQUALS }] } }
    sort: "title ASC"
  ) {
    items {
      _path
      title
      description { plaintext }
      category
      tags
      previewBackground
      asset {
        ... on ImageRef { _path _publishUrl _dynamicUrl mimeType width height }
        ... on DocumentRef { _path _publishUrl format size }
        ... on MultimediaRef { _path _publishUrl format size }
        ... on ArchiveRef { _path _publishUrl format size }
      }
    }
  }
}
```

The block reads the first `items` list under `data`, so a different query name works as long
as the item fields keep these names (`file` or `image` are accepted instead of `asset`).
Image previews use `_dynamicUrl` (Dynamic Media / web-optimized delivery) when available,
otherwise `_publishUrl`.

### 3. Publish tier

- Publish the model, the fragments, the referenced assets and the persisted query.
- Allow the portal's origins in the publish CORS configuration
  (`com.adobe.granite.cors.impl.CORSPolicyImpl`): `https://main--brandportal--mannowetzjr.aem.page`,
  `https://main--brandportal--mannowetzjr.aem.live` and the production domain.
- Make sure Dispatcher allows `GET /graphql/execute.json/*`.
- Assets must be readable anonymously on publish; protected assets need a separate sign-in setup.
