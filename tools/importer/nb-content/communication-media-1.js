/* eslint-disable */
import { IMG, COLORS, FILES } from './assets.js';

export default [
  // ------------------------------------------------------------------
  // Communication Media > Introduction
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/introduction',
    path: '/communication-media/introduction',
    title: 'Introduction',
    description: "How Nature's Bounty shows up consistently across advertising, print, digital, retail and audio.",
    hero: IMG.billboardHairGrowth,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>One brand, every touchpoint</h2><p>A customer might meet Nature's Bounty on a store shelf, in a magazine, through a banner ad, in an email, or on a podcast. Communication Media is where our brand essence becomes real, finished work. These pages translate the Basics, logo, color, typography and tone of voice into practical rules for every format your team produces.</p>" },
          { t: 'image', img: IMG.billboardVitaminC, caption: 'A campaign visual built from the same system across every channel.' },
          { t: 'text', html: '<p>The goal is not uniformity for its own sake. It is recognizability: wherever someone encounters us, the layout, color, voice and claims should feel unmistakably like Nature\'s Bounty.</p>' },
          { t: 'image', img: IMG.lifeSkin, caption: 'Warm, real imagery keeps every format approachable.' },
          { t: 'text', html: '<p>Use this section as the first stop before briefing an agency, a retailer partner or an internal team on any new piece of communication.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Plan before you design</h2><p>Every piece of communication starts with the same questions: who are we speaking to, what is the one claim we are making, and which format fits the channel. Answering these first keeps the creative process fast and avoids rework late in approval.</p>" },
          { t: 'image', img: IMG.packMagnesium, caption: 'Start from the product and the single benefit you want to communicate.' },
          { t: 'accordion', items: [
            { title: 'Who approves a new ad or asset before it runs?', html: '<p>The brand team reviews layout, claims and disclaimer placement for every new execution before it goes live or to print.</p>' },
            { title: 'Can I reuse an old campaign layout for a new product?', html: '<p>Yes, as long as the current logo, color and typography rules on this portal are applied. Older layouts built on retired guidelines should be rebuilt, not copied.</p>' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Across every channel</h2><p>The same visual language flexes to fit very different formats and spaces, from a highway billboard to a 320×50 mobile banner.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.billboardMagnesium, caption: 'Outdoor and print advertising.' },
              { img: IMG.billboardBComplex, caption: 'Digital display and social banners.' },
              { img: IMG.billboardGummies, caption: 'Retailer and co-op advertising.' },
              { img: IMG.info1, caption: 'Email newsletters and sound ads.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'downloads', items: [
            { file: FILES.logoGreenSvg, text: 'Primary logo for briefing agencies and retail partners.' },
            { file: FILES.logoCreamSvg, text: 'Reversed logo for dark layouts and video or sound-ad companion art.' },
            { file: FILES.montserrat, text: 'Fallback typeface when Sofia Pro is unavailable to a production partner.' },
          ] },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Find your format</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.billboardMagnesium, title: 'Advertisements', text: 'Print and out-of-home layout, logo placement and disclaimer rules.', link: { href: '/communication-media/advertisements', label: 'Go to Advertisements' } },
              { img: IMG.aboutHero, title: 'Print & Literature', text: 'Brochures, leaflets and data sheets for retail and events.', link: { href: '/communication-media/print-literature', label: 'Go to Print & Literature' } },
              { img: IMG.billboardVitaminC, title: 'Online Banners', text: 'IAB display sizes, animation limits and motion rules.', link: { href: '/communication-media/online-banners', label: 'Go to Online Banners' } },
              { img: IMG.trustedBanner, title: 'Retailer Advertising', text: 'Co-op layouts with retailer logo and price/legal zones.', link: { href: '/communication-media/retailer-advertising', label: 'Go to Retailer Advertising' } },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Getting started: do's and don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.logoGreen, text: 'Start every brief by picking the one benefit claim the piece will make.' },
              { kind: 'dont', color: COLORS.lime, text: "Never skip the FDA disclaimer on any piece that references a product's benefit." },
              { kind: 'do', img: IMG.billboardMagnesium, text: 'Keep the current color and typography rules close at hand while briefing outside partners.' },
              { kind: 'dont', color: COLORS.sage, text: 'Never approve a layout that has not been checked against the rules in this portal.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Before you brief an agency</h2>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.lifeSleep, text: 'Share the relevant Communication Media page alongside the creative brief, not just the logo files.' },
              { kind: 'dont', color: COLORS.deepGreen, text: 'Never let a partner invent a new layout pattern instead of following the ones documented here.' },
              { kind: 'do', img: IMG.catHeart, text: 'Route any new format not covered on this portal to the brand team before production.' },
              { kind: 'dont', color: COLORS.fern, text: 'Never finalize imagery or copy without a compliance pass for health claims.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > Advertisements
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/advertisements',
    path: '/communication-media/advertisements',
    title: 'Advertisements',
    description: 'Layout, typography and disclaimer rules for print and out-of-home Nature\'s Bounty advertisements.',
    hero: IMG.billboardMagnesium,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>A layout that reads at a glance</h2><p>Print and out-of-home advertisements are often seen for only a few seconds, so the hierarchy must be instant: a lifestyle image, the product packshot, one headline and a clear call to action. The logo always sits bottom-right, in Deep Green or Cream depending on the background.</p><p>Headlines are set in Sofia Pro ExtraBold, Deep Green, large enough to read from across a store aisle or a highway lane. The call to action is a Vitality Lime pill button, never a plain text link.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Ad formats</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.billboardMagnesium, title: 'Billboard / highway', text: 'One image, one headline, logo bottom-right. No body copy, the message must land in under two seconds.' },
              { img: IMG.billboardVitaminC, title: 'Magazine full page', text: 'Lifestyle image plus packshot, headline, short supporting line and disclaimer in the lower margin.' },
              { img: IMG.billboardGummies, title: 'Transit / out-of-home poster', text: 'Simplified version of the magazine layout, larger type, fewer words, built for distance viewing.' },
              { img: IMG.billboardBComplex, title: 'In-store poster', text: 'Packshot-forward layout paired with the Vitality Lime CTA pill pointing to the shelf.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Motion and animated units</h2><p>Some placements, such as digital out-of-home screens, accept short animated versions of a print layout. Keep motion simple: a fade or gentle rise of the headline and CTA, never a flashing or strobing effect.</p>' },
          { t: 'video', poster: IMG.billboardHairGrowth, caption: 'Animated out-of-home unit (motion placeholder).' },
          { t: 'accordion', items: [
            { title: 'How long can an animated ad loop run?', html: '<p>Keep the full loop under 10 seconds, with the disclaimer visible for at least 4 of those seconds.</p>' },
            { title: 'Can the headline change between frames?', html: '<p>No. Animate supporting elements only; the core headline and claim stay fixed and legible throughout the loop.</p>' },
          ] },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Anatomy of a print ad</h2><p>Every approved layout follows the same structure, whether the format is portrait, landscape or square.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.billboardVitaminC, caption: 'Lifestyle image fills the upper two-thirds of the frame.' },
              { img: IMG.billboardBComplex, caption: 'Packshot and headline anchor the lower third.' },
              { img: IMG.billboardGummies, caption: 'Logo bottom-right, CTA pill directly above the disclaimer line.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Spacing and sizing rules</h2><p>These minimums keep every ad legible and compliant, regardless of final print or placement size.</p>' },
          {
            t: 'table',
            head: ['Element', 'Rule'],
            rows: [
              ['Logo clear space', 'Equal to the height of the capital "N" on every side'],
              ['Logo position', 'Bottom-right corner, never centered or top-aligned'],
              ['Headline', 'Sofia Pro ExtraBold, Deep Green, minimum 36 pt at final print size'],
              ['CTA pill', 'Vitality Lime fill, Deep Green text, minimum 28 px tall on digital'],
              ['Disclaimer', 'Minimum 6 pt / 9 px, full width of the layout, never cropped or obscured'],
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.billboardMagnesium, text: 'Always include the full FDA disclaimer wherever a benefit claim appears.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never shrink or crop the disclaimer to fit a tight layout.' },
              { kind: 'do', img: IMG.logoGreen, text: 'Keep the logo bottom-right at the documented minimum clear space.' },
              { kind: 'dont', color: COLORS.deepGreen, text: 'Never use words like "cure" or "treat"; use "supports" or "helps maintain" instead.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > Print & Literature
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/literature',
    path: '/communication-media/print-literature',
    title: 'Print & Literature',
    description: 'Guidance for brochures, leaflets and data sheets used in retail, events and sales support.',
    hero: IMG.aboutHero,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Printed materials that teach, not just sell</h2><p>Brochures, leaflets and data sheets give us room that an ad does not: space to explain ingredients, usage and the science behind a product. They still follow the same visual system, but body copy carries more of the message than imagery.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Literature types</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.aboutHero, title: 'Brochure', text: 'Multi-page overview of a product line, used in retail displays and sales kits.' },
              { img: IMG.info2, title: 'Leaflet', text: 'Single-sheet, folded format for shelf-edge takeaways and event handouts.' },
              { img: IMG.catDigestive, title: 'Shelf talker', text: 'Small-format card clipped to a shelf, one benefit and one packshot only.' },
              { img: IMG.info3, title: 'Data sheet', text: 'Ingredient and usage detail for pharmacists, trainers and retail staff.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Page layout reference</h2><p>Across every format, the cover leads with a lifestyle image and headline; interior pages pair short paragraphs with ingredient or packshot imagery; the back page always closes with the disclaimer and logo.</p>' },
          { t: 'image', img: IMG.lifeWholeBody, caption: 'Cover: lifestyle image, headline, logo bottom-right.' },
          { t: 'image', img: IMG.info1, caption: 'Interior spread: short paragraphs paired with supporting imagery.' },
          { t: 'image', img: IMG.packCoq10, caption: 'Ingredient page: packshot with clear, factual benefit language.' },
          { t: 'image', img: IMG.trustedBanner, caption: 'Back page: disclaimer, logo and sourcing information.' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.info2, text: 'Use short paragraphs and bullet lists so retail staff can scan quickly.' },
              { kind: 'dont', color: COLORS.sage, text: 'Never bury the disclaimer in dense body copy where it can be missed.' },
              { kind: 'do', img: IMG.packCoq10, text: 'Pair every ingredient claim with plain-language explanation.' },
              { kind: 'dont', color: COLORS.fern, text: 'Never print literature without a brand team compliance review first.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > Online Banners
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/online-banners',
    path: '/communication-media/online-banners',
    title: 'Online Banners',
    description: 'IAB display banner sizes, motion limits and layout rules for digital advertising.',
    hero: IMG.billboardVitaminC,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Small space, same brand</h2><p>Display banners compress the full advertising layout into a handful of standard IAB sizes. The hierarchy stays the same: image, headline, CTA pill, logo and disclaimer, scaled to fit without losing legibility.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Where banners run</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.billboardVitaminC, title: 'Programmatic display', text: 'Standard IAB sizes served across ad exchanges and partner sites.' },
              { img: IMG.billboardBComplex, title: 'Retail media networks', text: 'Banners placed on retailer sites and apps, often paired with a product link.' },
              { img: IMG.lifeSkin, title: 'Social display', text: 'Square and vertical crops of the same creative for feed and story placements.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Animated banners</h2><p>Most placements accept lightweight HTML5 animation. Keep the motion calm: a single fade or slide transition between no more than three frames, ending on a static frame that includes the full disclaimer.</p>' },
          { t: 'video', poster: IMG.billboardGummies, caption: 'Animated banner sequence (motion placeholder).' },
          { t: 'accordion', items: [
            { title: 'How many animation loops are allowed?', html: '<p>A maximum of three loops, then the banner must hold on the static final frame.</p>' },
            { title: 'Can file weight limits affect the design?', html: '<p>Yes. Keep imagery compressed and avoid unnecessary frames so the file stays under the ad network\'s weight limit.</p>' },
          ] },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Static banner anatomy</h2><p>On the smallest sizes, drop the lifestyle image and lead with packshot, headline and CTA only.</p>' },
          { t: 'image', img: IMG.packMagnesium, caption: 'Packshot-led layout for narrow and small banner sizes.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Sizes and animation limits</h2><p>Use these standard IAB sizes. Anything smaller than 320×50 should drop to logo, short claim and CTA only.</p>' },
          {
            t: 'table',
            head: ['Size', 'Use', 'Max animation loops'],
            rows: [
              ['300×250', 'Medium rectangle, in-content placements', '3 loops'],
              ['728×90', 'Leaderboard, top of page', '3 loops'],
              ['160×600', 'Wide skyscraper, sidebar', '3 loops'],
              ['320×50', 'Mobile banner', '1 loop, static preferred'],
              ['970×250', 'Billboard, high-impact homepage takeover', '3 loops'],
            ],
          },
          { t: 'accordion', items: [
            { title: 'Can the CTA pill animate separately from the headline?', html: '<p>Yes, a subtle pulse on the CTA pill is allowed on the final static frame, but the headline itself must stay still.</p>' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.billboardVitaminC, text: 'End every animated banner on a static frame with the full disclaimer visible.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never use flashing, strobing or rapid color shifts to grab attention.' },
              { kind: 'do', img: IMG.packMagnesium, text: 'Simplify to packshot and CTA only on sizes below 320×50.' },
              { kind: 'dont', color: COLORS.deepGreen, text: 'Never exceed three animation loops or let a banner auto-replay indefinitely.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > Retailer Advertising
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/dealer-advertisement',
    path: '/communication-media/retailer-advertising',
    title: 'Retailer Advertising',
    description: 'How retail partners co-brand Nature\'s Bounty in circulars, endcap signage and digital co-op ads.',
    hero: IMG.trustedBanner,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Sharing the layout with a retail partner</h2><p>Retailer advertising always carries two brands: ours and the store's. These layouts reserve a dedicated zone for the retailer's logo and pricing, while keeping Nature's Bounty's packshot, headline and disclaimer intact and untouched by local edits.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Co-op formats</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.trustedBanner, title: 'Weekly circular ad', text: 'Packshot and headline supplied by us; price and retailer logo supplied by the store.' },
              { img: IMG.catImmune, title: 'Endcap signage', text: 'Large-format in-store sign built from our approved packshot and claim library.' },
              { img: IMG.lifeSkin, title: 'Retailer digital co-op banner', text: 'Standard IAB sizes rebuilt with a reserved retailer logo zone, see Online Banners.' },
              { img: IMG.packProbiotic10, title: 'Shelf tag', text: 'Small-format price tag pairing our packshot with the retailer\'s pricing system.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Layout anatomy</h2><p>Our content occupies the upper two-thirds; the retailer logo and price/legal zone sit in a clearly separated lower band, never overlapping our disclaimer.</p>' },
          { t: 'image', img: IMG.catDigestive, caption: 'Our packshot and headline stay fixed; the lower band is reserved for the retailer.' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: "<h2>Do's and don'ts for retailer zones</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.trustedBanner, text: 'Keep the retailer logo and pricing fully inside the designated lower band.' },
              { kind: 'dont', color: COLORS.sage, text: "Never let a retailer resize, recolor or reposition Nature's Bounty's logo or packshot." },
              { kind: 'do', img: IMG.catImmune, text: 'Keep our disclaimer at full size even when a price callout is added nearby.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never allow retailer legal copy to overlap or crowd our disclaimer text.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'accordion', items: [
            { title: 'Who approves a new co-op layout before it runs with a retailer?', html: '<p>The brand team reviews every co-op layout, including how the retailer logo zone is sized and placed, before it is sent to the retail partner.</p>' },
            { title: 'Can a retailer add their own callout badge?', html: '<p>Only within the reserved lower band. Badges may never be placed over our imagery, headline or disclaimer.</p>' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Spacing and sizing rules</h2><p>These minimums keep our content legible once a retailer applies their own logo and pricing.</p>' },
          {
            t: 'table',
            head: ['Element', 'Rule'],
            rows: [
              ['Retailer logo zone', 'Minimum 20% of the layout height, bottom band only'],
              ['Price callout', 'Minimum 14 pt, positioned within the retailer zone only'],
              ['Legal/fine print (retailer)', 'Minimum 6 pt, separated from our disclaimer by a visible rule line'],
              ['Our disclaimer', 'Full size and full width as defined in Advertisements, never reduced to fit'],
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Another layout example</h2><p>The same structure applies whether the format is a full-page circular ad or a narrow endcap sign.</p>' },
          { t: 'image', img: IMG.catHeart, caption: 'Endcap signage with a reserved retailer pricing strip.' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Final checks before approval</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.catHeart, text: 'Confirm the retailer proof matches our most recent approved packshot and claim language.' },
              { kind: 'dont', color: COLORS.deepGreen, text: 'Never approve a proof where the retailer has added an unapproved health claim near our product.' },
              { kind: 'do', img: IMG.packProbiotic10, text: 'Send the retailer a fresh packshot file for every new product launch or label update.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > Newsletter
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/newsletter',
    path: '/communication-media/newsletter',
    title: 'Newsletter',
    description: "Layout, modules and compliance rules for Nature's Bounty email newsletters.",
    hero: IMG.info1,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Built for the inbox</h2><p>Email newsletters are designed at a fixed 600 px width so they render reliably across inboxes and devices. A clear preheader line, one strong hero image and a single primary CTA matter more here than anywhere else: most readers decide to keep scrolling within seconds.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Newsletter types</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.aboutSplit, title: 'Welcome series', text: 'Introduces the brand essence and a first product recommendation to new subscribers.' },
              { img: IMG.billboardMagnesium, title: 'Promotional', text: 'Single offer, single CTA, built around one hero product.' },
              { img: IMG.info2, title: 'Educational', text: 'Explains an ingredient or wellness topic, links back to supporting articles.' },
              { img: IMG.packSleepGummies, title: 'Replenishment reminder', text: 'Prompts a repeat purchase for a product the subscriber already uses.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Modules</h2><p>Every newsletter is assembled from the same set of reusable modules, in the same order: header, hero banner, product grid, and footer.</p>' },
          { t: 'image', img: IMG.logoGreen, caption: 'Header module: logo, preheader text link, simple top navigation.' },
          { t: 'image', img: IMG.billboardMagnesium, caption: 'Hero banner module: one image, one headline, one CTA pill.' },
          { t: 'image', img: IMG.packMultiGummies, caption: 'Product grid module: up to four packshots with short benefit lines.' },
          { t: 'image', img: IMG.trustedBanner, caption: 'Footer module: disclaimer, unsubscribe link and social icons.' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: "<h2>Subject line and preheader</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.info1, text: 'Keep subject lines under 50 characters and focused on one benefit or offer.' },
              { kind: 'dont', color: COLORS.fern, text: 'Never use disease-related words like "cure" or "treat" in a subject line.' },
              { kind: 'do', img: IMG.info2, text: 'Use the preheader to add a second, complementary detail, not a repeat of the subject line.' },
              { kind: 'dont', color: COLORS.sage, text: 'Never leave the preheader blank; inboxes will fill it with stray body text.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'accordion', items: [
            { title: 'Does every newsletter need alt text on images?', html: '<p>Yes. Every image module needs descriptive alt text so the email remains accessible when images are blocked.</p>' },
            { title: 'What has to be in the footer for legal reasons?', html: '<p>The full FDA disclaimer, a working unsubscribe link and our mailing address are required on every send.</p>' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Full layout example</h2><p>A promotional newsletter using the standard module order.</p>' },
          { t: 'image', img: IMG.billboardGummies, caption: 'Hero banner leading into a product grid and disclaimer footer.' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>CTA button rules</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.billboardBComplex, text: 'Use one primary CTA pill per newsletter, in Vitality Lime with Deep Green text.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never stack more than one competing call to action above the fold.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > Audio Ads
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/radio-commercials',
    path: '/communication-media/audio-ads',
    title: 'Audio Ads',
    description: "Voice, pacing and disclaimer rules for Nature's Bounty radio, podcast and streaming audio spots.",
    hero: IMG.lifeWholeBody,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>The brand you can hear</h2><p>Radio, podcast and streaming sound ads carry the brand without a single visual. Voice, pacing and the sonic logo do the work that color and typography do elsewhere, and the FDA disclaimer must still be read aloud in full, not just shown on screen.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Companion visual assets</h2><p>Many podcast and streaming platforms display companion art alongside a sound ad. Use these approved files rather than a screenshot of a print ad.</p>' },
          { t: 'downloads', items: [
            { file: FILES.logoGreenSvg, text: 'Companion logo for light-background streaming-platform artwork.' },
            { file: FILES.trustedBannerPng, text: 'Companion banner image for podcast and streaming placements.' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Voice direction</h2><p>The voice is warm, conversational and confident, never clinical or urgent. Read at a natural pace, roughly 150 words per minute, with a brief pause before the disclaimer so it registers as a distinct, deliberate statement rather than fine print rushed through.</p>" },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Structure of a spot</h2><p>A standard 30-second spot opens with the benefit, moves into a short supporting detail, and closes with the brand name, call to action and disclaimer.</p>' },
          { t: 'callout', kind: 'info', html: '<p>Every spot opens and closes on the two-second Nature\'s Bounty sonic logo: a simple, warm three-note phrase that mirrors the wordmark\'s tone. Treat it as a fixed asset, like the logo file, not something to be re-composed per campaign.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Do's and don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.lifeWholeBody, text: 'Read the full FDA disclaimer aloud, clearly and at normal speaking pace, on every spot.' },
              { kind: 'dont', color: COLORS.deepGreen, text: 'Never speed up or fade out the disclaimer to save time.' },
              { kind: 'do', img: IMG.logoGreen, text: 'Open and close every spot with the approved sonic logo.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never use an urgent or high-pressure tone; keep the voice warm and conversational.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Companion placement example</h2><p>When a platform supports visual companion art, pair it simply with the sound ad.</p>' },
          { t: 'image', img: IMG.trustedBanner, caption: 'Companion banner shown alongside a streaming sound placement.' },
        ],
      },
    ],
  },
];
