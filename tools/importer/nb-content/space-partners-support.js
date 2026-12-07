/* eslint-disable */
import { IMG, COLORS, FILES } from './assets.js';

export default [
  {
    source: 'https://styleguide.audi.com/document/1814#/-/introduction',
    path: '/brand-in-space/introduction',
    title: 'Introduction',
    description: 'How the Nature’s Bounty brand shows up in physical retail, pharmacy, pop-up and trade-show spaces.',
    hero: IMG.aboutHero,
    sections: [
      {
        blocks: [
          {
            t: 'text',
            html: "<h2>Wherever people find us, we feel like Nature's Bounty</h2><p>Our brand isn't only something people read or click on &mdash; it's something they walk past, stand in front of and reach for. Retail shelves, pharmacy counters, pop-up wellness stands and trade-show booths are all part of the brand experience, and they should feel as warm, clear and natural as everything else we make.</p><p>This section covers the physical expression of the brand: the forms our fixtures take, the materials and lighting that set the mood, how we communicate in-store, and real examples of the brand brought to life.</p>",
          },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Where the brand lives</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.catDigestive, title: 'Retail Shelf & Endcaps', text: 'The primary stage for the brand: clear category blocking, shelf talkers and endcap displays that help shoppers find what they need.', link: { href: '/brand-in-space/form', label: 'See fixture forms' } },
              { img: IMG.catHeart, title: 'Pharmacy Displays', text: 'Calm, trustworthy counter and sidecap displays near the pharmacy, built for quick, confident decisions.', link: { href: '/brand-in-space/atmosphere', label: 'See atmosphere guidance' } },
              { img: IMG.lifeWholeBody, title: 'Pop-Up Wellness Stands', text: 'Lightweight, portable stands for wellness events and sampling, designed to assemble in under an hour.', link: { href: '/brand-in-space/communication', label: 'See in-store communication' } },
              { img: IMG.catImmune, title: 'Trade-Show Booths', text: 'Larger modular booths for industry and health trade shows, scalable from a single table to a full pavilion.', link: { href: '/brand-in-space/cases', label: 'See case studies' } },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Materials set the tone</h2><p>Every fixture, regardless of size, is built from the same small material palette: light oak for warmth, matte Deep Green for structure, and real or faux botanical planting for life. Together they signal wellness without ever feeling clinical.</p>' },
          { t: 'image', img: IMG.info1, caption: 'Light oak shelving with a matte Deep Green frame and a planting shelf.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Lighting that feels like morning</h2><p>All Nature’s Bounty spaces use a warm 3000K light temperature. It renders skin tones and packaging naturally, avoids the cold, clinical feel of standard pharmacy lighting, and keeps attention on the product rather than the fixture.</p>' },
          { t: 'image', img: IMG.info2, caption: 'Warm 3000K lighting over a shelf display.' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Shelf talkers and wayfinding</h2><p>Shelf talkers call out a benefit area (such as sleep or digestive support) in a single short phrase, never a treatment claim. Wayfinding signage uses the same icon set as our packaging so shoppers can move from aisle signage to shelf to bottle without any visual gaps.</p>', },
          { t: 'image', img: IMG.info3, caption: 'A category wayfinding sign above a shelf section.' },
          { t: 'text', html: '<p>See <a href="/brand-in-space/communication">In-Store Communication</a> for the full signage system.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Keep exploring</h2>' },
          {
            t: 'cards',
            items: [
              { title: 'Form', text: 'The shapes, modules and materials every fixture is built from.', link: { href: '/brand-in-space/form', label: 'Go to Form' } },
              { title: 'Atmosphere', text: 'Lighting, scent-free planting and acoustic comfort guidance.', link: { href: '/brand-in-space/atmosphere', label: 'Go to Atmosphere' } },
              { title: 'Cases', text: 'Fictional but representative examples of the brand in retail and trade-show spaces.', link: { href: '/brand-in-space/cases', label: 'Go to Cases' } },
            ],
          },
        ],
      },
    ],
  },
  {
    source: 'https://styleguide.audi.com/document/1814#/-/form',
    path: '/brand-in-space/form',
    title: 'Form',
    description: 'The modular fixture shapes and materials used across shelf, pharmacy, pop-up and trade-show spaces.',
    hero: IMG.info1,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>The shape of the brand in physical space</h2><p>Every Nature's Bounty fixture, from a single shelf strip to a full trade-show booth, is built from the same small set of modular forms. Rounded edges, a light oak frame and a matte Deep Green base repeat at every scale, so a pharmacy display and a trade-show booth are instantly recognizable as the same brand.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Core fixture modules</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.catDigestive, title: 'Endcap Display', text: 'A four-shelf unit with a planting shelf on top, sized for aisle endcaps.' },
              { img: IMG.catHeart, title: 'Shelf Strip', text: 'A slim shelf-edge strip for talkers, prices and wayfinding icons.' },
              { img: IMG.lifeWholeBody, title: 'Pop-Up Stand', text: 'A single-carton stand that folds flat for wellness events and sampling.' },
              { img: IMG.catImmune, title: 'Trade-Show Kit', text: 'A modular frame system that scales from a 3m table to a full pavilion.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Materials</h2><p>Three materials appear across every module: light oak for warmth, a matte Deep Green powder coat for structure, and botanical planting for life. Materials are never mixed with competing finishes such as high-gloss plastic or chrome.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.info1, caption: 'Light oak shelf frame.' },
              { img: IMG.info2, caption: 'Matte Deep Green base unit.' },
              { img: IMG.info3, caption: 'Botanical planting shelf.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Fixture accent colors</h2><p>Small accent details &mdash; shelf-edge trim, sign frames, planting liners &mdash; use the same core palette as every other brand touchpoint.</p>' },
          { t: 'colors', items: [COLORS.deepGreen, COLORS.lime, COLORS.sage] },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Assembly</h2><p>Fixtures are designed for quick, tool-light assembly by store or event staff.</p>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Keep the planting shelf watered or use the specified faux planting.' },
              { kind: 'do', color: COLORS.lime, text: 'Align shelf talkers to the printed guide marks on the shelf edge.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Substitute a different wood tone or finish for the light oak frame.' },
              { kind: 'dont', color: COLORS.white, text: 'Leave shelves empty of planting or signage at point of sale.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Signage frames</h2><p>Sign frames clip onto any module and hold a standard letter-size insert, keeping messaging changeable without replacing the fixture.</p>' },
          { t: 'image', img: IMG.billboardMagnesium, caption: 'A signage frame holding a benefit-area header card.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Signage artwork downloads</h2><p>Use these files when producing shelf-edge and sign-frame artwork for approved fixtures.</p>' },
          {
            t: 'downloads',
            items: [
              { file: FILES.logoGreenSvg, text: 'Logo for light backgrounds and light oak frames.' },
              { file: FILES.logoCreamSvg, text: 'Logo for dark, matte Deep Green panels.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Common questions</h2>' },
          {
            t: 'accordion',
            items: [
              { title: 'Can a module be resized for a narrow aisle?', html: '<p>Shelf depth can be reduced, but the frame profile, corner radius and finish must stay the same.</p>' },
              { title: 'What if the venue requires fire-rated materials?', html: '<p>Use the fire-rated oak laminate and faux planting variants; contact your retail partner lead for the specification sheet.</p>' },
              { title: 'Can planting be swapped for a seasonal look?', html: '<p>Yes, as long as the plant form stays low and green so it does not block shelf-edge signage.</p>' },
            ],
          },
        ],
      },
    ],
  },
  {
    source: 'https://styleguide.audi.com/document/1814#/-/atmosphere',
    path: '/brand-in-space/atmosphere',
    title: 'Atmosphere',
    description: 'Lighting, planting and sensory guidance that make Nature’s Bounty spaces feel calm and natural.',
    hero: IMG.lifeSleep,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>An atmosphere that feels like wellness</h2><p>Form gives the brand its shape; atmosphere gives it its feeling. Lighting, materials and quiet sensory details work together so a shopper feels calmer the moment they step up to a Nature’s Bounty display, whether that’s a pharmacy counter or a trade-show booth.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>The elements of atmosphere</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.info2, title: 'Lighting', text: 'Warm 3000K light across every fixture, with no harsh or flickering fixtures permitted.' },
              { img: IMG.info1, title: 'Materials', text: 'Light oak and matte Deep Green, kept free of dust, sticker residue or visible damage.' },
              { img: IMG.info3, title: 'Planting', text: 'Low, green botanical planting on display shelves, maintained or replaced with the approved faux variant.' },
              { img: IMG.lifeWholeBody, title: 'Sound & Comfort', text: 'Ambient, low-volume background sound only where permitted, and enough aisle space to browse comfortably.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Lighting in practice</h2><p>3000K lighting should wash the full fixture evenly, with no cool-white spotlights mixed in.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.info2, caption: 'Even, warm wash across a shelf endcap.' },
              { img: IMG.billboardVitaminC, caption: 'A sign frame lit from above at 3000K.' },
              { img: IMG.catImmune, caption: 'A trade-show booth under warm ambient lighting.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Lighting dos and don’ts</h2>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.cream, text: 'Use 3000K warm white fixtures throughout.' },
              { kind: 'do', color: COLORS.sage, text: 'Light planting gently from above so it reads as fresh, not faded.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Mix cool-white or blue-tinted lighting into a Nature’s Bounty space.' },
              { kind: 'dont', color: COLORS.white, text: 'Point spotlights directly at shoppers’ eye level.' },
            ],
          },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Planting and upkeep</h2><p>Botanical planting is a signature detail, not decoration to be ignored once installed. A wilted or dusty plant undercuts the same trust the brand is built on.</p>' },
          { t: 'image', img: IMG.lifeDigestive, caption: 'A healthy planting shelf above a product display.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Frequently asked</h2>' },
          {
            t: 'accordion',
            items: [
              { title: 'Can a store use its own house lighting instead of 3000K fixtures?', html: '<p>No. Where house lighting can’t be changed, add the approved 3000K fixture lighting on top of the display itself.</p>' },
              { title: 'Is scent or fragrance part of the atmosphere guidance?', html: '<p>No scent is applied to displays; the goal is a clean, neutral, fragrance-free space.</p>' },
              { title: 'What if planting is not allowed by the venue?', html: '<p>Use the approved faux botanical insert, which is sized to match the real planting shelf.</p>' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Putting it together</h2><p>Lighting, planting and quiet materials combine differently in a pharmacy display than in a trade-show booth, but the feeling should always be the same.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.catHeart, caption: 'A pharmacy sidecap display with warm lighting and planting.' },
              { img: IMG.lifeWholeBody, caption: 'A pop-up wellness stand at a community event.' },
            ],
          },
          { t: 'text', html: '<p>Next, see how we communicate in these spaces in <a href="/brand-in-space/communication">In-Store Communication</a>.</p>' },
        ],
      },
    ],
  },
  {
    source: 'https://styleguide.audi.com/document/1814#/-/communication',
    path: '/brand-in-space/communication',
    title: 'In-Store Communication',
    description: 'Shelf talkers, wayfinding signage and messaging rules for Nature’s Bounty retail and event spaces.',
    hero: IMG.info3,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Saying the right thing, in the right place</h2><p>In-store communication covers everything printed or displayed on a fixture: shelf talkers, wayfinding signage, header cards and sampling-table messaging. It should always help a shopper decide faster, never pressure or overstate what a product does.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Shelf talkers</h2><p>A shelf talker calls out one benefit area in a short phrase (for example, “Support your sleep routine”), paired with the category icon. It never claims a product treats or cures a condition.</p>' },
          { t: 'image', img: IMG.lifeSleep, caption: 'A shelf talker on a sleep-support shelf edge.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Wayfinding signage</h2><p>Wayfinding signage uses the same icon and color-coding system as packaging, so a shopper can move from an aisle sign to a shelf to a bottle without re-learning the system each time.</p>' },
          { t: 'image', img: IMG.info3, caption: 'A category wayfinding sign above an aisle.' },
          {
            t: 'accordion',
            items: [
              { title: 'Can wayfinding signage combine two categories on one sign?', html: '<p>Yes, when shelf space is limited, but each category keeps its own icon and color block rather than blending them.</p>' },
              { title: 'Who approves new wayfinding copy?', html: '<p>All new signage copy is reviewed through the retail partner approval process; see <a href="/retail-partners/retail-partners">Retail Partners</a>.</p>' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Messaging rules</h2>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Describe a benefit area in general wellness language.' },
              { kind: 'do', color: COLORS.lime, text: 'Pair claims with the approved supplement disclaimer where required.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'State or imply that a product treats, cures or prevents any disease.' },
              { kind: 'dont', color: COLORS.white, text: 'Use urgency language such as limited stock claims that aren’t true.' },
            ],
          },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Pharmacy counter signage</h2><p>Counter signage near a pharmacy keeps copy especially short and calm, since shoppers here are often making a quick, considered decision.</p>' },
          { t: 'image', img: IMG.catHeart, caption: 'Counter signage next to a pharmacy register.' },
          { t: 'text', html: '<p>See <a href="/brand-in-space/atmosphere">Atmosphere</a> for the lighting that pairs with this signage.</p>' },
          {
            t: 'accordion',
            items: [
              { title: 'Can counter signage include a price?', html: '<p>Yes, prices can appear on counter signage; they follow the retailer’s own pricing format.</p>' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Keep in mind</h2>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.sage, text: 'Keep every claim consistent with the approved packaging copy.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Introduce a new health claim in-store that doesn’t appear on the product label.' },
            ],
          },
        ],
      },
    ],
  },
  {
    source: 'https://styleguide.audi.com/document/1814#/-/cases',
    path: '/brand-in-space/cases',
    title: 'Cases',
    description: 'Illustrative, fictional examples of the Nature’s Bounty brand built out in retail and trade-show spaces.',
    hero: IMG.catImmune,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Case studies: the brand in the wild</h2><p>The examples below are illustrative composites built to show how form, atmosphere and communication guidance come together. They are not records of a specific retailer’s results.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Example: a regional pharmacy chain shelf refresh</h2><p>A regional pharmacy chain refreshed its wellness aisle using the full endcap module, warm 3000K lighting and planting shelves. Shelf talkers called out benefit areas by category instead of individual products.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.catDigestive, caption: 'Refreshed digestive health endcap.' },
              { img: IMG.catHeart, caption: 'Heart health shelf strip with talkers.' },
              { img: IMG.lifeDigestive, caption: 'Planting shelf above the display.' },
            ],
          },
          {
            t: 'accordion',
            items: [
              { title: 'What changed', html: '<p>The aisle moved from mixed-brand signage to a single consistent wayfinding system across every category.</p>' },
              { title: 'What we learned', html: '<p>Shoppers found it easier to locate a benefit area when the icon system matched the packaging they already recognized.</p>' },
            ],
          },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Example: a downtown wellness pop-up</h2><p>A weekend wellness pop-up used the folding pop-up stand and sampling table to introduce the brand to a new neighborhood, pairing a short talk on daily wellness habits with product sampling.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.lifeWholeBody, caption: 'The pop-up stand set up for the weekend event.' },
              { img: IMG.testimonial1, caption: 'A visitor speaking with a brand ambassador.' },
            ],
          },
          {
            t: 'accordion',
            items: [
              { title: 'Setup time', html: '<p>The stand assembled in under an hour with two people and no tools.</p>' },
              { title: 'Follow-up', html: '<p>Visitors were invited to continue learning through the brand’s regular wellness content, with no on-the-spot health claims made.</p>' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Example: a national trade-show booth</h2><p>A larger modular booth used the trade-show kit at full scale, combining shelf-strip product walls with a lounge area for longer conversations with attendees.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.catImmune, caption: 'The full-scale modular booth frame.' },
              { img: IMG.billboardGummies, caption: 'A product wall inside the booth.' },
              { img: IMG.testimonial2, caption: 'A conversation area within the booth.' },
            ],
          },
          {
            t: 'accordion',
            items: [
              { title: 'Scale', html: '<p>The same frame system used for a single shelf strip scaled up to a full booth without changing finishes.</p>' },
              { title: 'Staffing', html: '<p>Staff used the approved messaging guidance from In-Store Communication for every conversation.</p>' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>More on brand in space</h2>' },
          {
            t: 'cards',
            items: [
              { title: 'Form', text: 'The fixture modules behind every case above.', link: { href: '/brand-in-space/form', label: 'Go to Form' } },
              { title: 'Atmosphere', text: 'The lighting and planting guidance used in each example.', link: { href: '/brand-in-space/atmosphere', label: 'Go to Atmosphere' } },
              { title: 'In-Store Communication', text: 'The signage and messaging rules that shaped these spaces.', link: { href: '/brand-in-space/communication', label: 'Go to In-Store Communication' } },
            ],
          },
        ],
      },
    ],
  },
  {
    source: 'https://styleguide.audi.com/document/1815#/-/motorsport',
    path: '/sponsorship/partnerships',
    title: 'Partnerships',
    description: 'How Nature’s Bounty sponsors wellness and fitness events, and the rules for showing our logo there.',
    hero: IMG.lifeWholeBody,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Partnering with wellness and fitness events</h2><p>Nature’s Bounty sponsors community fun runs, fitness festivals, yoga and wellness retreats, and charity health walks. Sponsorship puts the brand alongside moments when people are actively taking care of themselves, which is exactly where we want to be.</p>' },
          {
            t: 'downloads',
            items: [
              { file: FILES.logoGreenSvg, text: 'Primary sponsor logo for light event materials.' },
              { file: FILES.logoCreamSvg, text: 'Sponsor logo for dark backgrounds and banners.' },
            ],
          },
          { t: 'text', html: '<p>Every sponsorship is approved individually; see <a href="/retail-partners/retail-partners">Retail Partners</a> for the general approval process.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Eligible event types</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.lifeWholeBody, title: 'Community Fun Runs', text: 'Local and regional 5K and 10K runs with a wellness or charity focus.' },
              { img: IMG.lifeSkin, title: 'Fitness Festivals', text: 'Multi-activity outdoor festivals combining movement, classes and wellness talks.' },
              { img: IMG.lifeSleep, title: 'Yoga & Wellness Retreats', text: 'Smaller, focused retreats centered on rest, recovery and mindful movement.' },
              { img: IMG.lifeWomen, title: 'Charity Health Walks', text: 'Walks raising funds or awareness for health-related causes.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Logo presence rules</h2>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Keep the logo a consistent, legible size across banners, shirts and signage.' },
              { kind: 'do', color: COLORS.lime, text: 'Give the logo clear space equal to the height of the wordmark on every side.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Place the logo over busy photography or competing sponsor marks.' },
              { kind: 'dont', color: COLORS.white, text: 'Stretch, recolor or add effects to the logo for an event theme.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<p>Looking for grassroots sampling and community events instead of larger sponsorships? See <a href="/sponsorship/community-events">Community Events</a>.</p>' },
        ],
      },
    ],
  },
  {
    source: 'https://styleguide.audi.com/document/1815#/-/customer-racing',
    path: '/sponsorship/community-events',
    title: 'Community Events',
    description: 'Guidelines for community runs, health fairs and sampling events carrying the Nature’s Bounty brand.',
    hero: IMG.testimonial1,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Community events</h2><p>Beyond larger sponsorships, Nature’s Bounty shows up at smaller, local community runs, health fairs and sampling events. These moments are often the first time someone meets the brand in person, so the same calm, trustworthy tone applies at a folding table as it does on a shelf.</p>' },
          {
            t: 'downloads',
            items: [
              { file: FILES.logoGreenSvg, text: 'Event banner and table-cloth logo artwork.' },
              { file: FILES.trustedBannerPng, text: 'Trusted quality banner for sampling tables.' },
            ],
          },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Event types</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.lifeWholeBody, title: 'Community Fun Runs', text: 'Supporting local runs with hydration-station branding and sampling.' },
              { img: IMG.catHeart, title: 'Health Fairs', text: 'Educational tables at community and workplace health fairs.' },
              { img: IMG.lifeSkin, title: 'Sampling Events', text: 'Short, staffed sampling sessions at retail partner locations.' },
              { img: IMG.lifeWomen, title: 'Campus Wellness Days', text: 'Wellness-themed days at colleges and workplaces.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.lifeWholeBody, html: '<h3>Sampling table setup</h3><p>Sampling tables use the pop-up stand from <a href="/brand-in-space/form">Form</a>, a trusted-quality banner, and single-serving samples only. Staff speak to general wellness habits, never to treating or curing a condition.</p>', reverse: false },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Sampling do’s and don’ts</h2>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Offer samples with the product’s label and serving guidance visible.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Make a personal health recommendation in place of label guidance.' },
            ],
          },
        ],
      },
    ],
  },
  {
    source: 'https://styleguide.audi.com/document/1816#/-/dealer-facility',
    path: '/retail-partners/retail-partners',
    title: 'Retail Partners',
    description: 'How retail partners get access to Nature’s Bounty brand assets and get in-store materials approved.',
    hero: IMG.aboutSplit,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Working with our retail partners</h2><p>Retail partners &mdash; pharmacies, grocery and specialty wellness retailers &mdash; are given direct access to Nature’s Bounty brand assets so in-store materials stay consistent with everything else carrying our name.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Getting brand assets</h2><p>Approved retail partners can download logo files, the trusted-quality banner and sample packshots directly for use in approved in-store and local marketing materials.</p>' },
          {
            t: 'downloads',
            items: [
              { file: FILES.logoGreenSvg, text: 'Logo for light in-store materials.' },
              { file: FILES.logoCreamSvg, text: 'Logo for dark in-store materials.' },
              { file: FILES.trustedBannerPng, text: 'Trusted quality banner for shelf and counter use.' },
              { file: FILES.packshotSample, text: 'Sample product packshot for layout reference.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Approval process</h2>' },
          {
            t: 'table',
            head: ['Step', 'What happens'],
            rows: [
              ['1. Request access', 'Retail partner contact requests brand asset access through their account manager.'],
              ['2. Submit layout', 'Partner submits the planned signage, shelf or sampling-table layout for review.'],
              ['3. Brand review', 'Layout is checked against Form, Atmosphere and In-Store Communication guidance.'],
              ['4. Approved for use', 'Approved layouts may be produced and installed; unapproved claims are flagged for revision.'],
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Related guidance</h2>' },
          {
            t: 'cards',
            items: [
              { title: 'Form', text: 'The fixture shapes retail partners can order or build to.', link: { href: '/brand-in-space/form', label: 'Go to Form' } },
              { title: 'In-Store Communication', text: 'Signage and messaging rules that every approved layout follows.', link: { href: '/brand-in-space/communication', label: 'Go to In-Store Communication' } },
              { title: 'Partnerships', text: 'Sponsorship guidance for events hosted with a retail partner.', link: { href: '/sponsorship/partnerships', label: 'Go to Partnerships' } },
            ],
          },
        ],
      },
    ],
  },
  {
    source: 'https://styleguide.audi.com/document/2716#/-/updates',
    path: '/updates/updates',
    title: 'Updates',
    description: 'A running changelog of what’s new across the Nature’s Bounty brand portal.',
    hero: IMG.info2,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>2026</h2>' },
          {
            t: 'accordion',
            items: [
              { title: 'November 2026 – New packaging guidelines', html: '<p>Updated label hierarchy and claims guidance. See <a href="/communication-media/packaging">Packaging</a>.</p>' },
              { title: 'September 2026 – Brand in Space section added', html: '<p>New guidance for retail shelf, pharmacy, pop-up and trade-show spaces. See <a href="/brand-in-space/introduction">Brand in Space: Introduction</a>.</p>' },
              { title: 'July 2026 – Color system refresh', html: '<p>Deep Green and Vitality Lime moved to the front of the palette, with Sage and Linen as supporting tones. See <a href="/basics/colors">Colors</a>.</p>' },
              { title: 'May 2026 – Sponsorship guidance published', html: '<p>New rules for event sponsorships and community events. See <a href="/sponsorship/partnerships">Partnerships</a> and <a href="/sponsorship/community-events">Community Events</a>.</p>' },
              { title: 'February 2026 – Retail partner approval process launched', html: '<p>A single approval flow for retail partner brand asset access. See <a href="/retail-partners/retail-partners">Retail Partners</a>.</p>' },
            ],
          },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>2025</h2>' },
          {
            t: 'accordion',
            items: [
              { title: 'November 2025 – Tone of voice guidance expanded', html: '<p>Added more worked examples for digital and in-store copy. See <a href="/basics/tone-of-voice">Tone of Voice</a>.</p>' },
              { title: 'August 2025 – Typography update', html: '<p>Refined headline and body weights for better readability at small sizes. See <a href="/basics/typography">Typography</a>.</p>' },
              { title: 'April 2025 – Imagery guidelines revised', html: '<p>New direction for lifestyle and product photography. See <a href="/basics/imagery">Imagery</a>.</p>' },
            ],
          },
        ],
      },
    ],
  },
  {
    source: 'https://styleguide.audi.com/document/4196#/-/faq',
    path: '/faq/faq',
    title: 'FAQ',
    description: 'Answers to common questions about using the Nature’s Bounty brand across logo, assets and approvals.',
    hero: IMG.aboutPage,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>General</h2>' },
          {
            t: 'accordion',
            items: [
              { title: 'Who is this portal for?', html: '<p>Anyone creating something that carries the Nature’s Bounty name: internal teams, agencies, retail partners and event partners.</p>' },
              { title: 'Where do I start?', html: '<p>Start with <a href="/basics/logo">Logo</a> and <a href="/basics/colors">Colors</a>, then move to the section most relevant to what you’re building.</p>' },
              { title: 'How often is the portal updated?', html: '<p>New guidance is added as it’s finalized; check <a href="/updates/updates">Updates</a> for the latest changes.</p>' },
            ],
          },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Logo & Assets</h2>' },
          {
            t: 'accordion',
            items: [
              { title: 'Where do I download the logo?', html: '<p>Approved logo files are available on <a href="/basics/logo">Logo</a> and, for retail partners, on <a href="/retail-partners/retail-partners">Retail Partners</a>.</p>' },
              { title: 'Can I recolor the logo?', html: '<p>No. Use only the provided Deep Green or Cream versions; recoloring is never permitted.</p>' },
              { title: 'Can I use brand photography from the website?', html: '<p>Only images provided through this portal or an approved asset library may be used; see <a href="/basics/imagery">Imagery</a>.</p>' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Approvals</h2>' },
          {
            t: 'accordion',
            items: [
              { title: 'Does every piece of marketing need approval?', html: '<p>Anything produced by a retail or event partner goes through the review process on <a href="/retail-partners/retail-partners">Retail Partners</a>; internal teams follow their own creative review.</p>' },
              { title: 'How long does approval take?', html: '<p>Most layout reviews are completed within a few business days once a complete layout is submitted.</p>' },
              { title: 'What if my layout includes a health claim?', html: '<p>Any wording suggesting a product treats, cures or prevents a condition will be flagged and must be revised before approval.</p>' },
            ],
          },
        ],
      },
    ],
  },
];
