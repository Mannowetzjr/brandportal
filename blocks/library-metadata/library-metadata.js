/**
 * Library metadata — notes on block library pages (/library/blocks/…) that Experience Workspace
 * reads (description, search tags). Never shown on the page.
 */
export default function decorate(block) {
  block.closest('.library-metadata-wrapper')?.setAttribute('hidden', '');
}
