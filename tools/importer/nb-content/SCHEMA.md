# Nature's Bounty Brand Portal — page content format

Each section of the portal has one file `tools/importer/nb-content/<section>.js`:

```js
import { IMG, COLORS, FILES } from './assets.js';

export default [
  {
    source: 'https://styleguide.audi.com/document/1811#/-/rings', // Audi page this page's structure comes from
    path: '/basics/logo',          // EDS page path (lowercase, hyphens)
    title: 'Logo',                 // page title (also the hero H1)
    description: 'One sentence for SEO metadata.',
    hero: IMG.lifeWholeBody,       // optional hero background image (asset object)
    sections: [                    // one entry per Audi divider-separated group, in Audi order
      { style: 'linen', blocks: [ /* block objects */ ] }, // style optional: 'linen' | 'green' | 'sage'
    ],
  },
];
```

Do NOT add the closing "contact" section; the importer appends it to every page.

## Block objects (`t` = type)

| Audi block | Object |
|---|---|
| Text | `{ t: 'text', html: '<h2>…</h2><p>…</p><ul><li>…</li></ul>' }` (h2/h3/p/ul/ol/strong/em/a only; first section starts with an `<h2>` intro headline) |
| Image | `{ t: 'image', img: IMG.key, caption: 'optional' }` |
| Content Canvas | `{ t: 'cards', items: [{ img: IMG.key /*optional*/, title: '…', text: '…', link: { href: '/basics/colors', label: 'More about color' } /*optional*/ }] }` (2–4 items) |
| Media Block | `{ t: 'media', img: IMG.key, html: '<h3>…</h3><p>…</p>', reverse: false }` (image + text side by side) |
| Dont's | `{ t: 'do-dont', items: [{ kind: 'do' \| 'dont', img: IMG.key /*or*/ color: COLORS.key, text: 'Short rule' }] }` (2–4 items, mix of do and dont) |
| Collapsed Content | `{ t: 'accordion', items: [{ title: '…', html: '<p>…</p>' }] }` |
| Slider | `{ t: 'carousel', slides: [{ img: IMG.key, caption: '…' }] }` (3–5 slides) |
| File Download | `{ t: 'downloads', items: [{ file: FILES.key, text: 'What it is for' }] }` (only FILES keys) |
| Colors | `{ t: 'colors', items: [COLORS.deepGreen, COLORS.lime] }` |
| Video Player | `{ t: 'video', poster: IMG.key, caption: '…' }` (motion placeholder; no video URL) |
| Callout | `{ t: 'callout', kind: 'info' \| 'example', html: '<p>…</p>' }` |
| Table | `{ t: 'table', head: ['…', '…'], rows: [['…', '…']] }` |
| Animated Typography | `{ t: 'type-specimen', items: [{ label: 'Headline / ExtraBold 800', weight: 800, size: 'xl', sample: 'Feel your best.' }] }` |
| Audio Player | use `{ t: 'callout', kind: 'info', html: … }` describing the audio asset |
| Ring/Distance Calculator | use `{ t: 'table', … }` with the equivalent spacing / sizing rules |

Internal links use the EDS paths listed in `pages.md`.
