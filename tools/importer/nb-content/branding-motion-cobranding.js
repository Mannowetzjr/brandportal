/* eslint-disable */
import { IMG, COLORS, FILES } from './assets.js';

export default [
  // ------------------------------------------------------------------
  // Corporate Branding > Wordmarks & Sub-brands
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1812#/-/wordmarks',
    path: '/corporate-branding/wordmarks',
    title: 'Wordmarks & Sub-brands',
    description: "How product-line wordmarks sit alongside the master Nature's Bounty logo.",
    hero: IMG.packHsnGummies,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>One master brand, many product lines</h2><p>Nature's Bounty covers a wide range of wellness needs, and several product lines carry their own wordmark: Hair, Skin &amp; Nails, Sleep3 and Probiotic 10 among them. Every one of these wordmarks is an endorsed sub-brand, never a standalone identity. The master logo always leads.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Endorsement hierarchy</h2><p>A product-line wordmark is set in Sofia Pro, always positioned below or beside the master logo at a smaller size, so the relationship reads instantly: this is a Nature's Bounty product, with its own identity for navigation on shelf and online.</p>" },
          {
            t: 'cards',
            items: [
              { img: IMG.packHsnGummies, title: 'Hair, Skin & Nails', text: 'Set in Sofia Pro Bold, paired with the master logo on every pack and campaign asset.' },
              { img: IMG.packSleep3, title: 'Sleep3', text: 'A quiet, confident wordmark reflecting the calming purpose of the line.' },
              { img: IMG.packProbiotic10, title: 'Probiotic 10', text: 'Numerals are set in the same weight as the letters, never superscript or circled.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Lockup proportions</h2><p>The product-line wordmark sits at no more than two-thirds the cap-height of the master logo, separated by a thin rule or consistent gap, never overlapping.</p>' },
          { t: 'image', img: IMG.packSleepGummies, caption: 'Sleep3 wordmark positioned beneath the master logo on pack.' },
          { t: 'text', html: '<p>The master logo always appears first in reading order, whether that order is top-to-bottom or left-to-right.</p>' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Wordmarks across touchpoints</h2>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.packHsnGummies, caption: 'Hair, Skin & Nails lockup on a gummies bottle.' },
              { img: IMG.packMenopause, caption: 'A benefit-led product-line name set in the same system.' },
              { img: IMG.packIntimacy, caption: 'Sub-brand wordmark kept small relative to the master logo on secondary panels.' },
            ],
          },
        ],
      },
      {
        blocks: [
          {
            t: 'cards',
            items: [
              { title: 'Consistent case', text: 'Product-line wordmarks are set in title case, never all caps, to match the master logo.' },
              { title: 'No new colors', text: 'Sub-brand wordmarks use only Deep Green, Charcoal or Cream, matching the background.' },
            ],
          },
          { t: 'text', html: '<p>See <a href="/basics/colors">Colors</a> for the approved palette shared by every sub-brand.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'image', img: IMG.packProbiotic10, caption: 'Probiotic 10 wordmark and master logo lockup reference.' },
          { t: 'downloads', items: [{ file: FILES.logoGreenSvg, text: 'Master logo file for building approved sub-brand lockups.' }] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Requesting a new sub-brand wordmark</h2><p>New product-line wordmarks are drawn and approved centrally. Submit the product name and intended use to the brand team rather than setting a new wordmark in-house.</p>' },
          { t: 'downloads', items: [{ file: FILES.logoCreamSvg, text: 'Reversed master logo for dark sub-brand packaging panels.' }] },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.lime, text: 'Never give a sub-brand wordmark equal or greater size than the master logo.' },
              { kind: 'dont', img: IMG.packMultiGummies, text: 'Never invent a new sub-brand wordmark without brand team approval.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never set a sub-brand name in a typeface outside Sofia Pro.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Corporate Branding > Fleet Branding
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1812#/-/vehicle-lettering',
    path: '/corporate-branding/fleet-branding',
    title: 'Fleet Branding',
    description: "Logo placement, size and color rules for Nature's Bounty delivery vans and trade-show vehicles.",
    hero: IMG.lifeWholeBody,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>The brand on wheels</h2><p>Delivery vans and trade-show vehicles are a moving extension of the brand. The rules on this page keep the logo legible and the color system consistent whether a vehicle is parked at a retail partner or driving through a city street.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Vehicle types</h2><p>Two vehicle categories carry branding: everyday delivery vans and dedicated trade-show vehicles used at events and sampling activations.</p>' },
          {
            t: 'cards',
            items: [
              { img: IMG.lifeWholeBody, title: 'Delivery vans', text: 'Side and rear panels carry the logo at a fixed proportion of panel width, kept clear of door seams and handles.' },
              { img: IMG.catImmune, title: 'Trade-show vehicles', text: 'Larger surface area allows the logo, a sub-brand wordmark and a short claim line, laid out with generous clear space.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Livery examples</h2><p>Every livery uses the same panel grid, so vehicles from different fleets still read as one brand.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.lifeWholeBody, caption: 'Delivery van side panel with centered logo lockup.' },
              { img: IMG.aboutHero, caption: 'Trade-show vehicle with full Deep Green wrap and Cream logo.' },
              { img: IMG.catDigestive, caption: 'Rear door lettering kept simple and legible at distance.' },
            ],
          },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: "<h2>Logo size per vehicle side</h2><p>The logo is sized relative to each panel, not applied at one fixed size across the whole vehicle. Side panels use a larger lockup than rear doors, where sightlines are shorter.</p>" },
          { t: 'image', img: IMG.lifeWholeBody, caption: 'Logo centered on the side panel at the approved proportion.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Deep Green wrap and Lime stripe</h2><p>The base wrap color is Deep Green across the full body. A single Vitality Lime stripe runs along the lower third of the vehicle, reinforcing the brand's accent color without competing with the logo.</p>" },
          { t: 'image', img: IMG.catHeart, caption: 'Deep Green body wrap with a Vitality Lime accent stripe along the base.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Rules and exceptions</h2>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Keep the Deep Green wrap consistent across the whole fleet.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never use Vitality Lime as the base wrap color.' },
              { kind: 'dont', img: IMG.catImmune, text: 'Never add sponsor or partner logos to the same panel as the primary logo without approval.' },
            ],
          },
          { t: 'accordion', items: [
            { title: 'Can a local retailer add their own logo to a Nature\'s Bounty branded vehicle?', html: '<p>Only on a dedicated co-branding panel. See <a href="/co-branding/introduction">Co-Branding</a> for lockup rules.</p>' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'image', img: IMG.lifeWholeBody, caption: 'Fleet branding template reference.' },
          { t: 'downloads', items: [{ file: FILES.logoGreenSvg, text: 'Logo file sized for vehicle wrap production.' }] },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.charcoal, text: 'Never stretch the logo to fill an entire panel.' },
              { kind: 'dont', img: IMG.lifeSkin, text: 'Never place the logo over door seams, handles or windows.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Corporate Branding > Apparel & Merchandise
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1812#/-/textiles',
    path: '/corporate-branding/apparel',
    title: 'Apparel & Merchandise',
    description: "Uniforms, totes and embroidery rules for Nature's Bounty branded apparel and merchandise.",
    hero: IMG.lifeSkin,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Uniforms and event wear</h2><p>Staff uniforms at events, retail activations and trade shows carry a small, left-chest logo lockup rather than a large back print. Keep branding understated so the focus stays on the person and the conversation, not the garment.</p>" },
          { t: 'downloads', items: [{ file: FILES.logoGreenSvg, text: 'Logo file prepared for embroidery and screen print production.' }] },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Totes and giveaways</h2><p>Tote bags and small giveaways use the primary logo centered on one face of the item, sized to the clear-space rules in <a href="/basics/logo">Logo</a>. Avoid covering the full surface with pattern or repeated logos.</p>' },
          { t: 'image', img: IMG.trustedBanner, caption: 'Tote bag with a single centered logo lockup.' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Embroidery colors</h2><p>Embroidery thread is matched to Deep Green or Cream depending on the garment color, never to Vitality Lime, which does not translate well to thread.</p>' },
          { t: 'colors', items: [COLORS.deepGreen, COLORS.cream] },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Motion Pictures > Motion Branding
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1813#/-/motion-branding',
    path: '/motion-pictures/motion-branding',
    title: 'Motion Branding',
    description: "Logo sting, end card, lower thirds and safe-area rules for Nature's Bounty video content.",
    hero: IMG.lifeWholeBody,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>The brand in motion</h2><p>Every video, from a 6-second social cutdown to a retailer training film, opens and closes the same way. Consistent motion branding builds recognition even when sound is off and attention is split, so these rules apply to the opening sting, the end card and any lower-third graphics.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Logo sting</h2><p>The logo sting is a short animated reveal of the wordmark, used at the start or end of a video. The mark builds in from its leaf mark, settles, then holds on screen before the first cut.</p>' },
          { t: 'video', poster: IMG.logoGreen, caption: 'Logo sting: wordmark builds in on a Deep Green field and holds.' },
          { t: 'text', html: '<p>The sting is never skipped on full-length videos, and never recolored outside the approved Deep Green or Cream treatments.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.lime, text: 'Never render the sting on a Vitality Lime background; reserve Lime for accents, not full-screen fields.' },
              { kind: 'dont', img: IMG.catImmune, text: 'Never cut away from the sting before it finishes settling.' },
            ],
          },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>End card</h2><p>The end card closes every video with the logo, the brand claim and, where relevant, a single call to action link or handle. Keep the layout calm: one message, centered, held long enough to read twice.</p>' },
          { t: 'downloads', items: [{ file: FILES.logoCreamSvg, text: 'End card template logo file, reversed for dark backgrounds.' }] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Durations and frame sizes</h2><p>Use these reference values when briefing an editor or motion designer.</p>' },
          {
            t: 'table',
            head: ['Element', 'Duration', 'Frame size'],
            rows: [
              ['Logo sting', '1.5–2 seconds', 'Full frame'],
              ['End card', '3–5 seconds', 'Full frame'],
              ['Lower third', '4–6 seconds', 'Lower third of frame, safe margin applied'],
            ],
          },
        ],
      },
      {
        blocks: [
          {
            t: 'table',
            head: ['Output', 'Aspect ratio', 'Safe area margin'],
            rows: [
              ['Landscape video', '16:9', '5% from each edge'],
              ['Square social', '1:1', '8% from each edge'],
              ['Vertical story', '9:16', '10% from top and bottom'],
            ],
          },
          { t: 'text', html: '<p>Lower thirds and end cards must stay fully inside the safe area for every output format, since social platforms often crop or overlay their own UI near the edges.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Lower thirds</h2><p>Lower thirds identify a speaker or a product name during an interview or demo. They use the same type system as the rest of the brand, set on a translucent Deep Green bar.</p>' },
          { t: 'image', img: IMG.lifeWholeBody, caption: 'Lower third graphic held inside the safe area.' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.lifeWholeBody, caption: 'Speaker name and title lower third.' },
              { img: IMG.packCoq10, caption: 'Product name lower third during a demo shot.' },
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
              { kind: 'dont', img: IMG.lifeSkin, text: 'Never place a lower third outside the safe area margin.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never stack more than one lower third on screen at once.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Motion Pictures > Explainer Videos
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1813#/-/explanatory-films',
    path: '/motion-pictures/explainer-videos',
    title: 'Explainer Videos',
    description: "Guidance for how-to-take videos, ingredient explainers, captions and accessibility.",
    hero: IMG.lifeDigestive,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Helping people understand their routine</h2><p>Explainer videos answer the practical questions customers have: how to take a supplement, what an ingredient does, and how it fits into a daily routine. They are short, friendly and always grounded in approved, factual language, never promising cures or treatments.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Two formats</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.packMagnesium, title: 'How-to-take videos', text: 'Clear, step-by-step guidance on dosage timing and format, filmed in a bright, home-like setting.' },
              { img: IMG.packCoq10, title: 'Ingredient explainers', text: 'Short, visual breakdowns of what an ingredient is and where it comes from, using simple motion graphics rather than lab imagery.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Captions and accessibility</h2><p>Every explainer video ships with accurate, synced open or closed captions by default. Captions use the brand body typeface, Deep Green text on a translucent light background, sized to remain readable on mobile.</p>' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'accordion', items: [
            { title: 'Are captions required even for silent autoplay placements?', html: '<p>Yes. Autoplay-with-sound-off placements rely entirely on captions to communicate the message.</p>' },
            { title: 'Can captions summarize instead of transcribing word for word?', html: '<p>No. Captions must match the spoken script exactly, including any required disclaimer language.</p>' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>How-to-take example</h2><p>A how-to-take video opens on the product, states the suggested use directly from the label, then shows the simple action: a tablet with water, a gummy with a meal.</p>" },
          { t: 'image', img: IMG.packMagnesium, caption: 'How-to-take video opens on a clear product shot.' },
          { t: 'accordion', items: [
            { title: 'Can a how-to-take video suggest the best time of day?', html: '<p>Only if that timing appears on the approved product label; never invent usage guidance for video.</p>' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'image', img: IMG.packCoq10, caption: 'Ingredient explainer motion graphic, simple and non-clinical.' },
          { t: 'accordion', items: [
            { title: 'Can ingredient explainers reference studies?', html: '<p>Only approved, reviewed claims from the legal and regulatory team may appear on screen or in voiceover.</p>' },
          ] },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Putting it together</h2><p>A complete explainer closes with the standard motion branding end card described in <a href="/motion-pictures/motion-branding">Motion Branding</a>, keeping every video consistent regardless of topic.</p>' },
          { t: 'image', img: IMG.lifeDigestive, caption: 'Explainer video closing frame leading into the brand end card.' },
          { t: 'video', poster: IMG.lifeDigestive, caption: 'Full how-to-take explainer with captions and end card.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Motion Pictures > Animated Typography
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1813#/-/animated-typography',
    path: '/motion-pictures/animated-typography',
    title: 'Animated Typography',
    description: "Kinetic type rules for how Nature's Bounty headlines move on screen.",
    hero: IMG.billboardBComplex,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Words that move with purpose</h2><p>Animated typography brings a headline to life without distracting from it. Motion should always clarify meaning, such as emphasizing a single word, never decorate for its own sake. These rules keep kinetic type calm and legible across every video.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: 'Legibility first', text: 'Type must be readable at every frame, not just at rest. Avoid motion blur heavy enough to obscure letterforms.' },
              { title: 'Restraint', text: 'One animated line at a time. Resist the urge to animate every word on screen simultaneously.' },
              { title: 'Purposeful motion', text: 'Movement should mirror meaning: a word about growth may rise gently, a word about calm should barely move at all.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Weight and emphasis</h2><p>Use weight, not size, to create emphasis within a moving headline. A single word may step up from regular to bold as it settles; the rest of the line holds steady.</p>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Shift weight on one key word to create emphasis.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never animate every word in the line at full scale simultaneously.' },
            ],
          },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Timing and pacing</h2><p>Type animates in under half a second and holds for at least two seconds before the next cut, giving viewers time to read before the message changes.</p>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', img: IMG.lifeWholeBody, text: 'Hold a finished headline on screen long enough to read twice.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never cut away before the type animation finishes settling.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Headline build-in</h2><p>A full headline fades up and gently rises into place as one unit, settling on the brand\'s baseline grid.</p>' },
          { t: 'video', poster: IMG.billboardBComplex, caption: 'Headline build-in: type rises and settles on the baseline grid.' },
          { t: 'text', html: '<p>This treatment works best for campaign openers and the first line of an explainer video.</p>' },
          { t: 'image', img: IMG.billboardBComplex, caption: 'Resting frame of a headline build-in.' },
        ],
      },
      {
        blocks: [
          { t: 'video', poster: IMG.billboardVitaminC, caption: 'Word-by-word reveal used to emphasize a single benefit.' },
          { t: 'image', img: IMG.billboardVitaminC, caption: 'Final frame of a word-by-word reveal.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', img: IMG.catImmune, text: 'Never use a typeface other than the brand typefaces in motion.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never set animated type in a color outside the approved palette.' },
            ],
          },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>More examples</h2><p>These short treatments are approved starting points; new kinetic type ideas should be checked against the principles above before production.</p>' },
          { t: 'accordion', items: [
            { title: 'Number count-up', html: '<p>Used sparingly for a single supporting statistic, such as years in business. Counts up once, then holds.</p>' },
            { title: 'Line-by-line reveal', html: '<p>Used for longer supporting copy under a headline; each line settles before the next begins.</p>' },
            { title: 'Claim lockup', html: '<p>The brand claim animates in last, after the headline, as a quiet closing beat.</p>' },
          ] },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Co-Branding > Introduction
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/2302#/-/introduction',
    path: '/co-branding/introduction',
    title: 'Introduction',
    description: "Principles for pairing the Nature's Bounty logo with retail, wellness-expert and sponsorship partners.",
    hero: IMG.trustedBanner,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Partnering without losing the brand</h2><p>Nature's Bounty regularly appears alongside other logos: a retailer's shelf header, a wellness expert's endorsement, a sports or charity partnership. Co-branding rules make sure these pairings feel intentional and consistent, never accidental or cluttered.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: 'Retail partnerships', text: 'Shelf, signage and co-op advertising shared with a retail partner.', link: { href: '/co-branding/endorsement', label: 'See endorsement rules' } },
              { title: 'Wellness-expert partnerships', text: 'Endorsements and content created with nutritionists, trainers and other wellness professionals.', link: { href: '/co-branding/co-communication', label: 'See co-communication rules' } },
              { title: 'Sports and charity partnerships', text: 'Sponsorship lockups for community events, teams and charitable causes.', link: { href: '/sponsorship/partnerships', label: 'See partnerships' } },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Two kinds of pairing</h2><p>Co-branding splits into two patterns used throughout this section: <strong>endorsement</strong>, where one logo clearly leads, and <strong>co-communication</strong>, where both logos carry equal weight. Which pattern applies depends on who owns the channel.</p>' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'image', img: IMG.trustedBanner, caption: 'Endorsement lockup: the Nature\'s Bounty logo leads, separated by a thin divider line.' },
          { t: 'image', img: IMG.aboutHero, caption: 'Co-communication lockup: both logos carry equal visual weight, separated by a divider line.' },
          { t: 'image', img: IMG.catHeart, caption: 'Partner logo clear space matches the partner\'s own minimum clear-space requirement.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Shared ground rules</h2><p>Across every pairing: a single thin divider line separates the two logos, both marks sit on the same baseline, and each logo keeps its own minimum clear space. Never let one logo\'s clear space overlap the other.</p>' },
          { t: 'image', img: IMG.lifeWholeBody, caption: 'Divider line keeps both logos distinct while reading as one lockup.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Co-Branding > Endorsement (Our Channels)
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/2302#/-/endorsement',
    path: '/co-branding/endorsement',
    title: 'Endorsement (Our Channels)',
    description: "How to feature a partner logo on channels Nature's Bounty owns, such as packaging and our own ads.",
    hero: IMG.trustedBanner,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>When we own the channel</h2><p>On packaging, our website and our own advertising, the Nature's Bounty logo leads. A retail, wellness-expert or sponsorship partner mark may appear as an endorsement: present, credited, but clearly secondary.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'cards',
            items: [
              { img: IMG.packProbiotic10, title: 'Packaging', text: 'A retailer-exclusive variant may carry a small retailer mark on a secondary panel.' },
              { img: IMG.billboardMagnesium, title: 'Our advertising', text: 'A wellness-expert endorsement appears as a credit line beneath the primary layout.' },
              { img: IMG.trustedBanner, title: 'Our website', text: 'Sponsorship marks appear in a footer credit row, never in the primary hero.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.trustedBanner, html: "<h3>Endorsement lockup</h3><p>The Nature's Bounty logo sits at full size on the left, separated by a thin divider line from the smaller partner mark on the right. The partner mark never exceeds two-thirds the height of our logo.</p>", reverse: false },
          { t: 'accordion', items: [
            { title: 'Can the partner mark appear larger if their brand guidelines require it?', html: '<p>No. On channels we own, our sizing ratio applies. Discuss exceptions with the brand team before production.</p>' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Placement and spacing</h2><p>Keep the endorsement lockup in a single consistent location across a campaign, such as a footer or secondary panel, so people know where to expect it.</p>' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.lime, text: 'Never give the partner mark equal or greater size than our logo on our own channels.' },
              { kind: 'dont', img: IMG.catImmune, text: 'Never place a partner mark in the primary hero position.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Co-Branding > Co-Communication (Our Channels)
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/2302#/-/co-communication',
    path: '/co-branding/co-communication',
    title: 'Co-Communication (Our Channels)',
    description: "How Nature's Bounty and a partner logo share equal visual weight on channels we own.",
    hero: IMG.aboutHero,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Equal footing, same channel</h2><p>Some partnerships are genuinely joint: a co-developed product line, a shared wellness campaign, a co-hosted event. On these pieces, even when we own the channel, the Nature's Bounty logo and the partner logo appear at equal visual weight.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'cards',
            items: [
              { img: IMG.lifeWomen, title: 'Co-developed campaigns', text: 'A wellness expert co-authors content; both names carry equal credit.' },
              { img: IMG.catHeart, title: 'Joint retailer programs', text: 'A retailer-exclusive wellness challenge, co-branded across in-store and digital.' },
              { img: IMG.trustedBanner, title: 'Charity partnerships', text: 'A cause-marketing campaign where both organizations are equally visible.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.aboutHero, html: '<h3>Equal-weight lockup</h3><p>Both logos sit at the same height, separated by a thin vertical divider line, each with its own minimum clear space respected.</p>', reverse: false },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Lockups across partners</h2>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.aboutHero, caption: 'Co-communication lockup with a wellness-expert partner.' },
              { img: IMG.catDigestive, caption: 'Co-communication lockup with a retail partner.' },
              { img: IMG.trustedBanner, caption: 'Co-communication lockup with a charity partner.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.catDigestive, html: '<h3>Horizontal lockup</h3><p>Used in wide formats such as banners: logos sit side by side, divider line vertical, centered on the same baseline.</p>', reverse: false },
          { t: 'media', img: IMG.lifeWomen, html: '<h3>Stacked lockup</h3><p>Used in narrow or vertical formats: logos stack with a horizontal divider line, centered.</p>', reverse: true },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Partner-logo clear space</h2><p>Respect whichever clear-space requirement is larger: ours or the partner's. Never compress either mark's clear space to fit a layout.</p>" },
          { t: 'image', img: IMG.catHeart, caption: 'Clear space measured independently for each logo in a co-communication lockup.' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.charcoal, text: 'Never resize one logo to appear larger than the other in a co-communication lockup.' },
              { kind: 'dont', img: IMG.lifeSkin, text: 'Never remove the divider line between the two marks.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Co-Branding > Endorsement (Partner Channels)
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/2302#/-/endorsement-1',
    path: '/co-branding/partner-endorsement',
    title: 'Endorsement (Partner Channels)',
    description: "How the Nature's Bounty logo appears as a secondary endorsement on a partner's own channel.",
    hero: IMG.catHeart,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>When a partner owns the channel</h2><p>On a retailer's circular, a wellness expert's own content, or a charity's event signage, that partner's identity leads. Nature's Bounty appears as a secondary endorsement, credited clearly but kept smaller than the partner's own mark.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'cards',
            items: [
              { img: IMG.catDigestive, title: 'Retailer circulars', text: 'Our logo appears beside the featured product, smaller than the retailer\'s own branding.' },
              { img: IMG.lifeWomen, title: 'Wellness-expert content', text: 'A "Featured product" or "As recommended by" credit, not a full lockup.' },
              { img: IMG.trustedBanner, title: 'Charity event signage', text: 'A sponsor-row placement alongside other supporters, sized consistently with them.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.catHeart, html: "<h3>Secondary endorsement lockup</h3><p>Our logo sits smaller than the partner's, separated by a thin divider line, positioned in a corner or credit row rather than the primary focal point.</p>", reverse: false },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Sizing ratio</h2><p>Our logo should read clearly but never compete with the partner\'s own branding. As a guide, keep our mark no larger than the partner\'s smallest approved lockup size.</p>' },
          { t: 'media', img: IMG.lifeWomen, html: '<h3>Credit-line example</h3><p>A simple text credit paired with a small logo mark, set in the partner\'s own typography where required by their guidelines.</p>', reverse: true },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: "<h2>Clear space</h2><p>Our logo keeps its own minimum clear space defined in <a href=\"/basics/logo\">Logo</a>, even inside a partner's layout. Ask the partner to adjust their grid rather than compressing ours.</p>" },
          { t: 'image', img: IMG.catHeart, caption: 'Clear space preserved even within a partner-owned layout.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Approval</h2><p>Always review the final partner-produced asset before it runs, to confirm our logo, clear space and any required claim language are correct.</p>' },
          { t: 'media', img: IMG.trustedBanner, html: '<h3>Sponsor-row example</h3><p>Our logo placed in a row of equally sized sponsor marks at a community event.</p>', reverse: false },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.lime, text: 'Never let our logo outsize the partner\'s own branding on their channel.' },
              { kind: 'dont', img: IMG.lifeSkin, text: 'Never approve a partner-produced asset without a final brand review.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Co-Branding > Co-Communication (Partner Channels)
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/2302#/-/co-communication-1',
    path: '/co-branding/partner-co-communication',
    title: 'Co-Communication (Partner Channels)',
    description: "Equal-weight co-branding for joint campaigns that run on a partner's own channel.",
    hero: IMG.lifeWomen,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Joint campaigns, partner's channel</h2><p>When a campaign is genuinely co-created, such as a retailer exclusive bundle or a wellness-expert collaboration, and it runs on the partner's own channel, both logos still appear at equal visual weight. Ownership of the channel does not change the lockup rules for a true co-communication.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'cards',
            items: [
              { img: IMG.lifeWomen, title: 'Retailer-exclusive bundles', text: 'A bundle co-designed with a retailer, promoted on their site and in their emails.' },
              { img: IMG.catDigestive, title: 'Expert collaborations', text: 'A content series co-created with a wellness expert, hosted on their channel.' },
              { img: IMG.trustedBanner, title: 'Charity co-campaigns', text: 'A fundraising push co-branded equally on the charity\'s own materials.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.lifeWomen, html: '<h3>Equal-weight lockup on a partner channel</h3><p>Same rule as on our own channels: both logos at the same height, a thin divider line, each with its own clear space, regardless of who hosts the content.</p>', reverse: false },
          { t: 'accordion', items: [
            { title: 'Does the partner\'s typography system apply to any accompanying headline?', html: '<p>Yes, body copy may follow the host channel\'s type system, but both logos still follow the co-communication lockup rules.</p>' },
          ] },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Approval still required</h2><p>Co-communication assets built by a partner still need brand-team sign-off before publishing, to confirm the lockup, colors and any claim language meet our standards.</p>' },
          { t: 'accordion', items: [
            { title: 'What happens if the partner\'s platform cannot support the divider-line lockup?', html: '<p>Request a platform-specific exception from the brand team rather than improvising a different lockup.</p>' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Keeping both brands recognizable</h2><p>A successful co-communication piece should still let each organization\'s customers recognize their own trusted brand, placed respectfully alongside ours.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.charcoal, text: 'Never publish a partner-hosted co-communication asset without brand-team approval.' },
              { kind: 'dont', img: IMG.catImmune, text: 'Never let the host channel\'s own branding reduce our logo below its minimum clear space.' },
            ],
          },
        ],
      },
    ],
  },
];
