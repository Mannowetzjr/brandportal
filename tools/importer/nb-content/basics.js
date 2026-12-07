/* eslint-disable */
import { IMG, COLORS, FILES } from './assets.js';

export default [
  // ------------------------------------------------------------------
  // Brand Appearance > Brand Essence
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/2307#/-/progressive-premium',
    path: '/brand-appearance/brand-essence',
    title: 'Brand Essence',
    description: "What Nature's Bounty stands for, and how that idea shapes every brand decision.",
    hero: IMG.lifeWholeBody,
    sections: [
      {
        blocks: [
          {
            t: 'text',
            html: "<h2>Wellness you can trust, every single day</h2><p>Nature's Bounty exists to help people feel their best, naturally. We take the complexity out of wellness with products that are rigorously tested, clearly explained and genuinely enjoyable to use. Our brand essence is the thread that connects a bottle on a shelf, a headline in an ad, and the tone of a customer email.</p><p>Every decision, from the words we choose to the color of a button, should reinforce three ideas: we are warm, we are optimistic and we are backed by science. This section explains why, so that every team can apply it consistently without needing to ask permission for every detail.</p>",
          },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Accessible, not clinical</h2><p>Supplement brands often default to sterile, lab-coat visuals. We do the opposite. Nature\'s Bounty translates science into everyday language and warm, human imagery, so wellness feels like something anyone can start today, not a regimen reserved for experts.</p>' },
          { t: 'image', img: IMG.lifeSkin, caption: "Warmth and approachability guide every Nature's Bounty expression." },
          { t: 'text', html: '<p>This does not mean we simplify the facts. It means we choose the clearest way to say them.</p>' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Optimistic, not overpromising</h2><p>We talk about progress, consistency and feeling good, never about curing or treating. Our language supports realistic expectations: supplements help maintain health as part of a balanced lifestyle, they are not a quick fix.</p>' },
          { t: 'image', img: IMG.lifeSleep, caption: 'Optimism in our imagery stays grounded and real, never exaggerated.' },
          { t: 'text', html: '<p>See <a href="/basics/tone-of-voice">Tone of Voice</a> for the specific words and phrases that keep every claim honest and compliant.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Backed by science, shown simply</h2><p>Every formulation decision is grounded in research. We make that visible through clear labeling, transparent sourcing information and a visual system that favors clarity over decoration.</p>' },
          { t: 'image', img: IMG.catHeart, caption: 'Category imagery keeps the focus on the benefit, supported by real ingredients.' },
          { t: 'text', html: '<p>Explore how this essence becomes visible identity in <a href="/basics/logo">Logo</a>, <a href="/basics/colors">Colors</a> and <a href="/basics/imagery">Imagery</a>.</p>' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Basics > Logo
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1811#/-/rings',
    path: '/basics/logo',
    title: 'Logo',
    description: "Construction, clear space, sizing and color rules for the Nature's Bounty logo.",
    hero: IMG.logoGreen,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>The signature of our brand</h2><p>The Nature's Bounty logo is our most recognizable asset. It should appear clean, uncluttered and consistent everywhere it is used, from packaging to digital ads to retail signage. The rules on this page are not stylistic preferences, they protect the logo's legibility and trust value.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'type-specimen',
            items: [
              { label: "Wordmark / Deep Green on light", weight: 700, size: 'xl', sample: "Nature's Bounty" },
              { label: "Wordmark / Cream on dark", weight: 700, size: 'xl', sample: "Nature's Bounty" },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'downloads', items: [
            { file: FILES.logoGreenSvg, text: 'Primary logo for use on light backgrounds (Linen, Cream, White).' },
            { file: FILES.logoCreamSvg, text: 'Reversed logo for use on dark backgrounds (Deep Green, Charcoal, photography).' },
          ] },
          { t: 'text', html: '<p>Only use the official logo files listed above. Never redraw, trace or recreate the wordmark from a screenshot.</p>' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          {
            t: 'cards',
            items: [
              { img: IMG.logoGreen, title: 'Primary lockup', text: 'Deep Green wordmark on Linen, Cream or White backgrounds. The default for print, packaging and most digital placements.' },
              { img: IMG.logoCream, title: 'Reversed lockup', text: 'Cream wordmark for Deep Green, Charcoal or photographic backgrounds with sufficient contrast.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Clear space and minimum size</h2><p>Keep a minimum clear space around the logo equal to the height of the capital 'N' in the wordmark. No text, imagery or other graphic elements should enter this zone.</p>" },
          { t: 'image', img: IMG.logoGreen, caption: "Clear space is measured from the height of the 'N'." },
          { t: 'text', html: '<p>Never scale the logo below the stated minimums: it becomes illegible and undermines brand trust at small sizes such as favicons or app icons, where a simplified mark should be requested instead.</p>' },
        ],
      },
      {
        blocks: [
          {
            t: 'table',
            head: ['Use case', 'Minimum size'],
            rows: [
              ['Print', '20 mm wide'],
              ['Digital / screen', '24 px wide'],
              ['Favicon or app icon', 'Use the simplified mark, request from brand team'],
            ],
          },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Backgrounds and placement</h2><p>The logo should always sit on a flat color or a clean, uncluttered part of a photograph. Avoid busy textures, gradients that cross typographic strokes, or low-contrast backgrounds that compromise legibility.</p>" },
          {
            t: 'carousel',
            slides: [
              { img: IMG.lifeWholeBody, caption: 'Logo placed in a clean, open area of the frame.' },
              { img: IMG.aboutHero, caption: 'Logo on a solid Deep Green panel, Cream version.' },
              { img: IMG.lifeSkin, caption: 'Logo kept clear of busy textures and faces.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'accordion', items: [
            { title: 'Can I add a tagline directly under the logo?', html: '<p>Yes, following the lockup rules described in <a href="/basics/brand-claim">Brand Claim</a>. Never attach unapproved taglines or descriptors to the logo itself.</p>' },
            { title: 'Can I use the logo in a sentence of text?', html: "<p>No. The logo is a graphic mark, not a typographic substitute for the words \"Nature's Bounty\" in running text.</p>" },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Spacing reference</h2><p>When placing the logo near other elements such as navigation, product packshots or partner marks, use the clear-space value above as the minimum gutter in every direction.</p>' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.lime, text: 'Never recolor the logo outside approved Deep Green / Cream variants.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never stretch, condense or distort the proportions.' },
              { kind: 'dont', img: IMG.lifeSleep, text: 'Never rotate the logo or place it at an angle.' },
              { kind: 'dont', img: IMG.catImmune, text: 'Never add shadows, outlines, glows or other effects.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Basics > Brand Claim
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1811#/-/brand-claim',
    path: '/basics/brand-claim',
    title: 'Brand Claim',
    description: "How to use our brand claim, \"Feel your best, naturally.\"",
    hero: IMG.lifeSleep,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Feel your best, naturally.</h2><p>Our brand claim captures what every product and every piece of communication should promise: a realistic, grounded sense of wellbeing, achieved through natural ingredients and consistent habits. It is not a product-specific slogan, it is the idea behind the whole brand.</p>' },
          { t: 'downloads', items: [{ file: FILES.logoGreenSvg, text: 'Approved lockup file pairing the logo with the brand claim.' }] },
          { t: 'text', html: '<p>Use this claim consistently across campaigns, packaging and the About page. Do not alter the wording, punctuation or capitalization.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'cards',
            items: [
              { img: IMG.lifeWholeBody, title: 'Campaign headline', text: 'The claim can anchor a campaign as the primary headline, set in the brand typeface.' },
              { img: IMG.aboutHero, title: 'Logo lockup', text: 'Paired directly beneath the logo at a fixed ratio, never larger than the wordmark.' },
              { img: IMG.trustedBanner, title: 'Packaging footer', text: 'A quiet reinforcement on pack, set small and in a single supporting color.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Lockup proportions</h2><p>When combined with the logo, the claim sits below the wordmark, left-aligned to the leading edge of the "N", at roughly one third the cap-height of the logo.</p>' },
          { t: 'image', img: IMG.logoGreen, caption: 'Claim set below the logo at approved proportions.' },
        ],
      },
      {
        blocks: [
          {
            t: 'carousel',
            slides: [
              { img: IMG.billboardMagnesium, caption: 'Claim used as a campaign headline over a lifestyle visual.' },
              { img: IMG.billboardVitaminC, caption: 'Claim paired with a single hero product.' },
              { img: IMG.lifeWomen, caption: 'Claim used sparingly in a lifestyle-led layout.' },
            ],
          },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Translations and adaptations</h2><p>Approved translations preserve the same tone: encouraging, natural and understated. Avoid literal word-for-word translations that lose the warmth of the English original; work with the brand team to approve any localized version.</p>' },
          {
            t: 'cards',
            items: [
              { title: 'Keep it short', text: 'The claim works because it is brief. Do not expand it into a longer sentence.' },
              { title: 'Keep it calm', text: 'No exclamation marks or superlatives added to the claim itself.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Where it appears</h2><p>Primary uses: campaign headlines, the homepage hero, the About page, and the packaging footer. It should not appear more than once within a single layout.</p>' },
          { t: 'image', img: IMG.aboutSplit, caption: 'Claim reinforcing the brand story on the About page.' },
        ],
      },
      {
        blocks: [
          {
            t: 'carousel',
            slides: [
              { img: IMG.lifeDigestive, caption: 'Claim applied to a digestive-wellness campaign.' },
              { img: IMG.packProbiotic10, caption: 'Claim kept off-pack on primary labels; reserved for secondary panels.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'downloads', items: [{ file: FILES.logoCreamSvg, text: 'Reversed lockup for dark or photographic backgrounds.' }] },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.deepGreen, text: 'Never change the wording, e.g. "Feel your best naturally" without the comma.' },
              { kind: 'dont', img: IMG.lifeSkin, text: 'Never pair the claim with a competing headline in the same layout.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never set the claim in a condensed or italic style.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Basics > Colors
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1811#/-/colours',
    path: '/basics/colors',
    title: 'Colors',
    description: "The Nature's Bounty color palette: primary, secondary and neutral tones, and how to combine them.",
    hero: IMG.catDigestive,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>A palette rooted in nature</h2><p>Our colors come directly from the plants and ingredients behind our products. Deep Green and Vitality Lime lead every layout; Leaf Green, Sage and Fern provide supporting range; Linen, Cream, Charcoal and White keep layouts calm and readable.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: 'Primary palette', text: 'Deep Green and Vitality Lime should cover roughly 60% of any layout: backgrounds, headlines and key actions.' },
              { title: 'Secondary palette', text: 'Leaf Green, Sage and Fern add roughly 30%: supporting graphics, icons and illustration fills.' },
              { title: 'Neutral palette', text: 'Linen, Cream, Charcoal and White make up the remaining 10%: body copy, backgrounds and fine detail.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'downloads', items: [{ file: FILES.trustedBannerPng, text: 'Reference swatch sheet showing approved hex and RGB values.' }] },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Primary colors</h2><p>Deep Green is our anchor: used for logos, headlines and body text on light backgrounds. Vitality Lime is reserved for accents, buttons and calls to action, never for large background fields where it can overwhelm.</p>' },
          { t: 'colors', items: [COLORS.deepGreen, COLORS.lime] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts — primary colors</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Use Deep Green for headlines and body text on Linen or White.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never use Vitality Lime as a full-page background; it reduces text contrast.' },
            ],
          },
          { t: 'colors', items: [COLORS.deepGreen, COLORS.lime] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Secondary palette</h2><p>Leaf Green, Sage and Fern extend the palette for charts, icon fills, illustration and badges. They should support the primary palette, not replace it as the dominant color of a layout.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Secondary palette and don'ts</h2><p>Sage works well as a soft section background behind Deep Green text; Fern suits data visualization alongside Leaf Green.</p>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.sage, text: 'Use Sage as a gentle section background with Deep Green text.' },
              { kind: 'dont', color: COLORS.fern, text: "Never combine Fern text on a Leaf Green background: contrast is too low." },
            ],
          },
          { t: 'colors', items: [COLORS.leafGreen, COLORS.sage] },
          { t: 'colors', items: [COLORS.fern] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Neutrals and accessible pairings</h2><p>Linen and Cream are our default light backgrounds; Charcoal is the default body copy color on light backgrounds; White text is reserved for use on Deep Green. Always confirm text pairings meet WCAG AA contrast before shipping a layout.</p>' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: "<h2>Neutral palette and don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.charcoal, text: 'Pair Charcoal body copy on Linen or White backgrounds.' },
              { kind: 'do', color: COLORS.white, text: 'Pair White text on Deep Green backgrounds for maximum contrast.' },
              { kind: 'dont', color: COLORS.cream, text: 'Never set Charcoal text on Cream at small sizes; use White or Deep Green on Cream sparingly instead.' },
            ],
          },
          { t: 'colors', items: [COLORS.linen, COLORS.cream] },
          { t: 'colors', items: [COLORS.charcoal, COLORS.white] },
        ],
      },
      {
        blocks: [
          { t: 'downloads', items: [{ file: FILES.trustedBannerPng, text: 'Downloadable palette reference for design and packaging teams.' }] },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Basics > Typography
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1811#/-/typography',
    path: '/basics/typography',
    title: 'Typography',
    description: "Sofia Pro and Montserrat usage, weights and spacing for Nature's Bounty.",
    hero: IMG.lifeWomen,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Confident, readable and warm</h2><p>Sofia Pro is our brand typeface: a rounded, humanist sans serif that feels friendly without losing clarity at small sizes. Montserrat is our approved free fallback for environments where Sofia Pro cannot be licensed, such as some third-party platforms.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'type-specimen',
            items: [
              { label: 'Headline / ExtraBold 800', weight: 800, size: 'xl', sample: 'Feel your best.' },
              { label: 'Subhead / Bold 700', weight: 700, size: 'lg', sample: 'Backed by science.' },
              { label: 'UI / Medium 500', weight: 500, size: 'md', sample: 'Shop the collection' },
              { label: 'Body / Regular 400', weight: 400, size: 'md', sample: 'Taken daily, as part of a balanced diet.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'downloads', items: [{ file: FILES.montserrat, text: 'Montserrat, the approved free fallback typeface for web and partner platforms.' }] },
          { t: 'text', html: '<p>Only request Sofia Pro license files from the brand team; never substitute a visually similar third-party font.</p>' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: 'Weights', text: 'Four weights are approved: 400 Regular, 500 Medium, 700 Bold and 800 ExtraBold. Avoid light or thin weights, which lose legibility at small sizes.' },
              { title: 'Headline tracking', text: 'Large headlines use tight letter-spacing of −0.6px to keep the rounded letterforms feeling confident rather than loose.' },
              { title: 'Body copy', text: 'Body text uses Regular 400 at default tracking, with generous line height for easy reading on pack and on screen.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Scale and hierarchy</h2><p>Use a clear type scale: ExtraBold 800 for primary headlines, Bold 700 for subheads, Medium 500 for buttons and labels, Regular 400 for body copy and captions.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.billboardBComplex, caption: 'Headline set in ExtraBold 800 with tight tracking.' },
              { img: IMG.info2, caption: 'Subhead and body pairing on an infographic layout.' },
              { img: IMG.trustedBanner, caption: 'Medium 500 used for a UI label and call to action.' },
            ],
          },
          { t: 'text', html: '<p>Never mix more than two weights within a single block of text.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Fallback and web use</h2><p>On platforms without Sofia Pro support, Montserrat 400/500/700/800 is the only approved substitute. Do not substitute system fonts such as Arial or Helvetica.</p>' },
          { t: 'downloads', items: [{ file: FILES.montserrat, text: 'Montserrat specimen and licensing details for web projects.' }] },
          { t: 'text', html: '<p>Keep the same hierarchy and tracking guidance when using the fallback typeface.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.charcoal, text: 'Never use a light or thin weight for headlines.' },
              { kind: 'dont', color: COLORS.leafGreen, text: 'Never stretch, condense or apply drop shadows to type.' },
              { kind: 'dont', color: COLORS.lime, text: "Never set body copy in Vitality Lime on a light background." },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Basics > Layout Structure
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1811#/-/layout-structure',
    path: '/basics/layout-structure',
    title: 'Layout Structure',
    description: "Grid, margins and button shapes that keep Nature's Bounty layouts consistent.",
    hero: IMG.info1,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>A calm, consistent grid</h2><p>Every Nature's Bounty layout, from a landing page to a product detail module, is built on a simple 12-column grid with generous margins. This keeps pages easy to scan, whether they are dense with product information or a single lifestyle image.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: 'Desktop grid', text: '12 columns, 24px gutters, margins scale with viewport width up to a maximum content width.' },
              { title: 'Tablet grid', text: '8 columns, 20px gutters, margins reduce proportionally.' },
              { title: 'Mobile grid', text: '4 columns, 16px gutters, single-column stacking for most modules.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Spacing and buttons</h2><p>Section padding steps in multiples of 8px. Buttons use a fully rounded "pill" shape with generous horizontal padding, reinforcing the friendly, approachable tone of the brand.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.trustedBanner, caption: 'Pill-shaped primary button with Vitality Lime fill.' },
              { img: IMG.billboardGummies, caption: 'Layout using the 12-column grid with generous margins.' },
            ],
          },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.trustedBanner, text: 'Use fully rounded pill buttons for primary and secondary actions.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never use sharp-cornered or partially rounded buttons.' },
              { kind: 'dont', color: COLORS.deepGreen, text: 'Never crowd margins; always respect the minimum gutter.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Basics > Imagery
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1811#/-/imagery',
    path: '/basics/imagery',
    title: 'Imagery',
    description: "Photography style for lifestyle, product and botanical imagery across the brand.",
    hero: IMG.lifeWholeBody,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Real light, real people</h2><p>Nature's Bounty photography favors warm, natural light and genuine, unposed moments over studio perfection. Our imagery should feel like it could be a photo from someone's own morning routine, not an advertising set.</p>" },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.lifeWholeBody, html: '<h3>Lifestyle photography</h3><p>Shot in warm, natural light, ideally outdoors or near a window. Subjects are real people engaged in an everyday wellness moment: stretching, preparing a meal, starting the day.</p>', reverse: false },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.lifeSkin, html: '<h3>Diversity and authenticity</h3><p>Cast a genuine range of ages, skin tones and body types. Avoid overly retouched skin or exaggerated expressions; authenticity builds the trust our brand depends on.</p>', reverse: true },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.packCoq10, html: '<h3>Product packshots</h3><p>Packshots are always on a clean white background, shot straight-on with soft, even shadow. Labels must be fully legible with no glare across the claims.</p>', reverse: false },
          { t: 'image', img: IMG.packMagnesium, caption: 'Straight-on packshot on pure white, soft contact shadow.' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Category and campaign imagery</h2><p>Category tiles pair a packshot or key ingredient with a simple, uncluttered background in a brand color.</p>' },
          {
            t: 'cards',
            items: [
              { img: IMG.catDigestive, title: 'Digestive health', text: 'Ingredient-forward tile with a calm Sage background.' },
              { img: IMG.catHeart, title: 'Heart health', text: 'Packshot paired with a simple supporting graphic.' },
              { img: IMG.catImmune, title: 'Immune support', text: 'Warm lifestyle photography with a product in context.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.billboardMagnesium, html: '<h3>Campaign key visuals</h3><p>Campaign imagery combines a hero product with a single, clear benefit statement and generous negative space for headline type.</p>', reverse: false },
          {
            t: 'cards',
            items: [
              { img: IMG.billboardVitaminC, title: 'Single-product focus', text: 'One product per key visual keeps the benefit message clear.' },
              { img: IMG.billboardGummies, title: 'Negative space', text: 'Leave room for a headline set in Sofia Pro ExtraBold.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.lifeSleep, html: "<h3>Botanical detail</h3><p>Close-up botanical imagery, such as leaves, roots or whole ingredients, reinforces the \"naturally\" part of our claim and works well as texture behind text on dark sections.</p>", reverse: true },
          {
            t: 'cards',
            items: [
              { img: IMG.lifeDigestive, title: 'Ingredient close-ups', text: 'Macro shots of real botanicals, lit warmly.' },
              { img: IMG.aboutSplit, title: 'Texture backgrounds', text: 'Soft-focus botanical imagery behind Cream headline text.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>What to avoid</h2><p>Avoid harsh studio lighting, stock-photo clichés (exaggerated smiles, isolated hand gestures), and any medical imagery such as stethoscopes or clinical settings that could overstate a product\'s role.</p>' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: 'Keep it warm', text: 'Natural light beats studio flash in every placement.' },
              { title: 'Keep it real', text: 'Cast real people; avoid generic stock photography.' },
              { title: 'Keep it clear', text: 'One product, one benefit, one clean background per image.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<p>For icon and illustration treatments that pair with photography, see <a href="/basics/illustration">Illustration</a> and <a href="/basics/icons">Icons</a>.</p>' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Basics > Illustration
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1811#/-/illustration',
    path: '/basics/illustration',
    title: 'Illustration',
    description: "Simple botanical line illustration for diagrams, packaging and editorial content.",
    hero: IMG.lifeDigestive,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Simple botanical line art</h2><p>Illustration is used sparingly to explain ingredients, benefits or routines where photography is too literal. Our style is simple, single-weight line art in Leaf Green, inspired by botanical field sketches.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Construction</h2><p>Lines are a consistent 2px weight with rounded caps. Forms are simplified to their essential shape: a leaf, a root, a capsule. No shading, gradients or color fills beyond the single Leaf Green line.</p>' },
          {
            t: 'cards',
            items: [
              { title: 'Single weight', text: 'All strokes are the same 2px weight, no variation for emphasis.' },
              { title: 'One color', text: 'Leaf Green only; never multicolor or gradient line art.' },
            ],
          },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Don'ts — color</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.leafGreen, text: 'Use Leaf Green for all illustration line work.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never render illustration in Vitality Lime; it loses contrast on light backgrounds.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts — line weight</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.lifeDigestive, text: 'Keep a consistent 2px stroke across every illustrated element.' },
              { kind: 'dont', img: IMG.catImmune, text: 'Never vary stroke weight for faux depth or emphasis.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts — complexity</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.leafGreen, text: 'Simplify forms to their most recognizable silhouette.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never add fine detail that disappears at small sizes.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts — fills</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.sage, text: 'Use a flat Sage shape only as an optional background behind the line art.' },
              { kind: 'dont', color: COLORS.fern, text: 'Never fill the illustrated shapes themselves with solid color.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts — scale</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.info3, text: 'Scale illustrations uniformly, preserving stroke weight.' },
              { kind: 'dont', img: IMG.info2, text: 'Never stretch an illustration disproportionately to fill a space.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Where illustration appears</h2><p>Use it for ingredient diagrams, routine explainers (e.g. "morning, midday, evening"), and packaging call-outs where a photograph would be too literal.</p>' },
          {
            t: 'cards',
            items: [
              { img: IMG.info1, title: 'Ingredient diagrams', text: 'A simple line drawing of the key botanical behind a formulation.' },
              { img: IMG.info2, title: 'Routine explainers', text: 'A short sequence of icons showing when to take a supplement.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts — pairing with photography</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.lifeWholeBody, text: 'Pair illustration with photography on separate, clearly divided zones.' },
              { kind: 'dont', img: IMG.lifeSkin, text: 'Never overlay illustration directly on top of a photograph.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'image', img: IMG.info3, caption: 'A finished botanical line illustration used in packaging support material.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Basics > Icons
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1811#/-/icons',
    path: '/basics/icons',
    title: 'Icons',
    description: "Rounded line-icon style for UI, packaging and in-store use.",
    hero: IMG.catHeart,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Rounded, friendly, consistent</h2><p>Our icon set uses a single 2px rounded line style across UI, packaging and in-store signage. Rounded corners and line caps echo the friendly, approachable tone used throughout the brand.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Grid and construction</h2><p>Icons are built on a 24px grid with consistent corner radii and 2px stroke weight, so they feel like one family even when drawn by different designers.</p>' },
          {
            t: 'cards',
            items: [
              { title: '24px grid', text: 'Every icon is designed and exported on the same base grid.' },
              { title: '2px rounded stroke', text: 'Consistent stroke weight and rounded caps across the set.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Category icon set</h2><p>Category icons (digestive, heart, immune, sleep, beauty) use the same stroke weight with a single recognizable symbol per category.</p>' },
          { t: 'image', img: IMG.catDigestive, caption: 'Digestive health category icon applied to a navigation tile.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>In context</h2><p>See the icon set applied across navigation, filters and packaging call-outs.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.catHeart, caption: 'Heart health icon in a category navigation bar.' },
              { img: IMG.catImmune, caption: 'Immune support icon paired with a product tile.' },
              { img: IMG.info1, caption: 'Icon set used in a routine explainer graphic.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts — weight and color</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Use Deep Green or Leaf Green for standard icon fills.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never mix stroke weights within a single icon set.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Sizing variants</h2><p>Icons scale in fixed steps: 16px for dense UI, 24px as the default, and 40px for feature call-outs.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.info2, caption: '16px dense UI icon size.' },
              { img: IMG.info3, caption: '40px feature call-out icon size.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Accessibility</h2><p>Icons are always paired with a visible text label in UI; never rely on an icon alone to communicate an action or category.</p>' },
          { t: 'image', img: IMG.trustedBanner, caption: 'Icon paired with a clear text label in a trust banner.' },
        ],
      },
      {
        blocks: [
          { t: 'accordion', items: [
            { title: 'Can I create a new icon not in the library?', html: '<p>Request it from the brand team using the 24px grid and 2px rounded stroke spec above, so it matches the existing family.</p>' },
          ] },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Don'ts — form</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.catDigestive, text: 'Keep forms simple and instantly recognizable.' },
              { kind: 'dont', img: IMG.catImmune, text: 'Never add drop shadows, gradients or 3D effects to icons.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts — sharp corners</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.leafGreen, text: 'Use consistent rounded corners across every icon.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never use sharp, square corners; they clash with the rounded brand style.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Basics > Animation
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1811#/-/animation',
    path: '/basics/animation',
    title: 'Animation',
    description: "Gentle, organic motion principles for digital and video content.",
    hero: IMG.lifeWomen,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Motion that feels organic</h2><p>Animation should feel gentle and unhurried, like a plant settling into light rather than a mechanical snap. We use soft easing curves and moderate durations, never sharp, linear or bouncy motion.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Easing and timing</h2><p>Use ease-in-out curves with durations between 250ms and 450ms for UI transitions. Longer, slower fades (600ms+) suit hero imagery and section reveals.</p>' },
          { t: 'image', img: IMG.lifeWomen, caption: 'A slow, gentle fade-in suits hero imagery and section reveals.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Motion in practice</h2><p>These short reference clips show the approved easing and pacing applied to UI and campaign moments.</p>' },
          { t: 'video', poster: IMG.billboardMagnesium, caption: 'UI transition: card reveal with gentle ease-in-out.' },
          { t: 'video', poster: IMG.lifeSleep, caption: 'Hero section fade-in at a slow, calming pace.' },
          { t: 'video', poster: IMG.billboardGummies, caption: 'Campaign key visual with a soft parallax drift.' },
        ],
      },
      {
        blocks: [
          {
            t: 'media',
            img: IMG.catDigestive,
            html: '<h3>Category tile hover</h3><p>A subtle scale-up of 2-3% on hover, eased gently, with no color flashing or abrupt state changes.</p>',
            reverse: false,
          },
          {
            t: 'media',
            img: IMG.catHeart,
            html: '<h3>Product carousel transition</h3><p>Slides crossfade and drift slightly rather than snapping or sliding sharply.</p>',
            reverse: true,
          },
          {
            t: 'media',
            img: IMG.catImmune,
            html: '<h3>Button press feedback</h3><p>A quick, soft scale-down of 2% on press confirms the tap without feeling mechanical.</p>',
            reverse: false,
          },
          {
            t: 'media',
            img: IMG.info1,
            html: '<h3>Icon reveal</h3><p>Line icons draw on gently over 400-600ms when first entering the viewport.</p>',
            reverse: true,
          },
          {
            t: 'media',
            img: IMG.info2,
            html: '<h3>Page transition</h3><p>New pages fade and lift slightly into place, never slide in from off-screen edges.</p>',
            reverse: false,
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Basics > Tone of Voice
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1811#/-/tone-of-voice',
    path: '/basics/tone-of-voice',
    title: 'Tone of Voice',
    description: "How Nature's Bounty writes: warm, optimistic, science-backed, never overclaiming.",
    hero: IMG.lifeSleep,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Warm. Optimistic. Grounded in science.</h2><p>Every word we write should sound like it comes from a knowledgeable, encouraging friend, not a lab report or a late-night infomercial. This page sets out the principles, and the specific do's and don'ts, for writing in the Nature's Bounty voice.</p>" },
        ],
      },
      {
        blocks: [
          {
            t: 'cards',
            items: [
              { title: 'Warm', text: 'We write like a supportive friend, not a clinical expert or a pushy salesperson.' },
              { title: 'Optimistic', text: 'We focus on progress and possibility, never on fear, shame or urgency.' },
              { title: 'Science-backed', text: 'We state what research supports, in plain language, without jargon or overreach.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'image', img: IMG.lifeSleep, caption: 'A calm, supportive tone runs through every touchpoint, from packaging to email.' },
          { t: 'text', html: '<p>These three principles apply equally to a product label, a push notification and a customer service reply.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Health claims</h2><p>Supplements support health; they do not cure, treat or prevent disease. Always use language such as "supports" or "helps maintain" rather than "cures", "treats", "prevents" or "guarantees".</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h3>Claims in practice</h3>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Say "helps support healthy digestion as part of a balanced diet."' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never say "cures digestive problems" or "treats IBS."' },
            ],
          },
          { t: 'callout', kind: 'example', html: '<p>Instead of "Fixes your sleep problems for good," say "Helps support a more restful night as part of a healthy bedtime routine."</p>' },
        ],
      },
      {
        blocks: [
          { t: 'image', img: IMG.packSleep3, caption: 'Packaging copy always frames benefits as support, not a cure.' },
          { t: 'text', html: '<p>This applies to packaging, advertising, social captions and customer-facing emails alike.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Confident, not boastful</h2><p>We state benefits plainly and let the science speak for itself, without superlatives like "the best" or "#1" unless independently verified and legally cleared.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h3>Confidence in practice</h3>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.leafGreen, text: 'Say "formulated with 1000mg of Vitamin C per serving."' },
              { kind: 'dont', color: COLORS.lime, text: 'Never say "the most powerful Vitamin C on the market" without substantiation.' },
            ],
          },
          { t: 'callout', kind: 'example', html: '<p>Instead of "The ultimate immune booster," say "Formulated to help support your immune system, every day."</p>' },
        ],
      },
      {
        blocks: [
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.charcoal, text: 'Never use fear-based urgency, such as "Don\'t let your health fail."' },
            ],
          },
          { t: 'callout', kind: 'example', html: '<p>Instead of "Your energy is crashing and it\'s only going to get worse," say "Feeling a mid-afternoon dip? A B-Complex can help support steady energy."</p>' },
        ],
      },
      {
        blocks: [
          { t: 'do-dont', items: [
            { kind: 'dont', color: COLORS.fern, text: 'Never promise a specific timeline for results, such as "see results in 3 days."' },
          ] },
          { t: 'callout', kind: 'example', html: '<p>Instead of "See visible results in 3 days," say "Taken daily as part of your routine, to help support long-term skin and hair health."</p>' },
        ],
      },
      {
        blocks: [
          { t: 'image', img: IMG.lifeHairBlog, caption: 'Editorial content explains realistic timelines rather than promising instant results.' },
          { t: 'text', html: '<p>Editorial and blog content should read like a knowledgeable friend sharing what the science actually says.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Everyday language, not jargon</h2><p>We translate ingredient science into language anyone can understand, without dumbing it down or using unnecessary technical terms.</p>' },
        ],
      },
      {
        blocks: [
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Say "Magnesium Glycinate, a gentle, easy-to-absorb form of magnesium."' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never bury the benefit under unexplained chemical names alone.' },
            ],
          },
          { t: 'callout', kind: 'example', html: '<p>Instead of "Contains bioavailable chelated magnesium bisglycinate," say "Contains an easy-to-absorb form of magnesium that\'s gentle on the stomach."</p>' },
        ],
      },
      {
        blocks: [
          { t: 'image', img: IMG.packMagnesium, caption: 'Packaging explains the science in plain, friendly language.' },
          { t: 'text', html: '<p>Keep technical accuracy, but lead with the benefit the reader cares about.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h3>A quick self-check</h3><p>Before publishing any copy, confirm it reads warm, stays optimistic without overpromising, and uses "supports" or "helps maintain" rather than "cures" or "treats."</p>' },
        ],
      },
      {
        blocks: [
          { t: 'do-dont', items: [
            { kind: 'dont', color: COLORS.charcoal, text: 'Never submit copy that uses "cure," "treat," "prevent" or "guarantee."' },
          ] },
          { t: 'text', html: '<p>When in doubt, send the copy to the brand and regulatory teams before publishing.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'do-dont', items: [
            { kind: 'dont', color: COLORS.lime, text: 'Never use alarming or shaming language to motivate a purchase.' },
          ] },
          { t: 'callout', kind: 'info', html: '<p>Our tone stays supportive even when addressing a health concern directly.</p>' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Basics > Sonic Identity
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1811#/-/sound',
    path: '/basics/sonic-identity',
    title: 'Sonic Identity',
    description: "Audio tone, sonic logo and music guidance for Nature's Bounty video and voice content.",
    hero: IMG.lifeWholeBody,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>A calm, natural sound</h2><p>Sound reinforces the same warm, optimistic and grounded personality as our visuals and voice. Nothing in our sonic identity should feel loud, synthetic or urgent.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Music direction</h2><p>Favor organic instrumentation, acoustic guitar, light percussion, warm strings, over heavily synthesized or electronic tracks. Tempo should feel relaxed, generally 80-100 BPM for brand films.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>The sonic logo</h2><p>A short, two-note sound signature plays at the close of video content, mirroring the calm rising cadence of the brand claim being spoken aloud.</p>' },
          { t: 'downloads', items: [{ file: FILES.trustedBannerPng, text: 'Reference sheet describing the sonic logo cadence and timing for video editors.' }] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Voice-over</h2><p>Voice-over talent should sound warm and conversational, like a trusted friend explaining something useful, never like a pharmaceutical disclaimer read at speed.</p>' },
          { t: 'callout', kind: 'info', html: '<p>Sound sample: a 3-second sonic logo featuring a warm, rising two-note motif on acoustic instrumentation, closing every brand video at a moderate, comfortable volume.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Where sound applies</h2><p>Brand films, social video, in-store sound and on-hold messaging should all share this calm, organic sound world.</p>' },
          { t: 'downloads', items: [{ file: FILES.trustedBannerPng, text: 'Approved music mood-board and licensing contact sheet.' }] },
        ],
      },
    ],
  },
];
