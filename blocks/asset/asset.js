/**
 * Asset — one downloadable asset tile of the Asset Library.
 *   | image or link (AEM Assets) | Title (optional) | Description (optional) |
 * Each asset is its own block so authors can delete a tile with the editor's block toolbar.
 * Asset blocks in a section are shown as one grid; an "Asset Library" block in the same section
 * adds search, the count and detail pages. All logic lives in blocks/asset-library.
 */
import { decorateAssetTile } from '../asset-library/asset-library.js';

export default function decorate(block) {
  decorateAssetTile(block);
}
