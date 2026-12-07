var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key2 of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key2) && key2 !== except)
          __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import.js
  var import_exports = {};
  __export(import_exports, {
    default: () => import_default
  });

  // tools/importer/nb-content/assets.js
  var CDN = "https://naturesbounty.com/cdn/shop";
  var IMG = {
    // logos
    logoGreen: { src: `${CDN}/files/NB-logo-dark-green.svg`, alt: "Nature's Bounty logo in Deep Green" },
    logoCream: { src: `${CDN}/files/NB-logo.svg`, alt: "Nature's Bounty logo in Cream" },
    trustedBanner: { src: `${CDN}/files/trusted-banner.png`, alt: "Nature's Bounty trusted quality banner" },
    // lifestyle / category imagery
    catDigestive: { src: `${CDN}/files/probiotic_tile_8099dafb-cd37-43c1-9de5-5b7876ab4f1d.png`, alt: "Digestive health category tile" },
    catHeart: { src: `${CDN}/files/coq10_category_tile_bca72ec6-8b2c-4777-873a-e795728e7bf1.png`, alt: "Heart health category tile" },
    catImmune: { src: `${CDN}/files/Mask_group-5.png`, alt: "Immune support category image" },
    lifeWholeBody: { src: `${CDN}/files/magnesium.jpg`, alt: "Woman stretching outdoors, whole body support" },
    lifeSkin: { src: `${CDN}/files/offer-skin.png`, alt: "Hair, skin and nails lifestyle image" },
    lifeSleep: { src: `${CDN}/files/offer-sleep.jpg`, alt: "Restful sleep lifestyle image" },
    lifeWomen: { src: `${CDN}/files/hair-growth.png`, alt: "Women's health lifestyle image" },
    lifeHairBlog: { src: `${CDN}/files/blog-thumbnail-hair-growth.jpg`, alt: "Hair growth editorial image" },
    lifeDigestive: { src: `${CDN}/files/Digestive.png`, alt: "Digestive wellness lifestyle image" },
    testimonial1: { src: `${CDN}/files/089377.webp`, alt: "Customer testimonial portrait" },
    testimonial2: { src: `${CDN}/files/NB_UltraProbiotic10_Beauty_30Caps_IFCst-F.png`, alt: "Probiotic 10 bottle beauty shot" },
    aboutHero: { src: `${CDN}/files/about-us_hero-desktop.png`, alt: "Nature's Bounty heritage banner" },
    aboutSplit: { src: `${CDN}/files/about-us_content-split-1.png`, alt: "Nature's Bounty quality and science" },
    aboutPage: { src: `${CDN}/files/Page24.png-2_2e564a5e-e18c-4dae-937b-06f327094b7c.png`, alt: "Nature's Bounty brand story image" },
    info1: { src: `${CDN}/files/info1.png`, alt: "Brand infographic one" },
    info2: { src: `${CDN}/files/info2.png`, alt: "Brand infographic two" },
    info3: { src: `${CDN}/files/info3.png`, alt: "Brand infographic three" },
    // campaign / billboard (square)
    billboardMagnesium: { src: `${CDN}/files/AdvMagGly.png`, alt: "Advanced Magnesium Glycinate campaign visual" },
    billboardHairGrowth: { src: `${CDN}/files/first_day_of_spring_2025-2.png`, alt: "Hair Growth capsules spring campaign visual" },
    billboardBComplex: { src: `${CDN}/files/SupercomplexB.png`, alt: "Super B-Complex campaign visual" },
    billboardVitaminC: { src: `${CDN}/files/Vitamin_C.png`, alt: "Vitamin C campaign visual" },
    billboardGummies: { src: `${CDN}/files/GummiesBillboard.png`, alt: "Advanced Hair, Skin + Nails gummies campaign visual" },
    // product packshots (portrait, white background)
    packCoq10: { src: `${CDN}/products/087139.png`, alt: "Co Q-10 200 mg softgels bottle" },
    packImmune24: { src: `${CDN}/products/030920.png`, alt: "Immune 24 Hour+ bottle" },
    packProbiotic10: { src: `${CDN}/files/Nature_sBountyUltraProbiotic10_IFC_30Caps_US_AWP_A24_04E_44352379_30924_074312008122_2024-02-08T21_37_20-BoxSt-F.png`, alt: "Probiotic 10 bottle and box" },
    packSleep3: { src: `${CDN}/files/NEW_NaturesBounty_Sleep3_IFC_10mg_30Tabs_US_AWP_44360731_A24_00A_074312016233_2024-03-11T21_35_45st-F.png`, alt: "Sleep3 tri-layer melatonin bottle" },
    packHsnGummies: { src: `${CDN}/files/NB_HSN_Adv_80ct_BeautyShot-Ang1.png`, alt: "Advanced Hair, Skin & Nails gummies bottle" },
    packHairGrowth: { src: `${CDN}/files/NB_Hair_Growth_Beauty_30ct_IFCst-F.png`, alt: "Hair Growth bottle" },
    packMagnesium: { src: `${CDN}/products/32502_NB_MAIN.png`, alt: "Magnesium Glycinate bottle" },
    packSleepGummies: { src: `${CDN}/files/G074312011238_44320920_L032151NB01Bst-F.png`, alt: "10 mg Sleep gummies bottle" },
    pack5htp: { src: `${CDN}/products/005315.png`, alt: "5-HTP bottle" },
    packAcidophilus: { src: `${CDN}/products/005721.png`, alt: "Acidophilus bottle" },
    packCharcoal: { src: `${CDN}/products/078569.png`, alt: "Activated Charcoal bottle" },
    packActiveMind: { src: `${CDN}/products/activemindnew.png`, alt: "Active Mind bottle" },
    packMultiGummies: { src: `${CDN}/files/074312304217_C1N1.jpg`, alt: "Adult Multivitamin gummies bottle" },
    packMenopause: { src: `${CDN}/files/0074312016400_C1L2_44389473-min.jpg`, alt: "Advanced Menopause Relief bottle" },
    packIntimacy: { src: `${CDN}/files/NB_Intimacy_Beauty_60ct_IFCst-F.png`, alt: "Intimacy Booster bottle" }
  };
  var COLORS = {
    deepGreen: { name: "Deep Green", hex: "#27463A", rgb: "39 70 58", role: "Primary brand color. Logo, headlines, footer, text on lime." },
    leafGreen: { name: "Leaf Green", hex: "#5A7D54", rgb: "90 125 84", role: "Secondary green. Supporting text, icons, illustration." },
    lime: { name: "Vitality Lime", hex: "#D2E38F", rgb: "210 227 143", role: "Accent. Buttons, highlights, calls to action." },
    sage: { name: "Sage", hex: "#B5D7A8", rgb: "181 215 168", role: "Soft accent. Backgrounds, badges, illustration fills." },
    fern: { name: "Fern", hex: "#67893C", rgb: "103 137 60", role: "Supporting green for charts and illustration." },
    cream: { name: "Bounty Cream", hex: "#F1E5D4", rgb: "241 229 212", role: "Logo on dark backgrounds, warm accents." },
    linen: { name: "Linen", hex: "#F8F2EB", rgb: "248 242 235", role: "Light page and section background." },
    charcoal: { name: "Charcoal", hex: "#333333", rgb: "51 51 51", role: "Body copy on light backgrounds." },
    white: { name: "White", hex: "#FFFFFF", rgb: "255 255 255", role: "Base background, text on Deep Green." }
  };
  var FILES = {
    logoGreenSvg: { href: `${CDN}/files/NB-logo-dark-green.svg`, format: "SVG", title: "Nature's Bounty logo \u2013 Deep Green" },
    logoCreamSvg: { href: `${CDN}/files/NB-logo.svg`, format: "SVG", title: "Nature's Bounty logo \u2013 Cream (for dark backgrounds)" },
    trustedBannerPng: { href: `${CDN}/files/trusted-banner.png`, format: "PNG", title: "Trusted quality banner" },
    billboardPack: { href: `${CDN}/files/AdvMagGly.png`, format: "PNG", title: "Campaign key visual sample" },
    packshotSample: { href: `${CDN}/products/087139.png`, format: "PNG", title: "Packshot sample (Co Q-10)" },
    montserrat: { href: "https://fonts.google.com/specimen/Montserrat", format: "Web", title: "Montserrat (free fallback typeface)" }
  };

  // tools/importer/nb-content/home.js
  var home_default = [
    {
      source: "https://styleguide.audi.com/",
      path: "/index",
      title: "Nature's Bounty Brand Portal",
      heroTitle: "Rooted in Nature. Backed by Science.",
      description: "The Nature's Bounty brand portal: logo, colors, typography, imagery, tone of voice and guidance for every touchpoint.",
      hero: IMG.lifeWholeBody,
      sections: [
        {
          blocks: [
            {
              t: "text",
              html: "<h2>Feel your best, every day</h2><p>For more than 50 years, Nature's Bounty has helped people take an active role in their wellness. Our brand is warm, optimistic and grounded in science, and every expression of it should feel the same way: trustworthy, approachable and full of natural vitality.</p><p>This portal is the single, living source for creating with our brand. It gathers the essentials, from logo and color to tone of voice and retail spaces, with practical examples so you can get started right away. It grows with every new touchpoint.</p>"
            }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Highlights</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.billboardMagnesium, title: "A refreshed color system", text: "Deep Green and Vitality Lime now lead every layout, with Sage and Linen as calm supporting tones.", link: { href: "/basics/colors", label: "More about color" } },
                { img: IMG.lifeSkin, title: "Typography that feels human", text: "A bold, rounded sans serif for headlines and an open, readable weight for body copy across print and digital.", link: { href: "/basics/typography", label: "More about typography" } },
                { img: IMG.packProbiotic10, title: "Packaging and shelf impact", text: "New guidance on label hierarchy, packshots and claims so every bottle reads clearly at shelf and online.", link: { href: "/communication-media/packaging", label: "Go to packaging" } }
              ]
            }
          ]
        }
      ]
    }
  ];

  // tools/importer/nb-content/basics.js
  var basics_default = [
    // ------------------------------------------------------------------
    // Brand Appearance > Brand Essence
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/2307#/-/progressive-premium",
      path: "/brand-appearance/brand-essence",
      title: "Brand Essence",
      description: "What Nature's Bounty stands for, and how that idea shapes every brand decision.",
      hero: IMG.lifeWholeBody,
      sections: [
        {
          blocks: [
            {
              t: "text",
              html: "<h2>Wellness you can trust, every single day</h2><p>Nature's Bounty exists to help people feel their best, naturally. We take the complexity out of wellness with products that are rigorously tested, clearly explained and genuinely enjoyable to use. Our brand essence is the thread that connects a bottle on a shelf, a headline in an ad, and the tone of a customer email.</p><p>Every decision, from the words we choose to the color of a button, should reinforce three ideas: we are warm, we are optimistic and we are backed by science. This section explains why, so that every team can apply it consistently without needing to ask permission for every detail.</p>"
            }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Accessible, not clinical</h2><p>Supplement brands often default to sterile, lab-coat visuals. We do the opposite. Nature's Bounty translates science into everyday language and warm, human imagery, so wellness feels like something anyone can start today, not a regimen reserved for experts.</p>" },
            { t: "image", img: IMG.lifeSkin, caption: "Warmth and approachability guide every Nature's Bounty expression." },
            { t: "text", html: "<p>This does not mean we simplify the facts. It means we choose the clearest way to say them.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Optimistic, not overpromising</h2><p>We talk about progress, consistency and feeling good, never about curing or treating. Our language supports realistic expectations: supplements help maintain health as part of a balanced lifestyle, they are not a quick fix.</p>" },
            { t: "image", img: IMG.lifeSleep, caption: "Optimism in our imagery stays grounded and real, never exaggerated." },
            { t: "text", html: '<p>See <a href="/basics/tone-of-voice">Tone of Voice</a> for the specific words and phrases that keep every claim honest and compliant.</p>' }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Backed by science, shown simply</h2><p>Every formulation decision is grounded in research. We make that visible through clear labeling, transparent sourcing information and a visual system that favors clarity over decoration.</p>" },
            { t: "image", img: IMG.catHeart, caption: "Category imagery keeps the focus on the benefit, supported by real ingredients." },
            { t: "text", html: '<p>Explore how this essence becomes visible identity in <a href="/basics/logo">Logo</a>, <a href="/basics/colors">Colors</a> and <a href="/basics/imagery">Imagery</a>.</p>' }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Basics > Logo
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1811#/-/rings",
      path: "/basics/logo",
      title: "Logo",
      description: "Construction, clear space, sizing and color rules for the Nature's Bounty logo.",
      hero: IMG.logoGreen,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>The signature of our brand</h2><p>The Nature's Bounty logo is our most recognizable asset. It should appear clean, uncluttered and consistent everywhere it is used, from packaging to digital ads to retail signage. The rules on this page are not stylistic preferences, they protect the logo's legibility and trust value.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "type-specimen",
              items: [
                { label: "Wordmark / Deep Green on light", weight: 700, size: "xl", sample: "Nature's Bounty" },
                { label: "Wordmark / Cream on dark", weight: 700, size: "xl", sample: "Nature's Bounty" }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "downloads", items: [
              { file: FILES.logoGreenSvg, text: "Primary logo for use on light backgrounds (Linen, Cream, White)." },
              { file: FILES.logoCreamSvg, text: "Reversed logo for use on dark backgrounds (Deep Green, Charcoal, photography)." }
            ] },
            { t: "text", html: "<p>Only use the official logo files listed above. Never redraw, trace or recreate the wordmark from a screenshot.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            {
              t: "cards",
              items: [
                { img: IMG.logoGreen, title: "Primary lockup", text: "Deep Green wordmark on Linen, Cream or White backgrounds. The default for print, packaging and most digital placements." },
                { img: IMG.logoCream, title: "Reversed lockup", text: "Cream wordmark for Deep Green, Charcoal or photographic backgrounds with sufficient contrast." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Clear space and minimum size</h2><p>Keep a minimum clear space around the logo equal to the height of the capital 'N' in the wordmark. No text, imagery or other graphic elements should enter this zone.</p>" },
            { t: "image", img: IMG.logoGreen, caption: "Clear space is measured from the height of the 'N'." },
            { t: "text", html: "<p>Never scale the logo below the stated minimums: it becomes illegible and undermines brand trust at small sizes such as favicons or app icons, where a simplified mark should be requested instead.</p>" }
          ]
        },
        {
          blocks: [
            {
              t: "table",
              head: ["Use case", "Minimum size"],
              rows: [
                ["Print", "20 mm wide"],
                ["Digital / screen", "24 px wide"],
                ["Favicon or app icon", "Use the simplified mark, request from brand team"]
              ]
            }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Backgrounds and placement</h2><p>The logo should always sit on a flat color or a clean, uncluttered part of a photograph. Avoid busy textures, gradients that cross typographic strokes, or low-contrast backgrounds that compromise legibility.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.lifeWholeBody, caption: "Logo placed in a clean, open area of the frame." },
                { img: IMG.aboutHero, caption: "Logo on a solid Deep Green panel, Cream version." },
                { img: IMG.lifeSkin, caption: "Logo kept clear of busy textures and faces." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "accordion", items: [
              { title: "Can I add a tagline directly under the logo?", html: '<p>Yes, following the lockup rules described in <a href="/basics/brand-claim">Brand Claim</a>. Never attach unapproved taglines or descriptors to the logo itself.</p>' },
              { title: "Can I use the logo in a sentence of text?", html: `<p>No. The logo is a graphic mark, not a typographic substitute for the words "Nature's Bounty" in running text.</p>` }
            ] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Spacing reference</h2><p>When placing the logo near other elements such as navigation, product packshots or partner marks, use the clear-space value above as the minimum gutter in every direction.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.lime, text: "Never recolor the logo outside approved Deep Green / Cream variants." },
                { kind: "dont", color: COLORS.charcoal, text: "Never stretch, condense or distort the proportions." },
                { kind: "dont", img: IMG.lifeSleep, text: "Never rotate the logo or place it at an angle." },
                { kind: "dont", img: IMG.catImmune, text: "Never add shadows, outlines, glows or other effects." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Basics > Brand Claim
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1811#/-/brand-claim",
      path: "/basics/brand-claim",
      title: "Brand Claim",
      description: 'How to use our brand claim, "Feel your best, naturally."',
      hero: IMG.lifeSleep,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Feel your best, naturally.</h2><p>Our brand claim captures what every product and every piece of communication should promise: a realistic, grounded sense of wellbeing, achieved through natural ingredients and consistent habits. It is not a product-specific slogan, it is the idea behind the whole brand.</p>" },
            { t: "downloads", items: [{ file: FILES.logoGreenSvg, text: "Approved lockup file pairing the logo with the brand claim." }] },
            { t: "text", html: "<p>Use this claim consistently across campaigns, packaging and the About page. Do not alter the wording, punctuation or capitalization.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "cards",
              items: [
                { img: IMG.lifeWholeBody, title: "Campaign headline", text: "The claim can anchor a campaign as the primary headline, set in the brand typeface." },
                { img: IMG.aboutHero, title: "Logo lockup", text: "Paired directly beneath the logo at a fixed ratio, never larger than the wordmark." },
                { img: IMG.trustedBanner, title: "Packaging footer", text: "A quiet reinforcement on pack, set small and in a single supporting color." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: '<h2>Lockup proportions</h2><p>When combined with the logo, the claim sits below the wordmark, left-aligned to the leading edge of the "N", at roughly one third the cap-height of the logo.</p>' },
            { t: "image", img: IMG.logoGreen, caption: "Claim set below the logo at approved proportions." }
          ]
        },
        {
          blocks: [
            {
              t: "carousel",
              slides: [
                { img: IMG.billboardMagnesium, caption: "Claim used as a campaign headline over a lifestyle visual." },
                { img: IMG.billboardVitaminC, caption: "Claim paired with a single hero product." },
                { img: IMG.lifeWomen, caption: "Claim used sparingly in a lifestyle-led layout." }
              ]
            }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Translations and adaptations</h2><p>Approved translations preserve the same tone: encouraging, natural and understated. Avoid literal word-for-word translations that lose the warmth of the English original; work with the brand team to approve any localized version.</p>" },
            {
              t: "cards",
              items: [
                { title: "Keep it short", text: "The claim works because it is brief. Do not expand it into a longer sentence." },
                { title: "Keep it calm", text: "No exclamation marks or superlatives added to the claim itself." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Where it appears</h2><p>Primary uses: campaign headlines, the homepage hero, the About page, and the packaging footer. It should not appear more than once within a single layout.</p>" },
            { t: "image", img: IMG.aboutSplit, caption: "Claim reinforcing the brand story on the About page." }
          ]
        },
        {
          blocks: [
            {
              t: "carousel",
              slides: [
                { img: IMG.lifeDigestive, caption: "Claim applied to a digestive-wellness campaign." },
                { img: IMG.packProbiotic10, caption: "Claim kept off-pack on primary labels; reserved for secondary panels." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "downloads", items: [{ file: FILES.logoCreamSvg, text: "Reversed lockup for dark or photographic backgrounds." }] }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.deepGreen, text: 'Never change the wording, e.g. "Feel your best naturally" without the comma.' },
                { kind: "dont", img: IMG.lifeSkin, text: "Never pair the claim with a competing headline in the same layout." },
                { kind: "dont", color: COLORS.charcoal, text: "Never set the claim in a condensed or italic style." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Basics > Colors
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1811#/-/colours",
      path: "/basics/colors",
      title: "Colors",
      description: "The Nature's Bounty color palette: primary, secondary and neutral tones, and how to combine them.",
      hero: IMG.catDigestive,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>A palette rooted in nature</h2><p>Our colors come directly from the plants and ingredients behind our products. Deep Green and Vitality Lime lead every layout; Leaf Green, Sage and Fern provide supporting range; Linen, Cream, Charcoal and White keep layouts calm and readable.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "cards",
              items: [
                { title: "Primary palette", text: "Deep Green and Vitality Lime should cover roughly 60% of any layout: backgrounds, headlines and key actions." },
                { title: "Secondary palette", text: "Leaf Green, Sage and Fern add roughly 30%: supporting graphics, icons and illustration fills." },
                { title: "Neutral palette", text: "Linen, Cream, Charcoal and White make up the remaining 10%: body copy, backgrounds and fine detail." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "downloads", items: [{ file: FILES.trustedBannerPng, text: "Reference swatch sheet showing approved hex and RGB values." }] }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Primary colors</h2><p>Deep Green is our anchor: used for logos, headlines and body text on light backgrounds. Vitality Lime is reserved for accents, buttons and calls to action, never for large background fields where it can overwhelm.</p>" },
            { t: "colors", items: [COLORS.deepGreen, COLORS.lime] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 primary colors</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: "Use Deep Green for headlines and body text on Linen or White." },
                { kind: "dont", color: COLORS.lime, text: "Never use Vitality Lime as a full-page background; it reduces text contrast." }
              ]
            },
            { t: "colors", items: [COLORS.deepGreen, COLORS.lime] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Secondary palette</h2><p>Leaf Green, Sage and Fern extend the palette for charts, icon fills, illustration and badges. They should support the primary palette, not replace it as the dominant color of a layout.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Secondary palette and don'ts</h2><p>Sage works well as a soft section background behind Deep Green text; Fern suits data visualization alongside Leaf Green.</p>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.sage, text: "Use Sage as a gentle section background with Deep Green text." },
                { kind: "dont", color: COLORS.fern, text: "Never combine Fern text on a Leaf Green background: contrast is too low." }
              ]
            },
            { t: "colors", items: [COLORS.leafGreen, COLORS.sage] },
            { t: "colors", items: [COLORS.fern] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Neutrals and accessible pairings</h2><p>Linen and Cream are our default light backgrounds; Charcoal is the default body copy color on light backgrounds; White text is reserved for use on Deep Green. Always confirm text pairings meet WCAG AA contrast before shipping a layout.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Neutral palette and don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.charcoal, text: "Pair Charcoal body copy on Linen or White backgrounds." },
                { kind: "do", color: COLORS.white, text: "Pair White text on Deep Green backgrounds for maximum contrast." },
                { kind: "dont", color: COLORS.cream, text: "Never set Charcoal text on Cream at small sizes; use White or Deep Green on Cream sparingly instead." }
              ]
            },
            { t: "colors", items: [COLORS.linen, COLORS.cream] },
            { t: "colors", items: [COLORS.charcoal, COLORS.white] }
          ]
        },
        {
          blocks: [
            { t: "downloads", items: [{ file: FILES.trustedBannerPng, text: "Downloadable palette reference for design and packaging teams." }] }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Basics > Typography
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1811#/-/typography",
      path: "/basics/typography",
      title: "Typography",
      description: "Sofia Pro and Montserrat usage, weights and spacing for Nature's Bounty.",
      hero: IMG.lifeWomen,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Confident, readable and warm</h2><p>Sofia Pro is our brand typeface: a rounded, humanist sans serif that feels friendly without losing clarity at small sizes. Montserrat is our approved free fallback for environments where Sofia Pro cannot be licensed, such as some third-party platforms.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "type-specimen",
              items: [
                { label: "Headline / ExtraBold 800", weight: 800, size: "xl", sample: "Feel your best." },
                { label: "Subhead / Bold 700", weight: 700, size: "lg", sample: "Backed by science." },
                { label: "UI / Medium 500", weight: 500, size: "md", sample: "Shop the collection" },
                { label: "Body / Regular 400", weight: 400, size: "md", sample: "Taken daily, as part of a balanced diet." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "downloads", items: [{ file: FILES.montserrat, text: "Montserrat, the approved free fallback typeface for web and partner platforms." }] },
            { t: "text", html: "<p>Only request Sofia Pro license files from the brand team; never substitute a visually similar third-party font.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            {
              t: "cards",
              items: [
                { title: "Weights", text: "Four weights are approved: 400 Regular, 500 Medium, 700 Bold and 800 ExtraBold. Avoid light or thin weights, which lose legibility at small sizes." },
                { title: "Headline tracking", text: "Large headlines use tight letter-spacing of \u22120.6px to keep the rounded letterforms feeling confident rather than loose." },
                { title: "Body copy", text: "Body text uses Regular 400 at default tracking, with generous line height for easy reading on pack and on screen." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Scale and hierarchy</h2><p>Use a clear type scale: ExtraBold 800 for primary headlines, Bold 700 for subheads, Medium 500 for buttons and labels, Regular 400 for body copy and captions.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.billboardBComplex, caption: "Headline set in ExtraBold 800 with tight tracking." },
                { img: IMG.info2, caption: "Subhead and body pairing on an infographic layout." },
                { img: IMG.trustedBanner, caption: "Medium 500 used for a UI label and call to action." }
              ]
            },
            { t: "text", html: "<p>Never mix more than two weights within a single block of text.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Fallback and web use</h2><p>On platforms without Sofia Pro support, Montserrat 400/500/700/800 is the only approved substitute. Do not substitute system fonts such as Arial or Helvetica.</p>" },
            { t: "downloads", items: [{ file: FILES.montserrat, text: "Montserrat specimen and licensing details for web projects." }] },
            { t: "text", html: "<p>Keep the same hierarchy and tracking guidance when using the fallback typeface.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.charcoal, text: "Never use a light or thin weight for headlines." },
                { kind: "dont", color: COLORS.leafGreen, text: "Never stretch, condense or apply drop shadows to type." },
                { kind: "dont", color: COLORS.lime, text: "Never set body copy in Vitality Lime on a light background." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Basics > Layout Structure
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1811#/-/layout-structure",
      path: "/basics/layout-structure",
      title: "Layout Structure",
      description: "Grid, margins and button shapes that keep Nature's Bounty layouts consistent.",
      hero: IMG.info1,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>A calm, consistent grid</h2><p>Every Nature's Bounty layout, from a landing page to a product detail module, is built on a simple 12-column grid with generous margins. This keeps pages easy to scan, whether they are dense with product information or a single lifestyle image.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "cards",
              items: [
                { title: "Desktop grid", text: "12 columns, 24px gutters, margins scale with viewport width up to a maximum content width." },
                { title: "Tablet grid", text: "8 columns, 20px gutters, margins reduce proportionally." },
                { title: "Mobile grid", text: "4 columns, 16px gutters, single-column stacking for most modules." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: '<h2>Spacing and buttons</h2><p>Section padding steps in multiples of 8px. Buttons use a fully rounded "pill" shape with generous horizontal padding, reinforcing the friendly, approachable tone of the brand.</p>' },
            {
              t: "carousel",
              slides: [
                { img: IMG.trustedBanner, caption: "Pill-shaped primary button with Vitality Lime fill." },
                { img: IMG.billboardGummies, caption: "Layout using the 12-column grid with generous margins." }
              ]
            }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.trustedBanner, text: "Use fully rounded pill buttons for primary and secondary actions." },
                { kind: "dont", color: COLORS.charcoal, text: "Never use sharp-cornered or partially rounded buttons." },
                { kind: "dont", color: COLORS.deepGreen, text: "Never crowd margins; always respect the minimum gutter." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Basics > Imagery
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1811#/-/imagery",
      path: "/basics/imagery",
      title: "Imagery",
      description: "Photography style for lifestyle, product and botanical imagery across the brand.",
      hero: IMG.lifeWholeBody,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Real light, real people</h2><p>Nature's Bounty photography favors warm, natural light and genuine, unposed moments over studio perfection. Our imagery should feel like it could be a photo from someone's own morning routine, not an advertising set.</p>" }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.lifeWholeBody, html: "<h3>Lifestyle photography</h3><p>Shot in warm, natural light, ideally outdoors or near a window. Subjects are real people engaged in an everyday wellness moment: stretching, preparing a meal, starting the day.</p>", reverse: false }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.lifeSkin, html: "<h3>Diversity and authenticity</h3><p>Cast a genuine range of ages, skin tones and body types. Avoid overly retouched skin or exaggerated expressions; authenticity builds the trust our brand depends on.</p>", reverse: true }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.packCoq10, html: "<h3>Product packshots</h3><p>Packshots are always on a clean white background, shot straight-on with soft, even shadow. Labels must be fully legible with no glare across the claims.</p>", reverse: false },
            { t: "image", img: IMG.packMagnesium, caption: "Straight-on packshot on pure white, soft contact shadow." }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Category and campaign imagery</h2><p>Category tiles pair a packshot or key ingredient with a simple, uncluttered background in a brand color.</p>" },
            {
              t: "cards",
              items: [
                { img: IMG.catDigestive, title: "Digestive health", text: "Ingredient-forward tile with a calm Sage background." },
                { img: IMG.catHeart, title: "Heart health", text: "Packshot paired with a simple supporting graphic." },
                { img: IMG.catImmune, title: "Immune support", text: "Warm lifestyle photography with a product in context." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.billboardMagnesium, html: "<h3>Campaign key visuals</h3><p>Campaign imagery combines a hero product with a single, clear benefit statement and generous negative space for headline type.</p>", reverse: false },
            {
              t: "cards",
              items: [
                { img: IMG.billboardVitaminC, title: "Single-product focus", text: "One product per key visual keeps the benefit message clear." },
                { img: IMG.billboardGummies, title: "Negative space", text: "Leave room for a headline set in Sofia Pro ExtraBold." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.lifeSleep, html: '<h3>Botanical detail</h3><p>Close-up botanical imagery, such as leaves, roots or whole ingredients, reinforces the "naturally" part of our claim and works well as texture behind text on dark sections.</p>', reverse: true },
            {
              t: "cards",
              items: [
                { img: IMG.lifeDigestive, title: "Ingredient close-ups", text: "Macro shots of real botanicals, lit warmly." },
                { img: IMG.aboutSplit, title: "Texture backgrounds", text: "Soft-focus botanical imagery behind Cream headline text." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>What to avoid</h2><p>Avoid harsh studio lighting, stock-photo clich\xE9s (exaggerated smiles, isolated hand gestures), and any medical imagery such as stethoscopes or clinical settings that could overstate a product's role.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            {
              t: "cards",
              items: [
                { title: "Keep it warm", text: "Natural light beats studio flash in every placement." },
                { title: "Keep it real", text: "Cast real people; avoid generic stock photography." },
                { title: "Keep it clear", text: "One product, one benefit, one clean background per image." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: '<p>For icon and illustration treatments that pair with photography, see <a href="/basics/illustration">Illustration</a> and <a href="/basics/icons">Icons</a>.</p>' }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Basics > Illustration
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1811#/-/illustration",
      path: "/basics/illustration",
      title: "Illustration",
      description: "Simple botanical line illustration for diagrams, packaging and editorial content.",
      hero: IMG.lifeDigestive,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Simple botanical line art</h2><p>Illustration is used sparingly to explain ingredients, benefits or routines where photography is too literal. Our style is simple, single-weight line art in Leaf Green, inspired by botanical field sketches.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Construction</h2><p>Lines are a consistent 2px weight with rounded caps. Forms are simplified to their essential shape: a leaf, a root, a capsule. No shading, gradients or color fills beyond the single Leaf Green line.</p>" },
            {
              t: "cards",
              items: [
                { title: "Single weight", text: "All strokes are the same 2px weight, no variation for emphasis." },
                { title: "One color", text: "Leaf Green only; never multicolor or gradient line art." }
              ]
            }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 color</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.leafGreen, text: "Use Leaf Green for all illustration line work." },
                { kind: "dont", color: COLORS.lime, text: "Never render illustration in Vitality Lime; it loses contrast on light backgrounds." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 line weight</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.lifeDigestive, text: "Keep a consistent 2px stroke across every illustrated element." },
                { kind: "dont", img: IMG.catImmune, text: "Never vary stroke weight for faux depth or emphasis." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 complexity</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.leafGreen, text: "Simplify forms to their most recognizable silhouette." },
                { kind: "dont", color: COLORS.charcoal, text: "Never add fine detail that disappears at small sizes." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 fills</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.sage, text: "Use a flat Sage shape only as an optional background behind the line art." },
                { kind: "dont", color: COLORS.fern, text: "Never fill the illustrated shapes themselves with solid color." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 scale</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.info3, text: "Scale illustrations uniformly, preserving stroke weight." },
                { kind: "dont", img: IMG.info2, text: "Never stretch an illustration disproportionately to fill a space." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: '<h2>Where illustration appears</h2><p>Use it for ingredient diagrams, routine explainers (e.g. "morning, midday, evening"), and packaging call-outs where a photograph would be too literal.</p>' },
            {
              t: "cards",
              items: [
                { img: IMG.info1, title: "Ingredient diagrams", text: "A simple line drawing of the key botanical behind a formulation." },
                { img: IMG.info2, title: "Routine explainers", text: "A short sequence of icons showing when to take a supplement." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 pairing with photography</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.lifeWholeBody, text: "Pair illustration with photography on separate, clearly divided zones." },
                { kind: "dont", img: IMG.lifeSkin, text: "Never overlay illustration directly on top of a photograph." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "image", img: IMG.info3, caption: "A finished botanical line illustration used in packaging support material." }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Basics > Icons
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1811#/-/icons",
      path: "/basics/icons",
      title: "Icons",
      description: "Rounded line-icon style for UI, packaging and in-store use.",
      hero: IMG.catHeart,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Rounded, friendly, consistent</h2><p>Our icon set uses a single 2px rounded line style across UI, packaging and in-store signage. Rounded corners and line caps echo the friendly, approachable tone used throughout the brand.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Grid and construction</h2><p>Icons are built on a 24px grid with consistent corner radii and 2px stroke weight, so they feel like one family even when drawn by different designers.</p>" },
            {
              t: "cards",
              items: [
                { title: "24px grid", text: "Every icon is designed and exported on the same base grid." },
                { title: "2px rounded stroke", text: "Consistent stroke weight and rounded caps across the set." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Category icon set</h2><p>Category icons (digestive, heart, immune, sleep, beauty) use the same stroke weight with a single recognizable symbol per category.</p>" },
            { t: "image", img: IMG.catDigestive, caption: "Digestive health category icon applied to a navigation tile." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>In context</h2><p>See the icon set applied across navigation, filters and packaging call-outs.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.catHeart, caption: "Heart health icon in a category navigation bar." },
                { img: IMG.catImmune, caption: "Immune support icon paired with a product tile." },
                { img: IMG.info1, caption: "Icon set used in a routine explainer graphic." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 weight and color</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: "Use Deep Green or Leaf Green for standard icon fills." },
                { kind: "dont", color: COLORS.charcoal, text: "Never mix stroke weights within a single icon set." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Sizing variants</h2><p>Icons scale in fixed steps: 16px for dense UI, 24px as the default, and 40px for feature call-outs.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.info2, caption: "16px dense UI icon size." },
                { img: IMG.info3, caption: "40px feature call-out icon size." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Accessibility</h2><p>Icons are always paired with a visible text label in UI; never rely on an icon alone to communicate an action or category.</p>" },
            { t: "image", img: IMG.trustedBanner, caption: "Icon paired with a clear text label in a trust banner." }
          ]
        },
        {
          blocks: [
            { t: "accordion", items: [
              { title: "Can I create a new icon not in the library?", html: "<p>Request it from the brand team using the 24px grid and 2px rounded stroke spec above, so it matches the existing family.</p>" }
            ] }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 form</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.catDigestive, text: "Keep forms simple and instantly recognizable." },
                { kind: "dont", img: IMG.catImmune, text: "Never add drop shadows, gradients or 3D effects to icons." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 sharp corners</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.leafGreen, text: "Use consistent rounded corners across every icon." },
                { kind: "dont", color: COLORS.charcoal, text: "Never use sharp, square corners; they clash with the rounded brand style." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Basics > Animation
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1811#/-/animation",
      path: "/basics/animation",
      title: "Animation",
      description: "Gentle, organic motion principles for digital and video content.",
      hero: IMG.lifeWomen,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Motion that feels organic</h2><p>Animation should feel gentle and unhurried, like a plant settling into light rather than a mechanical snap. We use soft easing curves and moderate durations, never sharp, linear or bouncy motion.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Easing and timing</h2><p>Use ease-in-out curves with durations between 250ms and 450ms for UI transitions. Longer, slower fades (600ms+) suit hero imagery and section reveals.</p>" },
            { t: "image", img: IMG.lifeWomen, caption: "A slow, gentle fade-in suits hero imagery and section reveals." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Motion in practice</h2><p>These short reference clips show the approved easing and pacing applied to UI and campaign moments.</p>" },
            { t: "video", poster: IMG.billboardMagnesium, caption: "UI transition: card reveal with gentle ease-in-out." },
            { t: "video", poster: IMG.lifeSleep, caption: "Hero section fade-in at a slow, calming pace." },
            { t: "video", poster: IMG.billboardGummies, caption: "Campaign key visual with a soft parallax drift." }
          ]
        },
        {
          blocks: [
            {
              t: "media",
              img: IMG.catDigestive,
              html: "<h3>Category tile hover</h3><p>A subtle scale-up of 2-3% on hover, eased gently, with no color flashing or abrupt state changes.</p>",
              reverse: false
            },
            {
              t: "media",
              img: IMG.catHeart,
              html: "<h3>Product carousel transition</h3><p>Slides crossfade and drift slightly rather than snapping or sliding sharply.</p>",
              reverse: true
            },
            {
              t: "media",
              img: IMG.catImmune,
              html: "<h3>Button press feedback</h3><p>A quick, soft scale-down of 2% on press confirms the tap without feeling mechanical.</p>",
              reverse: false
            },
            {
              t: "media",
              img: IMG.info1,
              html: "<h3>Icon reveal</h3><p>Line icons draw on gently over 400-600ms when first entering the viewport.</p>",
              reverse: true
            },
            {
              t: "media",
              img: IMG.info2,
              html: "<h3>Page transition</h3><p>New pages fade and lift slightly into place, never slide in from off-screen edges.</p>",
              reverse: false
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Basics > Tone of Voice
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1811#/-/tone-of-voice",
      path: "/basics/tone-of-voice",
      title: "Tone of Voice",
      description: "How Nature's Bounty writes: warm, optimistic, science-backed, never overclaiming.",
      hero: IMG.lifeSleep,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Warm. Optimistic. Grounded in science.</h2><p>Every word we write should sound like it comes from a knowledgeable, encouraging friend, not a lab report or a late-night infomercial. This page sets out the principles, and the specific do's and don'ts, for writing in the Nature's Bounty voice.</p>" }
          ]
        },
        {
          blocks: [
            {
              t: "cards",
              items: [
                { title: "Warm", text: "We write like a supportive friend, not a clinical expert or a pushy salesperson." },
                { title: "Optimistic", text: "We focus on progress and possibility, never on fear, shame or urgency." },
                { title: "Science-backed", text: "We state what research supports, in plain language, without jargon or overreach." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "image", img: IMG.lifeSleep, caption: "A calm, supportive tone runs through every touchpoint, from packaging to email." },
            { t: "text", html: "<p>These three principles apply equally to a product label, a push notification and a customer service reply.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: '<h2>Health claims</h2><p>Supplements support health; they do not cure, treat or prevent disease. Always use language such as "supports" or "helps maintain" rather than "cures", "treats", "prevents" or "guarantees".</p>' }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h3>Claims in practice</h3>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: 'Say "helps support healthy digestion as part of a balanced diet."' },
                { kind: "dont", color: COLORS.charcoal, text: 'Never say "cures digestive problems" or "treats IBS."' }
              ]
            },
            { t: "callout", kind: "example", html: '<p>Instead of "Fixes your sleep problems for good," say "Helps support a more restful night as part of a healthy bedtime routine."</p>' }
          ]
        },
        {
          blocks: [
            { t: "image", img: IMG.packSleep3, caption: "Packaging copy always frames benefits as support, not a cure." },
            { t: "text", html: "<p>This applies to packaging, advertising, social captions and customer-facing emails alike.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: '<h2>Confident, not boastful</h2><p>We state benefits plainly and let the science speak for itself, without superlatives like "the best" or "#1" unless independently verified and legally cleared.</p>' }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h3>Confidence in practice</h3>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.leafGreen, text: 'Say "formulated with 1000mg of Vitamin C per serving."' },
                { kind: "dont", color: COLORS.lime, text: 'Never say "the most powerful Vitamin C on the market" without substantiation.' }
              ]
            },
            { t: "callout", kind: "example", html: '<p>Instead of "The ultimate immune booster," say "Formulated to help support your immune system, every day."</p>' }
          ]
        },
        {
          blocks: [
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.charcoal, text: `Never use fear-based urgency, such as "Don't let your health fail."` }
              ]
            },
            { t: "callout", kind: "example", html: `<p>Instead of "Your energy is crashing and it's only going to get worse," say "Feeling a mid-afternoon dip? A B-Complex can help support steady energy."</p>` }
          ]
        },
        {
          blocks: [
            { t: "do-dont", items: [
              { kind: "dont", color: COLORS.fern, text: 'Never promise a specific timeline for results, such as "see results in 3 days."' }
            ] },
            { t: "callout", kind: "example", html: '<p>Instead of "See visible results in 3 days," say "Taken daily as part of your routine, to help support long-term skin and hair health."</p>' }
          ]
        },
        {
          blocks: [
            { t: "image", img: IMG.lifeHairBlog, caption: "Editorial content explains realistic timelines rather than promising instant results." },
            { t: "text", html: "<p>Editorial and blog content should read like a knowledgeable friend sharing what the science actually says.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Everyday language, not jargon</h2><p>We translate ingredient science into language anyone can understand, without dumbing it down or using unnecessary technical terms.</p>" }
          ]
        },
        {
          blocks: [
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: 'Say "Magnesium Glycinate, a gentle, easy-to-absorb form of magnesium."' },
                { kind: "dont", color: COLORS.charcoal, text: "Never bury the benefit under unexplained chemical names alone." }
              ]
            },
            { t: "callout", kind: "example", html: `<p>Instead of "Contains bioavailable chelated magnesium bisglycinate," say "Contains an easy-to-absorb form of magnesium that's gentle on the stomach."</p>` }
          ]
        },
        {
          blocks: [
            { t: "image", img: IMG.packMagnesium, caption: "Packaging explains the science in plain, friendly language." },
            { t: "text", html: "<p>Keep technical accuracy, but lead with the benefit the reader cares about.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: '<h3>A quick self-check</h3><p>Before publishing any copy, confirm it reads warm, stays optimistic without overpromising, and uses "supports" or "helps maintain" rather than "cures" or "treats."</p>' }
          ]
        },
        {
          blocks: [
            { t: "do-dont", items: [
              { kind: "dont", color: COLORS.charcoal, text: 'Never submit copy that uses "cure," "treat," "prevent" or "guarantee."' }
            ] },
            { t: "text", html: "<p>When in doubt, send the copy to the brand and regulatory teams before publishing.</p>" }
          ]
        },
        {
          blocks: [
            { t: "do-dont", items: [
              { kind: "dont", color: COLORS.lime, text: "Never use alarming or shaming language to motivate a purchase." }
            ] },
            { t: "callout", kind: "info", html: "<p>Our tone stays supportive even when addressing a health concern directly.</p>" }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Basics > Sonic Identity
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1811#/-/sound",
      path: "/basics/sonic-identity",
      title: "Sonic Identity",
      description: "Audio tone, sonic logo and music guidance for Nature's Bounty video and voice content.",
      hero: IMG.lifeWholeBody,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>A calm, natural sound</h2><p>Sound reinforces the same warm, optimistic and grounded personality as our visuals and voice. Nothing in our sonic identity should feel loud, synthetic or urgent.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Music direction</h2><p>Favor organic instrumentation, acoustic guitar, light percussion, warm strings, over heavily synthesized or electronic tracks. Tempo should feel relaxed, generally 80-100 BPM for brand films.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>The sonic logo</h2><p>A short, two-note sound signature plays at the close of video content, mirroring the calm rising cadence of the brand claim being spoken aloud.</p>" },
            { t: "downloads", items: [{ file: FILES.trustedBannerPng, text: "Reference sheet describing the sonic logo cadence and timing for video editors." }] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Voice-over</h2><p>Voice-over talent should sound warm and conversational, like a trusted friend explaining something useful, never like a pharmaceutical disclaimer read at speed.</p>" },
            { t: "callout", kind: "info", html: "<p>Sound sample: a 3-second sonic logo featuring a warm, rising two-note motif on acoustic instrumentation, closing every brand video at a moderate, comfortable volume.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Where sound applies</h2><p>Brand films, social video, in-store sound and on-hold messaging should all share this calm, organic sound world.</p>" },
            { t: "downloads", items: [{ file: FILES.trustedBannerPng, text: "Approved music mood-board and licensing contact sheet." }] }
          ]
        }
      ]
    }
  ];

  // tools/importer/nb-content/communication-media-1.js
  var communication_media_1_default = [
    // ------------------------------------------------------------------
    // Communication Media > Introduction
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/introduction",
      path: "/communication-media/introduction",
      title: "Introduction",
      description: "How Nature's Bounty shows up consistently across advertising, print, digital, retail and audio.",
      hero: IMG.billboardHairGrowth,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>One brand, every touchpoint</h2><p>A customer might meet Nature's Bounty on a store shelf, in a magazine, through a banner ad, in an email, or on a podcast. Communication Media is where our brand essence becomes real, finished work. These pages translate the Basics, logo, color, typography and tone of voice into practical rules for every format your team produces.</p>" },
            { t: "image", img: IMG.billboardVitaminC, caption: "A campaign visual built from the same system across every channel." },
            { t: "text", html: "<p>The goal is not uniformity for its own sake. It is recognizability: wherever someone encounters us, the layout, color, voice and claims should feel unmistakably like Nature's Bounty.</p>" },
            { t: "image", img: IMG.lifeSkin, caption: "Warm, real imagery keeps every format approachable." },
            { t: "text", html: "<p>Use this section as the first stop before briefing an agency, a retailer partner or an internal team on any new piece of communication.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Plan before you design</h2><p>Every piece of communication starts with the same questions: who are we speaking to, what is the one claim we are making, and which format fits the channel. Answering these first keeps the creative process fast and avoids rework late in approval.</p>" },
            { t: "image", img: IMG.packMagnesium, caption: "Start from the product and the single benefit you want to communicate." },
            { t: "accordion", items: [
              { title: "Who approves a new ad or asset before it runs?", html: "<p>The brand team reviews layout, claims and disclaimer placement for every new execution before it goes live or to print.</p>" },
              { title: "Can I reuse an old campaign layout for a new product?", html: "<p>Yes, as long as the current logo, color and typography rules on this portal are applied. Older layouts built on retired guidelines should be rebuilt, not copied.</p>" }
            ] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Across every channel</h2><p>The same visual language flexes to fit very different formats and spaces, from a highway billboard to a 320\xD750 mobile banner.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.billboardMagnesium, caption: "Outdoor and print advertising." },
                { img: IMG.billboardBComplex, caption: "Digital display and social banners." },
                { img: IMG.billboardGummies, caption: "Retailer and co-op advertising." },
                { img: IMG.info1, caption: "Email newsletters and sound ads." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "downloads", items: [
              { file: FILES.logoGreenSvg, text: "Primary logo for briefing agencies and retail partners." },
              { file: FILES.logoCreamSvg, text: "Reversed logo for dark layouts and video or sound-ad companion art." },
              { file: FILES.montserrat, text: "Fallback typeface when Sofia Pro is unavailable to a production partner." }
            ] }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Find your format</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.billboardMagnesium, title: "Advertisements", text: "Print and out-of-home layout, logo placement and disclaimer rules.", link: { href: "/communication-media/advertisements", label: "Go to Advertisements" } },
                { img: IMG.aboutHero, title: "Print & Literature", text: "Brochures, leaflets and data sheets for retail and events.", link: { href: "/communication-media/print-literature", label: "Go to Print & Literature" } },
                { img: IMG.billboardVitaminC, title: "Online Banners", text: "IAB display sizes, animation limits and motion rules.", link: { href: "/communication-media/online-banners", label: "Go to Online Banners" } },
                { img: IMG.trustedBanner, title: "Retailer Advertising", text: "Co-op layouts with retailer logo and price/legal zones.", link: { href: "/communication-media/retailer-advertising", label: "Go to Retailer Advertising" } }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Getting started: do's and don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.logoGreen, text: "Start every brief by picking the one benefit claim the piece will make." },
                { kind: "dont", color: COLORS.lime, text: "Never skip the FDA disclaimer on any piece that references a product's benefit." },
                { kind: "do", img: IMG.billboardMagnesium, text: "Keep the current color and typography rules close at hand while briefing outside partners." },
                { kind: "dont", color: COLORS.sage, text: "Never approve a layout that has not been checked against the rules in this portal." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Before you brief an agency</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.lifeSleep, text: "Share the relevant Communication Media page alongside the creative brief, not just the logo files." },
                { kind: "dont", color: COLORS.deepGreen, text: "Never let a partner invent a new layout pattern instead of following the ones documented here." },
                { kind: "do", img: IMG.catHeart, text: "Route any new format not covered on this portal to the brand team before production." },
                { kind: "dont", color: COLORS.fern, text: "Never finalize imagery or copy without a compliance pass for health claims." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > Advertisements
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/advertisements",
      path: "/communication-media/advertisements",
      title: "Advertisements",
      description: "Layout, typography and disclaimer rules for print and out-of-home Nature's Bounty advertisements.",
      hero: IMG.billboardMagnesium,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>A layout that reads at a glance</h2><p>Print and out-of-home advertisements are often seen for only a few seconds, so the hierarchy must be instant: a lifestyle image, the product packshot, one headline and a clear call to action. The logo always sits bottom-right, in Deep Green or Cream depending on the background.</p><p>Headlines are set in Sofia Pro ExtraBold, Deep Green, large enough to read from across a store aisle or a highway lane. The call to action is a Vitality Lime pill button, never a plain text link.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Ad formats</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.billboardMagnesium, title: "Billboard / highway", text: "One image, one headline, logo bottom-right. No body copy, the message must land in under two seconds." },
                { img: IMG.billboardVitaminC, title: "Magazine full page", text: "Lifestyle image plus packshot, headline, short supporting line and disclaimer in the lower margin." },
                { img: IMG.billboardGummies, title: "Transit / out-of-home poster", text: "Simplified version of the magazine layout, larger type, fewer words, built for distance viewing." },
                { img: IMG.billboardBComplex, title: "In-store poster", text: "Packshot-forward layout paired with the Vitality Lime CTA pill pointing to the shelf." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Motion and animated units</h2><p>Some placements, such as digital out-of-home screens, accept short animated versions of a print layout. Keep motion simple: a fade or gentle rise of the headline and CTA, never a flashing or strobing effect.</p>" },
            { t: "video", poster: IMG.billboardHairGrowth, caption: "Animated out-of-home unit (motion placeholder)." },
            { t: "accordion", items: [
              { title: "How long can an animated ad loop run?", html: "<p>Keep the full loop under 10 seconds, with the disclaimer visible for at least 4 of those seconds.</p>" },
              { title: "Can the headline change between frames?", html: "<p>No. Animate supporting elements only; the core headline and claim stay fixed and legible throughout the loop.</p>" }
            ] }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Anatomy of a print ad</h2><p>Every approved layout follows the same structure, whether the format is portrait, landscape or square.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.billboardVitaminC, caption: "Lifestyle image fills the upper two-thirds of the frame." },
                { img: IMG.billboardBComplex, caption: "Packshot and headline anchor the lower third." },
                { img: IMG.billboardGummies, caption: "Logo bottom-right, CTA pill directly above the disclaimer line." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Spacing and sizing rules</h2><p>These minimums keep every ad legible and compliant, regardless of final print or placement size.</p>" },
            {
              t: "table",
              head: ["Element", "Rule"],
              rows: [
                ["Logo clear space", 'Equal to the height of the capital "N" on every side'],
                ["Logo position", "Bottom-right corner, never centered or top-aligned"],
                ["Headline", "Sofia Pro ExtraBold, Deep Green, minimum 36 pt at final print size"],
                ["CTA pill", "Vitality Lime fill, Deep Green text, minimum 28 px tall on digital"],
                ["Disclaimer", "Minimum 6 pt / 9 px, full width of the layout, never cropped or obscured"]
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.billboardMagnesium, text: "Always include the full FDA disclaimer wherever a benefit claim appears." },
                { kind: "dont", color: COLORS.lime, text: "Never shrink or crop the disclaimer to fit a tight layout." },
                { kind: "do", img: IMG.logoGreen, text: "Keep the logo bottom-right at the documented minimum clear space." },
                { kind: "dont", color: COLORS.deepGreen, text: 'Never use words like "cure" or "treat"; use "supports" or "helps maintain" instead.' }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > Print & Literature
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/literature",
      path: "/communication-media/print-literature",
      title: "Print & Literature",
      description: "Guidance for brochures, leaflets and data sheets used in retail, events and sales support.",
      hero: IMG.aboutHero,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Printed materials that teach, not just sell</h2><p>Brochures, leaflets and data sheets give us room that an ad does not: space to explain ingredients, usage and the science behind a product. They still follow the same visual system, but body copy carries more of the message than imagery.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Literature types</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.aboutHero, title: "Brochure", text: "Multi-page overview of a product line, used in retail displays and sales kits." },
                { img: IMG.info2, title: "Leaflet", text: "Single-sheet, folded format for shelf-edge takeaways and event handouts." },
                { img: IMG.catDigestive, title: "Shelf talker", text: "Small-format card clipped to a shelf, one benefit and one packshot only." },
                { img: IMG.info3, title: "Data sheet", text: "Ingredient and usage detail for pharmacists, trainers and retail staff." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Page layout reference</h2><p>Across every format, the cover leads with a lifestyle image and headline; interior pages pair short paragraphs with ingredient or packshot imagery; the back page always closes with the disclaimer and logo.</p>" },
            { t: "image", img: IMG.lifeWholeBody, caption: "Cover: lifestyle image, headline, logo bottom-right." },
            { t: "image", img: IMG.info1, caption: "Interior spread: short paragraphs paired with supporting imagery." },
            { t: "image", img: IMG.packCoq10, caption: "Ingredient page: packshot with clear, factual benefit language." },
            { t: "image", img: IMG.trustedBanner, caption: "Back page: disclaimer, logo and sourcing information." }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.info2, text: "Use short paragraphs and bullet lists so retail staff can scan quickly." },
                { kind: "dont", color: COLORS.sage, text: "Never bury the disclaimer in dense body copy where it can be missed." },
                { kind: "do", img: IMG.packCoq10, text: "Pair every ingredient claim with plain-language explanation." },
                { kind: "dont", color: COLORS.fern, text: "Never print literature without a brand team compliance review first." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > Online Banners
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/online-banners",
      path: "/communication-media/online-banners",
      title: "Online Banners",
      description: "IAB display banner sizes, motion limits and layout rules for digital advertising.",
      hero: IMG.billboardVitaminC,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Small space, same brand</h2><p>Display banners compress the full advertising layout into a handful of standard IAB sizes. The hierarchy stays the same: image, headline, CTA pill, logo and disclaimer, scaled to fit without losing legibility.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Where banners run</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.billboardVitaminC, title: "Programmatic display", text: "Standard IAB sizes served across ad exchanges and partner sites." },
                { img: IMG.billboardBComplex, title: "Retail media networks", text: "Banners placed on retailer sites and apps, often paired with a product link." },
                { img: IMG.lifeSkin, title: "Social display", text: "Square and vertical crops of the same creative for feed and story placements." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Animated banners</h2><p>Most placements accept lightweight HTML5 animation. Keep the motion calm: a single fade or slide transition between no more than three frames, ending on a static frame that includes the full disclaimer.</p>" },
            { t: "video", poster: IMG.billboardGummies, caption: "Animated banner sequence (motion placeholder)." },
            { t: "accordion", items: [
              { title: "How many animation loops are allowed?", html: "<p>A maximum of three loops, then the banner must hold on the static final frame.</p>" },
              { title: "Can file weight limits affect the design?", html: "<p>Yes. Keep imagery compressed and avoid unnecessary frames so the file stays under the ad network's weight limit.</p>" }
            ] }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Static banner anatomy</h2><p>On the smallest sizes, drop the lifestyle image and lead with packshot, headline and CTA only.</p>" },
            { t: "image", img: IMG.packMagnesium, caption: "Packshot-led layout for narrow and small banner sizes." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Sizes and animation limits</h2><p>Use these standard IAB sizes. Anything smaller than 320\xD750 should drop to logo, short claim and CTA only.</p>" },
            {
              t: "table",
              head: ["Size", "Use", "Max animation loops"],
              rows: [
                ["300\xD7250", "Medium rectangle, in-content placements", "3 loops"],
                ["728\xD790", "Leaderboard, top of page", "3 loops"],
                ["160\xD7600", "Wide skyscraper, sidebar", "3 loops"],
                ["320\xD750", "Mobile banner", "1 loop, static preferred"],
                ["970\xD7250", "Billboard, high-impact homepage takeover", "3 loops"]
              ]
            },
            { t: "accordion", items: [
              { title: "Can the CTA pill animate separately from the headline?", html: "<p>Yes, a subtle pulse on the CTA pill is allowed on the final static frame, but the headline itself must stay still.</p>" }
            ] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.billboardVitaminC, text: "End every animated banner on a static frame with the full disclaimer visible." },
                { kind: "dont", color: COLORS.lime, text: "Never use flashing, strobing or rapid color shifts to grab attention." },
                { kind: "do", img: IMG.packMagnesium, text: "Simplify to packshot and CTA only on sizes below 320\xD750." },
                { kind: "dont", color: COLORS.deepGreen, text: "Never exceed three animation loops or let a banner auto-replay indefinitely." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > Retailer Advertising
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/dealer-advertisement",
      path: "/communication-media/retailer-advertising",
      title: "Retailer Advertising",
      description: "How retail partners co-brand Nature's Bounty in circulars, endcap signage and digital co-op ads.",
      hero: IMG.trustedBanner,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Sharing the layout with a retail partner</h2><p>Retailer advertising always carries two brands: ours and the store's. These layouts reserve a dedicated zone for the retailer's logo and pricing, while keeping Nature's Bounty's packshot, headline and disclaimer intact and untouched by local edits.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Co-op formats</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.trustedBanner, title: "Weekly circular ad", text: "Packshot and headline supplied by us; price and retailer logo supplied by the store." },
                { img: IMG.catImmune, title: "Endcap signage", text: "Large-format in-store sign built from our approved packshot and claim library." },
                { img: IMG.lifeSkin, title: "Retailer digital co-op banner", text: "Standard IAB sizes rebuilt with a reserved retailer logo zone, see Online Banners." },
                { img: IMG.packProbiotic10, title: "Shelf tag", text: "Small-format price tag pairing our packshot with the retailer's pricing system." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Layout anatomy</h2><p>Our content occupies the upper two-thirds; the retailer logo and price/legal zone sit in a clearly separated lower band, never overlapping our disclaimer.</p>" },
            { t: "image", img: IMG.catDigestive, caption: "Our packshot and headline stay fixed; the lower band is reserved for the retailer." }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Do's and don'ts for retailer zones</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.trustedBanner, text: "Keep the retailer logo and pricing fully inside the designated lower band." },
                { kind: "dont", color: COLORS.sage, text: "Never let a retailer resize, recolor or reposition Nature's Bounty's logo or packshot." },
                { kind: "do", img: IMG.catImmune, text: "Keep our disclaimer at full size even when a price callout is added nearby." },
                { kind: "dont", color: COLORS.lime, text: "Never allow retailer legal copy to overlap or crowd our disclaimer text." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "accordion", items: [
              { title: "Who approves a new co-op layout before it runs with a retailer?", html: "<p>The brand team reviews every co-op layout, including how the retailer logo zone is sized and placed, before it is sent to the retail partner.</p>" },
              { title: "Can a retailer add their own callout badge?", html: "<p>Only within the reserved lower band. Badges may never be placed over our imagery, headline or disclaimer.</p>" }
            ] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Spacing and sizing rules</h2><p>These minimums keep our content legible once a retailer applies their own logo and pricing.</p>" },
            {
              t: "table",
              head: ["Element", "Rule"],
              rows: [
                ["Retailer logo zone", "Minimum 20% of the layout height, bottom band only"],
                ["Price callout", "Minimum 14 pt, positioned within the retailer zone only"],
                ["Legal/fine print (retailer)", "Minimum 6 pt, separated from our disclaimer by a visible rule line"],
                ["Our disclaimer", "Full size and full width as defined in Advertisements, never reduced to fit"]
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Another layout example</h2><p>The same structure applies whether the format is a full-page circular ad or a narrow endcap sign.</p>" },
            { t: "image", img: IMG.catHeart, caption: "Endcap signage with a reserved retailer pricing strip." }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Final checks before approval</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.catHeart, text: "Confirm the retailer proof matches our most recent approved packshot and claim language." },
                { kind: "dont", color: COLORS.deepGreen, text: "Never approve a proof where the retailer has added an unapproved health claim near our product." },
                { kind: "do", img: IMG.packProbiotic10, text: "Send the retailer a fresh packshot file for every new product launch or label update." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > Newsletter
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/newsletter",
      path: "/communication-media/newsletter",
      title: "Newsletter",
      description: "Layout, modules and compliance rules for Nature's Bounty email newsletters.",
      hero: IMG.info1,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Built for the inbox</h2><p>Email newsletters are designed at a fixed 600 px width so they render reliably across inboxes and devices. A clear preheader line, one strong hero image and a single primary CTA matter more here than anywhere else: most readers decide to keep scrolling within seconds.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Newsletter types</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.aboutSplit, title: "Welcome series", text: "Introduces the brand essence and a first product recommendation to new subscribers." },
                { img: IMG.billboardMagnesium, title: "Promotional", text: "Single offer, single CTA, built around one hero product." },
                { img: IMG.info2, title: "Educational", text: "Explains an ingredient or wellness topic, links back to supporting articles." },
                { img: IMG.packSleepGummies, title: "Replenishment reminder", text: "Prompts a repeat purchase for a product the subscriber already uses." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Modules</h2><p>Every newsletter is assembled from the same set of reusable modules, in the same order: header, hero banner, product grid, and footer.</p>" },
            { t: "image", img: IMG.logoGreen, caption: "Header module: logo, preheader text link, simple top navigation." },
            { t: "image", img: IMG.billboardMagnesium, caption: "Hero banner module: one image, one headline, one CTA pill." },
            { t: "image", img: IMG.packMultiGummies, caption: "Product grid module: up to four packshots with short benefit lines." },
            { t: "image", img: IMG.trustedBanner, caption: "Footer module: disclaimer, unsubscribe link and social icons." }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Subject line and preheader</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.info1, text: "Keep subject lines under 50 characters and focused on one benefit or offer." },
                { kind: "dont", color: COLORS.fern, text: 'Never use disease-related words like "cure" or "treat" in a subject line.' },
                { kind: "do", img: IMG.info2, text: "Use the preheader to add a second, complementary detail, not a repeat of the subject line." },
                { kind: "dont", color: COLORS.sage, text: "Never leave the preheader blank; inboxes will fill it with stray body text." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "accordion", items: [
              { title: "Does every newsletter need alt text on images?", html: "<p>Yes. Every image module needs descriptive alt text so the email remains accessible when images are blocked.</p>" },
              { title: "What has to be in the footer for legal reasons?", html: "<p>The full FDA disclaimer, a working unsubscribe link and our mailing address are required on every send.</p>" }
            ] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Full layout example</h2><p>A promotional newsletter using the standard module order.</p>" },
            { t: "image", img: IMG.billboardGummies, caption: "Hero banner leading into a product grid and disclaimer footer." }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>CTA button rules</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.billboardBComplex, text: "Use one primary CTA pill per newsletter, in Vitality Lime with Deep Green text." },
                { kind: "dont", color: COLORS.lime, text: "Never stack more than one competing call to action above the fold." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > Audio Ads
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/radio-commercials",
      path: "/communication-media/audio-ads",
      title: "Audio Ads",
      description: "Voice, pacing and disclaimer rules for Nature's Bounty radio, podcast and streaming audio spots.",
      hero: IMG.lifeWholeBody,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>The brand you can hear</h2><p>Radio, podcast and streaming sound ads carry the brand without a single visual. Voice, pacing and the sonic logo do the work that color and typography do elsewhere, and the FDA disclaimer must still be read aloud in full, not just shown on screen.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Companion visual assets</h2><p>Many podcast and streaming platforms display companion art alongside a sound ad. Use these approved files rather than a screenshot of a print ad.</p>" },
            { t: "downloads", items: [
              { file: FILES.logoGreenSvg, text: "Companion logo for light-background streaming-platform artwork." },
              { file: FILES.trustedBannerPng, text: "Companion banner image for podcast and streaming placements." }
            ] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Voice direction</h2><p>The voice is warm, conversational and confident, never clinical or urgent. Read at a natural pace, roughly 150 words per minute, with a brief pause before the disclaimer so it registers as a distinct, deliberate statement rather than fine print rushed through.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Structure of a spot</h2><p>A standard 30-second spot opens with the benefit, moves into a short supporting detail, and closes with the brand name, call to action and disclaimer.</p>" },
            { t: "callout", kind: "info", html: "<p>Every spot opens and closes on the two-second Nature's Bounty sonic logo: a simple, warm three-note phrase that mirrors the wordmark's tone. Treat it as a fixed asset, like the logo file, not something to be re-composed per campaign.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Do's and don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.lifeWholeBody, text: "Read the full FDA disclaimer aloud, clearly and at normal speaking pace, on every spot." },
                { kind: "dont", color: COLORS.deepGreen, text: "Never speed up or fade out the disclaimer to save time." },
                { kind: "do", img: IMG.logoGreen, text: "Open and close every spot with the approved sonic logo." },
                { kind: "dont", color: COLORS.lime, text: "Never use an urgent or high-pressure tone; keep the voice warm and conversational." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Companion placement example</h2><p>When a platform supports visual companion art, pair it simply with the sound ad.</p>" },
            { t: "image", img: IMG.trustedBanner, caption: "Companion banner shown alongside a streaming sound placement." }
          ]
        }
      ]
    }
  ];

  // tools/importer/nb-content/communication-media-2.js
  var communication_media_2_default = [
    // ------------------------------------------------------------------
    // Communication Media > Facebook
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/facebook",
      path: "/communication-media/facebook",
      title: "Facebook",
      description: "Profile, cover and post guidance for the Nature's Bounty Facebook page.",
      hero: IMG.logoCream,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Nature's Bounty on Facebook</h2><p>Facebook is where we talk with our community day to day: product questions, wellness tips and customer care. The page should always feel approachable, warm and clearly branded, even inside Facebook's fixed layout.</p>" },
            { t: "image", img: IMG.logoCream, caption: "Profile picture: the Cream wordmark centered on a solid Deep Green circle, following the reversed-lockup rules in Logo." },
            { t: "text", html: "<p>Keep the profile picture identical across every platform so the brand is instantly recognizable wherever people find us.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Cover photo</h2><p>Upload covers at 820\xD7312px for desktop; Facebook automatically crops the center for mobile, so keep the logo and headline inside the safe zone in the middle third of the frame.</p>" },
            { t: "image", img: IMG.lifeWholeBody, caption: "Cover photo uses a single lifestyle image with the logo kept clear of Facebook's mobile crop zone." },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: "Keep the logo and any text inside the central safe zone of the cover." },
                { kind: "dont", color: COLORS.lime, text: "Never place the logo near the edges, where it gets cropped on mobile." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h3>Feed posts \u2014 1080\xD71080</h3><p>Square posts are the default for feed content: one product, one benefit, one clear headline.</p>" },
            { t: "image", img: IMG.billboardMagnesium, caption: "Square feed post at 1080\xD71080px, one product paired with a single benefit headline." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h3>Feed posts \u2014 1080\xD71350</h3><p>Taller portrait posts earn more space in the feed and suit feature launches or longer ingredient stories.</p>" },
            { t: "image", img: IMG.billboardVitaminC, caption: "Portrait 1080\xD71350px post for feature launches, with the logo lockup placed bottom-left." }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Caption tone and hashtag</h2><p>Write captions like a knowledgeable, encouraging friend: short sentences, plain language and a clear call to action. Close every caption with <strong>#NaturesBounty</strong>.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.billboardGummies, caption: '"New day, same routine. Advanced Hair, Skin + Nails, now in your feed. #NaturesBounty"' },
                { img: IMG.lifeSkin, caption: `"Small habits add up. Here's what a balanced morning routine can look like. #NaturesBounty"` },
                { img: IMG.catDigestive, caption: '"Gut health, simplified. Swipe to see how our Probiotic 10 fits into a daily routine. #NaturesBounty"' },
                { img: IMG.testimonial1, caption: '"Real customer, real routine. Thank you for being part of our community. #NaturesBounty"' }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Community management</h2><p>Reply to comments and messages within one business day, in the same warm tone as our captions. Thank people for feedback, answer general questions directly, and never diagnose a condition or recommend a dosage in a public comment; invite that conversation to move to customer care instead.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "carousel",
              slides: [
                { img: IMG.lifeWomen, caption: "Engagement post inviting followers to share their own wellness routines." },
                { img: IMG.info1, caption: "Educational carousel post explaining a key ingredient in plain language." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: '<h2>Disclosure and claims</h2><p>Never alter an approved product claim to fit a caption. See <a href="/communication-media/responsible-marketing">Responsible Marketing</a> for the required disclaimer language whenever a specific health benefit is discussed.</p>' },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.charcoal, text: "Never run a paid partnership post without the Facebook branded-content tag and #ad." },
                { kind: "dont", color: COLORS.fern, text: "Never answer a medical question or recommend a dosage change in the comments." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > Instagram
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/instagram",
      path: "/communication-media/instagram",
      title: "Instagram",
      description: "Profile, feed, Stories and Reels guidance for the Nature's Bounty Instagram account.",
      hero: IMG.lifeSkin,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Nature's Bounty on Instagram</h2><p>Instagram is our most visual channel: warm lifestyle photography, close-up ingredient shots and short-form video that show wellness as something anyone can start today.</p>" },
            { t: "image", img: IMG.logoCream, caption: "Profile picture: the Cream wordmark centered on a solid Deep Green circle, identical to our other channels." },
            { t: "text", html: "<p>Keep the grid feeling calm and consistent: alternate lifestyle, product and educational imagery rather than posting the same type of shot back to back.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Feed posts \u2014 1080\xD71080</h2><p>Square is the default feed format. Keep a single clear subject and plenty of negative space for an optional headline overlay.</p>" },
            { t: "image", img: IMG.catHeart, caption: "Square 1080\xD71080px feed post pairing a packshot with a simple supporting graphic." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Feed posts \u2014 1080\xD71350</h2><p>Portrait posts take up more vertical space in the grid and suit launches, carousels and ingredient explainers.</p>" },
            { t: "image", img: IMG.billboardHairGrowth, caption: "Portrait 1080\xD71350px post used for a seasonal launch carousel." }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Stories and Reels \u2014 1080\xD71920</h2><p>Vertical Stories and Reels use the full 1080\xD71920px frame. Keep key text inside the safe zone, clear of the top and bottom interface overlays.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.lifeSleep, caption: "Story reminding followers to take their evening routine, logo sticker bottom-center." },
                { img: IMG.lifeDigestive, caption: "Reel cover introducing a 3-step morning ritual." },
                { img: IMG.packProbiotic10, caption: "Story highlighting a single product benefit with a swipe-up link sticker." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Caption tone and hashtag</h2><p>Captions are short, warm and conversational, with one clear idea per post. Close every caption with <strong>#NaturesBounty</strong> and keep additional hashtags limited to three or four relevant terms.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.testimonial2, caption: '"Gut health, gently. Meet the Probiotic 10 that fits right into your morning. #NaturesBounty"' },
                { img: IMG.billboardBComplex, caption: '"Afternoon dip? A B-Complex can help support steady energy. #NaturesBounty"' },
                { img: IMG.lifeHairBlog, caption: `"Progress, not perfection. Here's what a hair-health routine can really look like. #NaturesBounty"` }
              ]
            }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Community management</h2><p>Reply to comments and DMs within one business day, in the same warm tone as our captions. Celebrate customer stories, answer general questions directly, and move any medical or dosage question to customer care rather than answering it publicly.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Disclosure and claims</h2><p>Influencer and creator partnerships must disclose the relationship clearly, using Instagram's Paid Partnership label and <strong>#ad</strong> in the caption itself, not buried in a hashtag block.</p>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.charcoal, text: "Never publish a sponsored post without the Paid Partnership label and #ad." },
                { kind: "dont", color: COLORS.lime, text: "Never let a creator alter an approved product claim in their own words." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > LinkedIn
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/linkedin",
      path: "/communication-media/linkedin",
      title: "LinkedIn",
      description: "Profile, post and tone guidance for the Nature's Bounty LinkedIn page.",
      hero: IMG.aboutHero,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Nature's Bounty on LinkedIn</h2><p>LinkedIn is our professional voice: company news, science and sourcing stories, and recruiting. The tone stays warm but shifts slightly more informative, speaking to partners, retailers and future teammates.</p>" },
            { t: "image", img: IMG.logoCream, caption: "Profile picture: the Cream wordmark centered on a solid Deep Green circle, identical to our other channels." },
            { t: "text", html: "<p>The LinkedIn banner should pair the logo with a short, factual statement, such as the brand claim, rather than a promotional offer.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Cover banner</h2><p>Upload the banner at 1584\xD7396px. Keep the logo and claim inside the center two-thirds of the frame so they survive LinkedIn's automatic crop on mobile.</p>" },
            { t: "image", img: IMG.aboutHero, caption: "LinkedIn banner pairing the logo lockup with the brand claim on a clean Deep Green field." },
            { t: "text", html: "<p>Avoid dense photography in the banner; a flat color field keeps the logo and claim legible at the small sizes LinkedIn renders them at.</p>" }
          ]
        },
        {
          blocks: [
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: "Keep the banner simple: logo, claim, flat Deep Green or Linen background." },
                { kind: "dont", color: COLORS.lime, text: "Never crowd the banner with product photography or small print." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h3>Company updates \u2014 1080\xD71080</h3><p>Square posts cover product news, sourcing stories and science explainers.</p>" },
            { t: "image", img: IMG.aboutSplit, caption: "Square 1080\xD71080px update introducing a quality or sourcing milestone." }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Caption tone and hashtag</h2><p>Captions are clear and informative, slightly more formal than Instagram or Facebook, and still close with <strong>#NaturesBounty</strong>.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.info2, caption: `"Behind every bottle is a rigorous testing process. Here's how we verify quality at every step. #NaturesBounty"` },
                { img: IMG.lifeWomen, caption: `"We're hiring across our quality and R&D teams. Learn what it's like to work on wellness. #NaturesBounty"` }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h3>Thought leadership \u2014 1080\xD71350</h3><p>Portrait posts give room for a longer quote or data point from our science team.</p>" },
            { t: "image", img: IMG.info3, caption: "Portrait post sharing a sourcing or testing fact from our quality team." }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h3>Executive and employee posts</h3><p>When team members post on behalf of the brand, they should follow the same tone and claims guidance as any other channel.</p>" },
            { t: "image", img: IMG.catImmune, caption: "Employee spotlight post introducing a member of the quality team." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Disclosure and community management</h2><p>Reply to comments within one business day. Never make a health claim beyond what is on the approved product label, and route any medical question to customer care.</p>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.charcoal, text: "Never state an unapproved health claim in a comment reply, even informally." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > X
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/x",
      path: "/communication-media/x",
      title: "X",
      description: "Profile, post and reply guidance for the Nature's Bounty account on X.",
      hero: IMG.lifeDigestive,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Nature's Bounty on X</h2><p>X is our fastest, most conversational channel: quick wellness tips, customer care replies and timely moments. Keep posts short, friendly and useful.</p>" },
            { t: "image", img: IMG.logoCream, caption: "Profile picture: the Cream wordmark centered on a solid Deep Green circle, identical to our other channels." },
            { t: "text", html: "<p>Header images follow the same flat, logo-forward approach used on LinkedIn, sized to 1500\xD7500px.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Header image</h2><p>Keep the header simple and legible: a flat Deep Green or Sage field with the logo, never a busy photograph that competes with the profile picture overlapping it.</p>" },
            { t: "image", img: IMG.catDigestive, caption: "Header image using a single calm category graphic behind the logo." }
          ]
        },
        {
          blocks: [
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.sage, text: "Use a flat color field or simple graphic for the header image." },
                { kind: "dont", color: COLORS.charcoal, text: "Never place busy photography directly behind the profile picture overlap." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Post images \u2014 1080\xD71080 and 1080\xD71350</h2><p>Use square images for quick tips and portrait images when a post needs more visual room, such as a short carousel of steps.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.billboardVitaminC, caption: "Square 1080\xD71080px post sharing a quick vitamin C tip." },
                { img: IMG.lifeSleep, caption: "Portrait 1080\xD71350px post walking through an evening routine." },
                { img: IMG.packSleep3, caption: "Portrait post introducing the Sleep3 tri-layer formula." },
                { img: IMG.info1, caption: "Square post explaining an ingredient in one clear graphic." }
              ]
            }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Caption tone and hashtag</h2><p>Keep posts brief and conversational, like a quick, friendly reply rather than an ad. Close with <strong>#NaturesBounty</strong> when space allows.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Replies and community management</h2><p>Reply quickly and personably. Thank people, answer general questions, and never diagnose a condition or recommend a dosage change publicly; invite that conversation into direct messages with customer care instead.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Disclosure and claims</h2><p>Paid posts and creator partnerships must include <strong>#ad</strong> directly in the post text, not only in a profile bio or linked disclosure page.</p>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.lime, text: "Never omit #ad from a sponsored post, even in a fast-moving reply thread." },
                { kind: "dont", color: COLORS.fern, text: "Never restate a product claim more strongly than the approved label language." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > YouTube
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/youtube",
      path: "/communication-media/youtube",
      title: "YouTube",
      description: "Channel art, thumbnail and video branding guidance for the Nature's Bounty YouTube channel.",
      hero: IMG.lifeWomen,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Nature's Bounty on YouTube</h2><p>YouTube carries our longer-form education: ingredient deep dives, routine explainers and brand story films. Channel art and thumbnails should feel consistent with every other touchpoint.</p>" },
            { t: "image", img: IMG.logoCream, caption: "Channel icon: the Cream wordmark centered on a solid Deep Green circle, identical to our other channels." },
            { t: "text", html: "<p>Channel art is 2560\xD71440px, with the safe area for text and logo centered at 1546\xD7423px so it displays correctly across TV, desktop and mobile.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Thumbnails</h2><p>Upload thumbnails at 1280\xD7720px. Use one clear subject, large readable type and consistent logo placement in a bottom corner on every video.</p>" },
            { t: "image", img: IMG.catHeart, caption: "Thumbnail pairing a packshot with a short, benefit-led title." },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: "Keep thumbnail text short, high-contrast and consistent in placement." },
                { kind: "dont", color: COLORS.lime, text: "Never use clickbait text or imagery that overstates what the video covers." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Video intro and outro</h2><p>Open every video with the two-second sonic logo and a brief Deep Green title card; close with the logo lockup and claim.</p>" },
            { t: "image", img: IMG.aboutHero, caption: "Closing title card pairing the logo with the brand claim on Deep Green." }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Video formats</h2><p>Long-form videos use a standard 16:9 frame; Shorts use the full 9:16 vertical frame, following the same Stories safe-zone guidance used on Instagram.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.lifeSkin, caption: "Long-form 16:9 explainer on building a hair, skin and nails routine." },
                { img: IMG.lifeSleep, caption: "Short 9:16 vertical clip on a simple evening wind-down routine." },
                { img: IMG.catImmune, caption: "Long-form ingredient deep dive on immune support." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Branded templates</h2><p>Use the approved thumbnail and title-card templates for every upload rather than creating new layouts per video.</p>" },
            { t: "downloads", items: [{ file: FILES.trustedBannerPng, text: "Reference sheet for channel art and thumbnail safe zones." }] }
          ]
        },
        {
          blocks: [
            { t: "accordion", items: [
              { title: "Can I use a thumbnail without the logo?", html: "<p>No. Every thumbnail carries the logo in the same corner so the channel is recognizable in search and recommended results.</p>" },
              { title: "Can creators use their own intro instead of ours?", html: "<p>No, on co-branded videos our sonic logo and title card still open and close the video; the creator's own branding can appear within the body of the content.</p>" }
            ] }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Video descriptions and formats</h2><p>Include a clear description, approved claim language, and links to related products using only text, not graphic overlays, in the description field.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.info1, caption: "Description layout: summary, ingredient notes, disclaimer, links." },
                { img: IMG.info2, caption: "Pinned comment reinforcing the video's key takeaway in plain language." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Disclosure and comment moderation</h2><p>Sponsored and creator-partnership videos must state the paid relationship verbally and in the description with <strong>#ad</strong>. Moderate comments for medical questions and route them to customer care rather than answering on-platform.</p>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.charcoal, text: "Never leave a paid partnership undisclosed in the video or its description." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > Badges & Seals
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/badge",
      path: "/communication-media/badges-seals",
      title: "Badges & Seals",
      description: "Usage rules for quality and claim badges such as Non-GMO and Gluten Free.",
      hero: IMG.trustedBanner,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Trust marks, used sparingly</h2><p>Quality and claim badges, such as Non-GMO and Gluten Free, reassure shoppers at a glance. They must always reflect a verified, approved claim and never be applied decoratively.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "cards",
              items: [
                { title: "Non-GMO", text: "Applied only to formulations verified as non-GMO by our quality team." },
                { title: "Gluten Free", text: "Applied only to formulations tested and confirmed free of gluten ingredients." },
                { title: "Quality Tested", text: "Our general trust seal confirming third-party potency and purity testing." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Badge construction</h2><p>Every badge is a simple circular mark in Sage or Vitality Lime, with a short Leaf Green icon and Deep Green type, matching the rounded, friendly style used across the brand.</p>" },
            { t: "image", img: IMG.trustedBanner, caption: "Badge family built as flat circular marks in Sage and Vitality Lime." }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Download and placement</h2><p>Use only the official badge artwork below; never redraw, recolor or combine badges into a single custom mark.</p>" },
            { t: "downloads", items: [{ file: FILES.trustedBannerPng, text: "Approved badge and trust-seal artwork for packaging and digital use." }] },
            { t: "text", html: "<p>Place badges in the lower third of a label or layout, at a consistent small size relative to the logo.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Minimum size and clear space</h2><p>Badges must remain legible at a minimum of 12mm wide in print and 32px wide on screen, with clear space equal to half the badge's own diameter around it.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.packCoq10, caption: "Badge placed on a packshot at approved minimum size and clear space." },
                { img: IMG.packMultiGummies, caption: "Two badges placed side by side with equal spacing between them." }
              ]
            },
            { t: "text", html: "<p>Never stack more than two badges together on a single pack face; prioritize the claims most relevant to that product.</p>" }
          ]
        },
        {
          blocks: [
            { t: "image", img: IMG.packAcidophilus, caption: "A Non-GMO badge applied consistently across the Acidophilus label family." }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Approval before use</h2><p>Only apply a badge once the underlying claim has been verified and approved by the quality and regulatory teams; the badge itself is never sufficient evidence of a claim on its own.</p>" },
            { t: "image", img: IMG.packCharcoal, caption: "A Quality Tested seal applied only after third-party verification." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.sage, text: "Use a circular Sage or Vitality Lime mark for every approved badge." },
                { kind: "dont", color: COLORS.charcoal, text: "Never apply a badge to a product that has not been verified for that claim." },
                { kind: "dont", img: IMG.lifeSkin, text: "Never alter the wording or icon inside an approved badge." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > Campaign Imagery
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/imagery",
      path: "/communication-media/campaign-imagery",
      title: "Campaign Imagery",
      description: "How to build a consistent campaign key visual across advertising and retail.",
      hero: IMG.billboardMagnesium,
      sections: [
        {
          blocks: [
            { t: "media", img: IMG.billboardMagnesium, html: "<h3>One product, one benefit</h3><p>Every campaign key visual centers on a single product and a single clear benefit statement, so the message reads in under a second.</p>", reverse: false }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.billboardGummies, html: "<h3>Negative space for the headline</h3><p>Leave generous, uncluttered space for a short headline set in Sofia Pro ExtraBold, usually in the upper third of the frame.</p>", reverse: true }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "image", img: IMG.billboardVitaminC, caption: "Key visual built on a flat Sage background with generous negative space." },
            { t: "text", html: "<h2>Backgrounds and color</h2><p>Use a flat color field from the primary or secondary palette rather than a busy photographic backdrop, so the product and headline stay the clear focus.</p>" },
            {
              t: "cards",
              items: [
                { title: "Flat color field", text: "Sage, Linen or Deep Green backgrounds keep attention on the product." },
                { title: "Single light source", text: "One soft, consistent light direction across the whole campaign." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "image", img: IMG.billboardBComplex, caption: "Campaign visual pairing a hero product with a botanical accent." },
            { t: "media", img: IMG.billboardHairGrowth, html: '<h3>Seasonal and botanical accents</h3><p>A single botanical element, such as a leaf or root, can reinforce the "naturally" idea without crowding the layout.</p>', reverse: false }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "image", img: IMG.lifeWholeBody, caption: "Lifestyle-led campaign variant used for channels that favor photography over flat color." },
            { t: "text", html: '<p>For retail and in-store adaptations of this system, see <a href="/communication-media/packaging">Packaging</a> and <a href="/communication-media/badges-seals">Badges & Seals</a>.</p>' }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > Packaging
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/car-sound",
      path: "/communication-media/packaging",
      title: "Packaging",
      description: "Front-of-pack hierarchy, logo band and color-coding for Nature's Bounty labels.",
      hero: IMG.packMagnesium,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>A label that reads in three seconds</h2><p>Front-of-pack must communicate what the product is, what it's for and how to take it, at a glance, on a crowded shelf or a small mobile thumbnail. Hierarchy and consistency matter more than decoration.</p><p>Every label follows the same stacked order from top to bottom: logo band, product name, benefit callout, then count and dose.</p>" },
            { t: "image", img: IMG.packMagnesium, caption: "Front-of-pack hierarchy: logo band, product name, benefit callout, count and dose." }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Logo band and product name</h2><p>The logo band sits at the very top of the pack at a fixed height, always on a solid Deep Green or Linen field. The product name follows directly below in Sofia Pro Bold, left-aligned to the same margin as the logo.</p>" },
            {
              t: "table",
              head: ["Zone", "Content", "Placement"],
              rows: [
                ["Logo band", "Wordmark only", "Top of pack, fixed height"],
                ["Product name", 'e.g. "Magnesium Glycinate"', "Directly below logo band"],
                ["Benefit callout", 'e.g. "Helps support muscle relaxation"', "Below product name"],
                ["Count / dose", 'e.g. "60 Capsules \xB7 1 per day"', "Lower third of front panel"]
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Color-coding by need state</h2><p>A consistent accent color on the logo band and callout helps shoppers find their need state quickly across the full range, without replacing the Deep Green and Vitality Lime core identity.</p>" },
            { t: "callout", kind: "info", html: "<p>Example: a Sleep product uses a Sage accent band behind the benefit callout, while a Digestive product uses a Leaf Green accent, keeping Deep Green as the shared base across every need state.</p>" },
            { t: "colors", items: [COLORS.sage, COLORS.leafGreen] }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: '<h2>Benefit callouts and claims</h2><p>Benefit callouts use "supports" or "helps maintain" language only, matching the approved claim on file for that formulation; see <a href="/communication-media/responsible-marketing">Responsible Marketing</a> for the full claims framework.</p>' },
            { t: "downloads", items: [{ file: FILES.packshotSample, text: "Reference packshot showing approved front-of-pack hierarchy and spacing." }] }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > Responsible Marketing
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/responsible-marketing",
      path: "/communication-media/responsible-marketing",
      title: "Responsible Marketing",
      description: "Claims, substantiation and disclosure rules every piece of Nature's Bounty marketing must follow.",
      hero: IMG.aboutSplit,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Compliant by default, not as an afterthought</h2><p>As a dietary supplement brand, our marketing operates under DSHEA structure/function rules: we can describe how an ingredient supports the normal structure or function of the body, but we can never claim to diagnose, treat, cure or prevent a disease.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: '<h3>Structure/function claims</h3><p>Use language such as "supports immune health" or "helps maintain healthy joints," which describe a normal body function, rather than disease-related language such as "treats arthritis" or "prevents colds."</p>' },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: 'Say "helps support a healthy immune system" or "helps maintain joint comfort."' },
                { kind: "dont", color: COLORS.charcoal, text: 'Never say "treats," "cures," "prevents" or name a specific disease.' }
              ]
            }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h3>The FDA disclaimer</h3><p>Any material that states a structure/function benefit must carry the full disclaimer, exactly as written, wherever space allows: in packaging, print, video end cards and long-form digital content.</p>" },
            { t: "callout", kind: "info", html: "<p>*These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h3>Substantiation</h3><p>Every claim used in marketing, from a product label to a single social caption, must be backed by competent and reliable scientific evidence on file with the regulatory team before it is published. Never state a benefit that goes beyond what is substantiated for that specific formulation.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h3>Influencer and creator disclosure</h3><p>Anyone compensated, or given free product, to post about Nature's Bounty must disclose the relationship clearly and conspicuously, using the platform's own disclosure tool and <strong>#ad</strong> in the caption itself, not only in a bio link.</p>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.lime, text: "Never allow a creator to publish without a visible #ad or paid-partnership disclosure." },
                { kind: "dont", color: COLORS.fern, text: "Never let a creator restate a claim more strongly than the approved label language." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h3>Never target minors</h3><p>Our marketing is directed at adults. Do not target advertising to minors, use media placements aimed primarily at children, or feature anyone appearing to be under 18 as the subject of a product endorsement.</p>" },
            { t: "callout", kind: "example", html: "<p>If a family lifestyle image includes children in the background, the product and any claim language must remain clearly addressed to the adult in the scene.</p>" }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Communication Media > AI Label
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1323#/-/ai-label",
      path: "/communication-media/ai-label",
      title: "AI Label",
      description: "When AI-generated imagery is allowed, and the label it must carry.",
      hero: IMG.info2,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Transparency first</h2><p>AI-generated and AI-assisted imagery can be useful for early concepting and background elements, but it must never replace real product photography or real customers, and it must always be clearly labeled when used in anything published.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "cards",
              items: [
                { title: "Concept exploration", text: "AI imagery may support early mood boards and layout concepts, never final published assets." },
                { title: "Background and texture", text: "Abstract botanical textures or backgrounds may use AI generation if clearly labeled." },
                { title: "Never packshots", text: "Product packshots must always be real photography of the real label and formulation." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: `<h2>Where labeling is required</h2><p>Any published asset containing AI-generated or AI-modified imagery must carry a visible "AI-generated image" label, sized to remain legible at the asset's smallest published size.</p>` },
            {
              t: "carousel",
              slides: [
                { img: IMG.info1, caption: 'Approved use: an abstract botanical background, labeled "AI-generated image" in a corner.' },
                { img: IMG.info3, caption: "Approved use: a concept mood board, labeled clearly for internal review only." }
              ]
            }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: '<h2>Label placement and wording</h2><p>Place the label in a corner of the image at a consistent size, using the exact wording "AI-generated image," never a vaguer term that could be missed by a reader.</p>' },
            { t: "image", img: IMG.info2, caption: "Correct label placement and wording on an approved AI-assisted background." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Reference asset</h2><p>Use the approved label mark below rather than recreating the text treatment by hand.</p>" },
            { t: "downloads", items: [{ file: FILES.trustedBannerPng, text: 'Approved "AI-generated image" label mark and placement guide.' }] }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 packshots and people</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.charcoal, text: "Never generate an AI packshot of a product, bottle or label." },
                { kind: "dont", color: COLORS.lime, text: "Never present an AI-generated person as a real customer, reviewer or testimonial." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts \u2014 disclosure</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.fern, text: "Never publish AI-generated imagery without the required visible label." },
                { kind: "dont", color: COLORS.deepGreen, text: "Never use AI to simulate before-and-after results for a product." }
              ]
            }
          ]
        }
      ]
    }
  ];

  // tools/importer/nb-content/branding-motion-cobranding.js
  var branding_motion_cobranding_default = [
    // ------------------------------------------------------------------
    // Corporate Branding > Wordmarks & Sub-brands
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1812#/-/wordmarks",
      path: "/corporate-branding/wordmarks",
      title: "Wordmarks & Sub-brands",
      description: "How product-line wordmarks sit alongside the master Nature's Bounty logo.",
      hero: IMG.packHsnGummies,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>One master brand, many product lines</h2><p>Nature's Bounty covers a wide range of wellness needs, and several product lines carry their own wordmark: Hair, Skin &amp; Nails, Sleep3 and Probiotic 10 among them. Every one of these wordmarks is an endorsed sub-brand, never a standalone identity. The master logo always leads.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Endorsement hierarchy</h2><p>A product-line wordmark is set in Sofia Pro, always positioned below or beside the master logo at a smaller size, so the relationship reads instantly: this is a Nature's Bounty product, with its own identity for navigation on shelf and online.</p>" },
            {
              t: "cards",
              items: [
                { img: IMG.packHsnGummies, title: "Hair, Skin & Nails", text: "Set in Sofia Pro Bold, paired with the master logo on every pack and campaign asset." },
                { img: IMG.packSleep3, title: "Sleep3", text: "A quiet, confident wordmark reflecting the calming purpose of the line." },
                { img: IMG.packProbiotic10, title: "Probiotic 10", text: "Numerals are set in the same weight as the letters, never superscript or circled." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Lockup proportions</h2><p>The product-line wordmark sits at no more than two-thirds the cap-height of the master logo, separated by a thin rule or consistent gap, never overlapping.</p>" },
            { t: "image", img: IMG.packSleepGummies, caption: "Sleep3 wordmark positioned beneath the master logo on pack." },
            { t: "text", html: "<p>The master logo always appears first in reading order, whether that order is top-to-bottom or left-to-right.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Wordmarks across touchpoints</h2>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.packHsnGummies, caption: "Hair, Skin & Nails lockup on a gummies bottle." },
                { img: IMG.packMenopause, caption: "A benefit-led product-line name set in the same system." },
                { img: IMG.packIntimacy, caption: "Sub-brand wordmark kept small relative to the master logo on secondary panels." }
              ]
            }
          ]
        },
        {
          blocks: [
            {
              t: "cards",
              items: [
                { title: "Consistent case", text: "Product-line wordmarks are set in title case, never all caps, to match the master logo." },
                { title: "No new colors", text: "Sub-brand wordmarks use only Deep Green, Charcoal or Cream, matching the background." }
              ]
            },
            { t: "text", html: '<p>See <a href="/basics/colors">Colors</a> for the approved palette shared by every sub-brand.</p>' }
          ]
        },
        {
          blocks: [
            { t: "image", img: IMG.packProbiotic10, caption: "Probiotic 10 wordmark and master logo lockup reference." },
            { t: "downloads", items: [{ file: FILES.logoGreenSvg, text: "Master logo file for building approved sub-brand lockups." }] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Requesting a new sub-brand wordmark</h2><p>New product-line wordmarks are drawn and approved centrally. Submit the product name and intended use to the brand team rather than setting a new wordmark in-house.</p>" },
            { t: "downloads", items: [{ file: FILES.logoCreamSvg, text: "Reversed master logo for dark sub-brand packaging panels." }] }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.lime, text: "Never give a sub-brand wordmark equal or greater size than the master logo." },
                { kind: "dont", img: IMG.packMultiGummies, text: "Never invent a new sub-brand wordmark without brand team approval." },
                { kind: "dont", color: COLORS.charcoal, text: "Never set a sub-brand name in a typeface outside Sofia Pro." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Corporate Branding > Fleet Branding
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1812#/-/vehicle-lettering",
      path: "/corporate-branding/fleet-branding",
      title: "Fleet Branding",
      description: "Logo placement, size and color rules for Nature's Bounty delivery vans and trade-show vehicles.",
      hero: IMG.lifeWholeBody,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>The brand on wheels</h2><p>Delivery vans and trade-show vehicles are a moving extension of the brand. The rules on this page keep the logo legible and the color system consistent whether a vehicle is parked at a retail partner or driving through a city street.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Vehicle types</h2><p>Two vehicle categories carry branding: everyday delivery vans and dedicated trade-show vehicles used at events and sampling activations.</p>" },
            {
              t: "cards",
              items: [
                { img: IMG.lifeWholeBody, title: "Delivery vans", text: "Side and rear panels carry the logo at a fixed proportion of panel width, kept clear of door seams and handles." },
                { img: IMG.catImmune, title: "Trade-show vehicles", text: "Larger surface area allows the logo, a sub-brand wordmark and a short claim line, laid out with generous clear space." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Livery examples</h2><p>Every livery uses the same panel grid, so vehicles from different fleets still read as one brand.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.lifeWholeBody, caption: "Delivery van side panel with centered logo lockup." },
                { img: IMG.aboutHero, caption: "Trade-show vehicle with full Deep Green wrap and Cream logo." },
                { img: IMG.catDigestive, caption: "Rear door lettering kept simple and legible at distance." }
              ]
            }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Logo size per vehicle side</h2><p>The logo is sized relative to each panel, not applied at one fixed size across the whole vehicle. Side panels use a larger lockup than rear doors, where sightlines are shorter.</p>" },
            { t: "image", img: IMG.lifeWholeBody, caption: "Logo centered on the side panel at the approved proportion." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Deep Green wrap and Lime stripe</h2><p>The base wrap color is Deep Green across the full body. A single Vitality Lime stripe runs along the lower third of the vehicle, reinforcing the brand's accent color without competing with the logo.</p>" },
            { t: "image", img: IMG.catHeart, caption: "Deep Green body wrap with a Vitality Lime accent stripe along the base." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Rules and exceptions</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: "Keep the Deep Green wrap consistent across the whole fleet." },
                { kind: "dont", color: COLORS.lime, text: "Never use Vitality Lime as the base wrap color." },
                { kind: "dont", img: IMG.catImmune, text: "Never add sponsor or partner logos to the same panel as the primary logo without approval." }
              ]
            },
            { t: "accordion", items: [
              { title: "Can a local retailer add their own logo to a Nature's Bounty branded vehicle?", html: '<p>Only on a dedicated co-branding panel. See <a href="/co-branding/introduction">Co-Branding</a> for lockup rules.</p>' }
            ] }
          ]
        },
        {
          blocks: [
            { t: "image", img: IMG.lifeWholeBody, caption: "Fleet branding template reference." },
            { t: "downloads", items: [{ file: FILES.logoGreenSvg, text: "Logo file sized for vehicle wrap production." }] }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.charcoal, text: "Never stretch the logo to fill an entire panel." },
                { kind: "dont", img: IMG.lifeSkin, text: "Never place the logo over door seams, handles or windows." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Corporate Branding > Apparel & Merchandise
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1812#/-/textiles",
      path: "/corporate-branding/apparel",
      title: "Apparel & Merchandise",
      description: "Uniforms, totes and embroidery rules for Nature's Bounty branded apparel and merchandise.",
      hero: IMG.lifeSkin,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Uniforms and event wear</h2><p>Staff uniforms at events, retail activations and trade shows carry a small, left-chest logo lockup rather than a large back print. Keep branding understated so the focus stays on the person and the conversation, not the garment.</p>" },
            { t: "downloads", items: [{ file: FILES.logoGreenSvg, text: "Logo file prepared for embroidery and screen print production." }] }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: '<h2>Totes and giveaways</h2><p>Tote bags and small giveaways use the primary logo centered on one face of the item, sized to the clear-space rules in <a href="/basics/logo">Logo</a>. Avoid covering the full surface with pattern or repeated logos.</p>' },
            { t: "image", img: IMG.trustedBanner, caption: "Tote bag with a single centered logo lockup." }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Embroidery colors</h2><p>Embroidery thread is matched to Deep Green or Cream depending on the garment color, never to Vitality Lime, which does not translate well to thread.</p>" },
            { t: "colors", items: [COLORS.deepGreen, COLORS.cream] }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Motion Pictures > Motion Branding
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1813#/-/motion-branding",
      path: "/motion-pictures/motion-branding",
      title: "Motion Branding",
      description: "Logo sting, end card, lower thirds and safe-area rules for Nature's Bounty video content.",
      hero: IMG.lifeWholeBody,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>The brand in motion</h2><p>Every video, from a 6-second social cutdown to a retailer training film, opens and closes the same way. Consistent motion branding builds recognition even when sound is off and attention is split, so these rules apply to the opening sting, the end card and any lower-third graphics.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Logo sting</h2><p>The logo sting is a short animated reveal of the wordmark, used at the start or end of a video. The mark builds in from its leaf mark, settles, then holds on screen before the first cut.</p>" },
            { t: "video", poster: IMG.logoGreen, caption: "Logo sting: wordmark builds in on a Deep Green field and holds." },
            { t: "text", html: "<p>The sting is never skipped on full-length videos, and never recolored outside the approved Deep Green or Cream treatments.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.lime, text: "Never render the sting on a Vitality Lime background; reserve Lime for accents, not full-screen fields." },
                { kind: "dont", img: IMG.catImmune, text: "Never cut away from the sting before it finishes settling." }
              ]
            }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>End card</h2><p>The end card closes every video with the logo, the brand claim and, where relevant, a single call to action link or handle. Keep the layout calm: one message, centered, held long enough to read twice.</p>" },
            { t: "downloads", items: [{ file: FILES.logoCreamSvg, text: "End card template logo file, reversed for dark backgrounds." }] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Durations and frame sizes</h2><p>Use these reference values when briefing an editor or motion designer.</p>" },
            {
              t: "table",
              head: ["Element", "Duration", "Frame size"],
              rows: [
                ["Logo sting", "1.5\u20132 seconds", "Full frame"],
                ["End card", "3\u20135 seconds", "Full frame"],
                ["Lower third", "4\u20136 seconds", "Lower third of frame, safe margin applied"]
              ]
            }
          ]
        },
        {
          blocks: [
            {
              t: "table",
              head: ["Output", "Aspect ratio", "Safe area margin"],
              rows: [
                ["Landscape video", "16:9", "5% from each edge"],
                ["Square social", "1:1", "8% from each edge"],
                ["Vertical story", "9:16", "10% from top and bottom"]
              ]
            },
            { t: "text", html: "<p>Lower thirds and end cards must stay fully inside the safe area for every output format, since social platforms often crop or overlay their own UI near the edges.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Lower thirds</h2><p>Lower thirds identify a speaker or a product name during an interview or demo. They use the same type system as the rest of the brand, set on a translucent Deep Green bar.</p>" },
            { t: "image", img: IMG.lifeWholeBody, caption: "Lower third graphic held inside the safe area." },
            {
              t: "carousel",
              slides: [
                { img: IMG.lifeWholeBody, caption: "Speaker name and title lower third." },
                { img: IMG.packCoq10, caption: "Product name lower third during a demo shot." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", img: IMG.lifeSkin, text: "Never place a lower third outside the safe area margin." },
                { kind: "dont", color: COLORS.charcoal, text: "Never stack more than one lower third on screen at once." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Motion Pictures > Explainer Videos
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1813#/-/explanatory-films",
      path: "/motion-pictures/explainer-videos",
      title: "Explainer Videos",
      description: "Guidance for how-to-take videos, ingredient explainers, captions and accessibility.",
      hero: IMG.lifeDigestive,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Helping people understand their routine</h2><p>Explainer videos answer the practical questions customers have: how to take a supplement, what an ingredient does, and how it fits into a daily routine. They are short, friendly and always grounded in approved, factual language, never promising cures or treatments.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Two formats</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.packMagnesium, title: "How-to-take videos", text: "Clear, step-by-step guidance on dosage timing and format, filmed in a bright, home-like setting." },
                { img: IMG.packCoq10, title: "Ingredient explainers", text: "Short, visual breakdowns of what an ingredient is and where it comes from, using simple motion graphics rather than lab imagery." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Captions and accessibility</h2><p>Every explainer video ships with accurate, synced open or closed captions by default. Captions use the brand body typeface, Deep Green text on a translucent light background, sized to remain readable on mobile.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "accordion", items: [
              { title: "Are captions required even for silent autoplay placements?", html: "<p>Yes. Autoplay-with-sound-off placements rely entirely on captions to communicate the message.</p>" },
              { title: "Can captions summarize instead of transcribing word for word?", html: "<p>No. Captions must match the spoken script exactly, including any required disclaimer language.</p>" }
            ] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>How-to-take example</h2><p>A how-to-take video opens on the product, states the suggested use directly from the label, then shows the simple action: a tablet with water, a gummy with a meal.</p>" },
            { t: "image", img: IMG.packMagnesium, caption: "How-to-take video opens on a clear product shot." },
            { t: "accordion", items: [
              { title: "Can a how-to-take video suggest the best time of day?", html: "<p>Only if that timing appears on the approved product label; never invent usage guidance for video.</p>" }
            ] }
          ]
        },
        {
          blocks: [
            { t: "image", img: IMG.packCoq10, caption: "Ingredient explainer motion graphic, simple and non-clinical." },
            { t: "accordion", items: [
              { title: "Can ingredient explainers reference studies?", html: "<p>Only approved, reviewed claims from the legal and regulatory team may appear on screen or in voiceover.</p>" }
            ] }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: '<h2>Putting it together</h2><p>A complete explainer closes with the standard motion branding end card described in <a href="/motion-pictures/motion-branding">Motion Branding</a>, keeping every video consistent regardless of topic.</p>' },
            { t: "image", img: IMG.lifeDigestive, caption: "Explainer video closing frame leading into the brand end card." },
            { t: "video", poster: IMG.lifeDigestive, caption: "Full how-to-take explainer with captions and end card." }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Motion Pictures > Animated Typography
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/1813#/-/animated-typography",
      path: "/motion-pictures/animated-typography",
      title: "Animated Typography",
      description: "Kinetic type rules for how Nature's Bounty headlines move on screen.",
      hero: IMG.billboardBComplex,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Words that move with purpose</h2><p>Animated typography brings a headline to life without distracting from it. Motion should always clarify meaning, such as emphasizing a single word, never decorate for its own sake. These rules keep kinetic type calm and legible across every video.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "cards",
              items: [
                { title: "Legibility first", text: "Type must be readable at every frame, not just at rest. Avoid motion blur heavy enough to obscure letterforms." },
                { title: "Restraint", text: "One animated line at a time. Resist the urge to animate every word on screen simultaneously." },
                { title: "Purposeful motion", text: "Movement should mirror meaning: a word about growth may rise gently, a word about calm should barely move at all." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Weight and emphasis</h2><p>Use weight, not size, to create emphasis within a moving headline. A single word may step up from regular to bold as it settles; the rest of the line holds steady.</p>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: "Shift weight on one key word to create emphasis." },
                { kind: "dont", color: COLORS.lime, text: "Never animate every word in the line at full scale simultaneously." }
              ]
            }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Timing and pacing</h2><p>Type animates in under half a second and holds for at least two seconds before the next cut, giving viewers time to read before the message changes.</p>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", img: IMG.lifeWholeBody, text: "Hold a finished headline on screen long enough to read twice." },
                { kind: "dont", color: COLORS.charcoal, text: "Never cut away before the type animation finishes settling." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Headline build-in</h2><p>A full headline fades up and gently rises into place as one unit, settling on the brand's baseline grid.</p>" },
            { t: "video", poster: IMG.billboardBComplex, caption: "Headline build-in: type rises and settles on the baseline grid." },
            { t: "text", html: "<p>This treatment works best for campaign openers and the first line of an explainer video.</p>" },
            { t: "image", img: IMG.billboardBComplex, caption: "Resting frame of a headline build-in." }
          ]
        },
        {
          blocks: [
            { t: "video", poster: IMG.billboardVitaminC, caption: "Word-by-word reveal used to emphasize a single benefit." },
            { t: "image", img: IMG.billboardVitaminC, caption: "Final frame of a word-by-word reveal." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", img: IMG.catImmune, text: "Never use a typeface other than the brand typefaces in motion." },
                { kind: "dont", color: COLORS.lime, text: "Never set animated type in a color outside the approved palette." }
              ]
            }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>More examples</h2><p>These short treatments are approved starting points; new kinetic type ideas should be checked against the principles above before production.</p>" },
            { t: "accordion", items: [
              { title: "Number count-up", html: "<p>Used sparingly for a single supporting statistic, such as years in business. Counts up once, then holds.</p>" },
              { title: "Line-by-line reveal", html: "<p>Used for longer supporting copy under a headline; each line settles before the next begins.</p>" },
              { title: "Claim lockup", html: "<p>The brand claim animates in last, after the headline, as a quiet closing beat.</p>" }
            ] }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Co-Branding > Introduction
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/2302#/-/introduction",
      path: "/co-branding/introduction",
      title: "Introduction",
      description: "Principles for pairing the Nature's Bounty logo with retail, wellness-expert and sponsorship partners.",
      hero: IMG.trustedBanner,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Partnering without losing the brand</h2><p>Nature's Bounty regularly appears alongside other logos: a retailer's shelf header, a wellness expert's endorsement, a sports or charity partnership. Co-branding rules make sure these pairings feel intentional and consistent, never accidental or cluttered.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "cards",
              items: [
                { title: "Retail partnerships", text: "Shelf, signage and co-op advertising shared with a retail partner.", link: { href: "/co-branding/endorsement", label: "See endorsement rules" } },
                { title: "Wellness-expert partnerships", text: "Endorsements and content created with nutritionists, trainers and other wellness professionals.", link: { href: "/co-branding/co-communication", label: "See co-communication rules" } },
                { title: "Sports and charity partnerships", text: "Sponsorship lockups for community events, teams and charitable causes.", link: { href: "/sponsorship/partnerships", label: "See partnerships" } }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Two kinds of pairing</h2><p>Co-branding splits into two patterns used throughout this section: <strong>endorsement</strong>, where one logo clearly leads, and <strong>co-communication</strong>, where both logos carry equal weight. Which pattern applies depends on who owns the channel.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "image", img: IMG.trustedBanner, caption: "Endorsement lockup: the Nature's Bounty logo leads, separated by a thin divider line." },
            { t: "image", img: IMG.aboutHero, caption: "Co-communication lockup: both logos carry equal visual weight, separated by a divider line." },
            { t: "image", img: IMG.catHeart, caption: "Partner logo clear space matches the partner's own minimum clear-space requirement." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Shared ground rules</h2><p>Across every pairing: a single thin divider line separates the two logos, both marks sit on the same baseline, and each logo keeps its own minimum clear space. Never let one logo's clear space overlap the other.</p>" },
            { t: "image", img: IMG.lifeWholeBody, caption: "Divider line keeps both logos distinct while reading as one lockup." }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Co-Branding > Endorsement (Our Channels)
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/2302#/-/endorsement",
      path: "/co-branding/endorsement",
      title: "Endorsement (Our Channels)",
      description: "How to feature a partner logo on channels Nature's Bounty owns, such as packaging and our own ads.",
      hero: IMG.trustedBanner,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>When we own the channel</h2><p>On packaging, our website and our own advertising, the Nature's Bounty logo leads. A retail, wellness-expert or sponsorship partner mark may appear as an endorsement: present, credited, but clearly secondary.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "cards",
              items: [
                { img: IMG.packProbiotic10, title: "Packaging", text: "A retailer-exclusive variant may carry a small retailer mark on a secondary panel." },
                { img: IMG.billboardMagnesium, title: "Our advertising", text: "A wellness-expert endorsement appears as a credit line beneath the primary layout." },
                { img: IMG.trustedBanner, title: "Our website", text: "Sponsorship marks appear in a footer credit row, never in the primary hero." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.trustedBanner, html: "<h3>Endorsement lockup</h3><p>The Nature's Bounty logo sits at full size on the left, separated by a thin divider line from the smaller partner mark on the right. The partner mark never exceeds two-thirds the height of our logo.</p>", reverse: false },
            { t: "accordion", items: [
              { title: "Can the partner mark appear larger if their brand guidelines require it?", html: "<p>No. On channels we own, our sizing ratio applies. Discuss exceptions with the brand team before production.</p>" }
            ] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Placement and spacing</h2><p>Keep the endorsement lockup in a single consistent location across a campaign, such as a footer or secondary panel, so people know where to expect it.</p>" }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.lime, text: "Never give the partner mark equal or greater size than our logo on our own channels." },
                { kind: "dont", img: IMG.catImmune, text: "Never place a partner mark in the primary hero position." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Co-Branding > Co-Communication (Our Channels)
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/2302#/-/co-communication",
      path: "/co-branding/co-communication",
      title: "Co-Communication (Our Channels)",
      description: "How Nature's Bounty and a partner logo share equal visual weight on channels we own.",
      hero: IMG.aboutHero,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Equal footing, same channel</h2><p>Some partnerships are genuinely joint: a co-developed product line, a shared wellness campaign, a co-hosted event. On these pieces, even when we own the channel, the Nature's Bounty logo and the partner logo appear at equal visual weight.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "cards",
              items: [
                { img: IMG.lifeWomen, title: "Co-developed campaigns", text: "A wellness expert co-authors content; both names carry equal credit." },
                { img: IMG.catHeart, title: "Joint retailer programs", text: "A retailer-exclusive wellness challenge, co-branded across in-store and digital." },
                { img: IMG.trustedBanner, title: "Charity partnerships", text: "A cause-marketing campaign where both organizations are equally visible." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.aboutHero, html: "<h3>Equal-weight lockup</h3><p>Both logos sit at the same height, separated by a thin vertical divider line, each with its own minimum clear space respected.</p>", reverse: false }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Lockups across partners</h2>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.aboutHero, caption: "Co-communication lockup with a wellness-expert partner." },
                { img: IMG.catDigestive, caption: "Co-communication lockup with a retail partner." },
                { img: IMG.trustedBanner, caption: "Co-communication lockup with a charity partner." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.catDigestive, html: "<h3>Horizontal lockup</h3><p>Used in wide formats such as banners: logos sit side by side, divider line vertical, centered on the same baseline.</p>", reverse: false },
            { t: "media", img: IMG.lifeWomen, html: "<h3>Stacked lockup</h3><p>Used in narrow or vertical formats: logos stack with a horizontal divider line, centered.</p>", reverse: true }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Partner-logo clear space</h2><p>Respect whichever clear-space requirement is larger: ours or the partner's. Never compress either mark's clear space to fit a layout.</p>" },
            { t: "image", img: IMG.catHeart, caption: "Clear space measured independently for each logo in a co-communication lockup." }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.charcoal, text: "Never resize one logo to appear larger than the other in a co-communication lockup." },
                { kind: "dont", img: IMG.lifeSkin, text: "Never remove the divider line between the two marks." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Co-Branding > Endorsement (Partner Channels)
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/2302#/-/endorsement-1",
      path: "/co-branding/partner-endorsement",
      title: "Endorsement (Partner Channels)",
      description: "How the Nature's Bounty logo appears as a secondary endorsement on a partner's own channel.",
      hero: IMG.catHeart,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>When a partner owns the channel</h2><p>On a retailer's circular, a wellness expert's own content, or a charity's event signage, that partner's identity leads. Nature's Bounty appears as a secondary endorsement, credited clearly but kept smaller than the partner's own mark.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "cards",
              items: [
                { img: IMG.catDigestive, title: "Retailer circulars", text: "Our logo appears beside the featured product, smaller than the retailer's own branding." },
                { img: IMG.lifeWomen, title: "Wellness-expert content", text: 'A "Featured product" or "As recommended by" credit, not a full lockup.' },
                { img: IMG.trustedBanner, title: "Charity event signage", text: "A sponsor-row placement alongside other supporters, sized consistently with them." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.catHeart, html: "<h3>Secondary endorsement lockup</h3><p>Our logo sits smaller than the partner's, separated by a thin divider line, positioned in a corner or credit row rather than the primary focal point.</p>", reverse: false }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Sizing ratio</h2><p>Our logo should read clearly but never compete with the partner's own branding. As a guide, keep our mark no larger than the partner's smallest approved lockup size.</p>" },
            { t: "media", img: IMG.lifeWomen, html: "<h3>Credit-line example</h3><p>A simple text credit paired with a small logo mark, set in the partner's own typography where required by their guidelines.</p>", reverse: true }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: `<h2>Clear space</h2><p>Our logo keeps its own minimum clear space defined in <a href="/basics/logo">Logo</a>, even inside a partner's layout. Ask the partner to adjust their grid rather than compressing ours.</p>` },
            { t: "image", img: IMG.catHeart, caption: "Clear space preserved even within a partner-owned layout." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Approval</h2><p>Always review the final partner-produced asset before it runs, to confirm our logo, clear space and any required claim language are correct.</p>" },
            { t: "media", img: IMG.trustedBanner, html: "<h3>Sponsor-row example</h3><p>Our logo placed in a row of equally sized sponsor marks at a community event.</p>", reverse: false }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.lime, text: "Never let our logo outsize the partner's own branding on their channel." },
                { kind: "dont", img: IMG.lifeSkin, text: "Never approve a partner-produced asset without a final brand review." }
              ]
            }
          ]
        }
      ]
    },
    // ------------------------------------------------------------------
    // Co-Branding > Co-Communication (Partner Channels)
    // ------------------------------------------------------------------
    {
      source: "https://styleguide.audi.com/document/2302#/-/co-communication-1",
      path: "/co-branding/partner-co-communication",
      title: "Co-Communication (Partner Channels)",
      description: "Equal-weight co-branding for joint campaigns that run on a partner's own channel.",
      hero: IMG.lifeWomen,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Joint campaigns, partner's channel</h2><p>When a campaign is genuinely co-created, such as a retailer exclusive bundle or a wellness-expert collaboration, and it runs on the partner's own channel, both logos still appear at equal visual weight. Ownership of the channel does not change the lockup rules for a true co-communication.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            {
              t: "cards",
              items: [
                { img: IMG.lifeWomen, title: "Retailer-exclusive bundles", text: "A bundle co-designed with a retailer, promoted on their site and in their emails." },
                { img: IMG.catDigestive, title: "Expert collaborations", text: "A content series co-created with a wellness expert, hosted on their channel." },
                { img: IMG.trustedBanner, title: "Charity co-campaigns", text: "A fundraising push co-branded equally on the charity's own materials." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.lifeWomen, html: "<h3>Equal-weight lockup on a partner channel</h3><p>Same rule as on our own channels: both logos at the same height, a thin divider line, each with its own clear space, regardless of who hosts the content.</p>", reverse: false },
            { t: "accordion", items: [
              { title: "Does the partner's typography system apply to any accompanying headline?", html: "<p>Yes, body copy may follow the host channel's type system, but both logos still follow the co-communication lockup rules.</p>" }
            ] }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Approval still required</h2><p>Co-communication assets built by a partner still need brand-team sign-off before publishing, to confirm the lockup, colors and any claim language meet our standards.</p>" },
            { t: "accordion", items: [
              { title: "What happens if the partner's platform cannot support the divider-line lockup?", html: "<p>Request a platform-specific exception from the brand team rather than improvising a different lockup.</p>" }
            ] }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Keeping both brands recognizable</h2><p>A successful co-communication piece should still let each organization's customers recognize their own trusted brand, placed respectfully alongside ours.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Don'ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "dont", color: COLORS.charcoal, text: "Never publish a partner-hosted co-communication asset without brand-team approval." },
                { kind: "dont", img: IMG.catImmune, text: "Never let the host channel's own branding reduce our logo below its minimum clear space." }
              ]
            }
          ]
        }
      ]
    }
  ];

  // tools/importer/nb-content/space-partners-support.js
  var space_partners_support_default = [
    {
      source: "https://styleguide.audi.com/document/1814#/-/introduction",
      path: "/brand-in-space/introduction",
      title: "Introduction",
      description: "How the Nature\u2019s Bounty brand shows up in physical retail, pharmacy, pop-up and trade-show spaces.",
      hero: IMG.aboutHero,
      sections: [
        {
          blocks: [
            {
              t: "text",
              html: "<h2>Wherever people find us, we feel like Nature's Bounty</h2><p>Our brand isn't only something people read or click on &mdash; it's something they walk past, stand in front of and reach for. Retail shelves, pharmacy counters, pop-up wellness stands and trade-show booths are all part of the brand experience, and they should feel as warm, clear and natural as everything else we make.</p><p>This section covers the physical expression of the brand: the forms our fixtures take, the materials and lighting that set the mood, how we communicate in-store, and real examples of the brand brought to life.</p>"
            }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Where the brand lives</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.catDigestive, title: "Retail Shelf & Endcaps", text: "The primary stage for the brand: clear category blocking, shelf talkers and endcap displays that help shoppers find what they need.", link: { href: "/brand-in-space/form", label: "See fixture forms" } },
                { img: IMG.catHeart, title: "Pharmacy Displays", text: "Calm, trustworthy counter and sidecap displays near the pharmacy, built for quick, confident decisions.", link: { href: "/brand-in-space/atmosphere", label: "See atmosphere guidance" } },
                { img: IMG.lifeWholeBody, title: "Pop-Up Wellness Stands", text: "Lightweight, portable stands for wellness events and sampling, designed to assemble in under an hour.", link: { href: "/brand-in-space/communication", label: "See in-store communication" } },
                { img: IMG.catImmune, title: "Trade-Show Booths", text: "Larger modular booths for industry and health trade shows, scalable from a single table to a full pavilion.", link: { href: "/brand-in-space/cases", label: "See case studies" } }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Materials set the tone</h2><p>Every fixture, regardless of size, is built from the same small material palette: light oak for warmth, matte Deep Green for structure, and real or faux botanical planting for life. Together they signal wellness without ever feeling clinical.</p>" },
            { t: "image", img: IMG.info1, caption: "Light oak shelving with a matte Deep Green frame and a planting shelf." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Lighting that feels like morning</h2><p>All Nature\u2019s Bounty spaces use a warm 3000K light temperature. It renders skin tones and packaging naturally, avoids the cold, clinical feel of standard pharmacy lighting, and keeps attention on the product rather than the fixture.</p>" },
            { t: "image", img: IMG.info2, caption: "Warm 3000K lighting over a shelf display." }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Shelf talkers and wayfinding</h2><p>Shelf talkers call out a benefit area (such as sleep or digestive support) in a single short phrase, never a treatment claim. Wayfinding signage uses the same icon set as our packaging so shoppers can move from aisle signage to shelf to bottle without any visual gaps.</p>" },
            { t: "image", img: IMG.info3, caption: "A category wayfinding sign above a shelf section." },
            { t: "text", html: '<p>See <a href="/brand-in-space/communication">In-Store Communication</a> for the full signage system.</p>' }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Keep exploring</h2>" },
            {
              t: "cards",
              items: [
                { title: "Form", text: "The shapes, modules and materials every fixture is built from.", link: { href: "/brand-in-space/form", label: "Go to Form" } },
                { title: "Atmosphere", text: "Lighting, scent-free planting and acoustic comfort guidance.", link: { href: "/brand-in-space/atmosphere", label: "Go to Atmosphere" } },
                { title: "Cases", text: "Fictional but representative examples of the brand in retail and trade-show spaces.", link: { href: "/brand-in-space/cases", label: "Go to Cases" } }
              ]
            }
          ]
        }
      ]
    },
    {
      source: "https://styleguide.audi.com/document/1814#/-/form",
      path: "/brand-in-space/form",
      title: "Form",
      description: "The modular fixture shapes and materials used across shelf, pharmacy, pop-up and trade-show spaces.",
      hero: IMG.info1,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>The shape of the brand in physical space</h2><p>Every Nature's Bounty fixture, from a single shelf strip to a full trade-show booth, is built from the same small set of modular forms. Rounded edges, a light oak frame and a matte Deep Green base repeat at every scale, so a pharmacy display and a trade-show booth are instantly recognizable as the same brand.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Core fixture modules</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.catDigestive, title: "Endcap Display", text: "A four-shelf unit with a planting shelf on top, sized for aisle endcaps." },
                { img: IMG.catHeart, title: "Shelf Strip", text: "A slim shelf-edge strip for talkers, prices and wayfinding icons." },
                { img: IMG.lifeWholeBody, title: "Pop-Up Stand", text: "A single-carton stand that folds flat for wellness events and sampling." },
                { img: IMG.catImmune, title: "Trade-Show Kit", text: "A modular frame system that scales from a 3m table to a full pavilion." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Materials</h2><p>Three materials appear across every module: light oak for warmth, a matte Deep Green powder coat for structure, and botanical planting for life. Materials are never mixed with competing finishes such as high-gloss plastic or chrome.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.info1, caption: "Light oak shelf frame." },
                { img: IMG.info2, caption: "Matte Deep Green base unit." },
                { img: IMG.info3, caption: "Botanical planting shelf." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Fixture accent colors</h2><p>Small accent details &mdash; shelf-edge trim, sign frames, planting liners &mdash; use the same core palette as every other brand touchpoint.</p>" },
            { t: "colors", items: [COLORS.deepGreen, COLORS.lime, COLORS.sage] }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Assembly</h2><p>Fixtures are designed for quick, tool-light assembly by store or event staff.</p>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: "Keep the planting shelf watered or use the specified faux planting." },
                { kind: "do", color: COLORS.lime, text: "Align shelf talkers to the printed guide marks on the shelf edge." },
                { kind: "dont", color: COLORS.charcoal, text: "Substitute a different wood tone or finish for the light oak frame." },
                { kind: "dont", color: COLORS.white, text: "Leave shelves empty of planting or signage at point of sale." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Signage frames</h2><p>Sign frames clip onto any module and hold a standard letter-size insert, keeping messaging changeable without replacing the fixture.</p>" },
            { t: "image", img: IMG.billboardMagnesium, caption: "A signage frame holding a benefit-area header card." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Signage artwork downloads</h2><p>Use these files when producing shelf-edge and sign-frame artwork for approved fixtures.</p>" },
            {
              t: "downloads",
              items: [
                { file: FILES.logoGreenSvg, text: "Logo for light backgrounds and light oak frames." },
                { file: FILES.logoCreamSvg, text: "Logo for dark, matte Deep Green panels." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Common questions</h2>" },
            {
              t: "accordion",
              items: [
                { title: "Can a module be resized for a narrow aisle?", html: "<p>Shelf depth can be reduced, but the frame profile, corner radius and finish must stay the same.</p>" },
                { title: "What if the venue requires fire-rated materials?", html: "<p>Use the fire-rated oak laminate and faux planting variants; contact your retail partner lead for the specification sheet.</p>" },
                { title: "Can planting be swapped for a seasonal look?", html: "<p>Yes, as long as the plant form stays low and green so it does not block shelf-edge signage.</p>" }
              ]
            }
          ]
        }
      ]
    },
    {
      source: "https://styleguide.audi.com/document/1814#/-/atmosphere",
      path: "/brand-in-space/atmosphere",
      title: "Atmosphere",
      description: "Lighting, planting and sensory guidance that make Nature\u2019s Bounty spaces feel calm and natural.",
      hero: IMG.lifeSleep,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>An atmosphere that feels like wellness</h2><p>Form gives the brand its shape; atmosphere gives it its feeling. Lighting, materials and quiet sensory details work together so a shopper feels calmer the moment they step up to a Nature\u2019s Bounty display, whether that\u2019s a pharmacy counter or a trade-show booth.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>The elements of atmosphere</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.info2, title: "Lighting", text: "Warm 3000K light across every fixture, with no harsh or flickering fixtures permitted." },
                { img: IMG.info1, title: "Materials", text: "Light oak and matte Deep Green, kept free of dust, sticker residue or visible damage." },
                { img: IMG.info3, title: "Planting", text: "Low, green botanical planting on display shelves, maintained or replaced with the approved faux variant." },
                { img: IMG.lifeWholeBody, title: "Sound & Comfort", text: "Ambient, low-volume background sound only where permitted, and enough aisle space to browse comfortably." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Lighting in practice</h2><p>3000K lighting should wash the full fixture evenly, with no cool-white spotlights mixed in.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.info2, caption: "Even, warm wash across a shelf endcap." },
                { img: IMG.billboardVitaminC, caption: "A sign frame lit from above at 3000K." },
                { img: IMG.catImmune, caption: "A trade-show booth under warm ambient lighting." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Lighting dos and don\u2019ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.cream, text: "Use 3000K warm white fixtures throughout." },
                { kind: "do", color: COLORS.sage, text: "Light planting gently from above so it reads as fresh, not faded." },
                { kind: "dont", color: COLORS.charcoal, text: "Mix cool-white or blue-tinted lighting into a Nature\u2019s Bounty space." },
                { kind: "dont", color: COLORS.white, text: "Point spotlights directly at shoppers\u2019 eye level." }
              ]
            }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Planting and upkeep</h2><p>Botanical planting is a signature detail, not decoration to be ignored once installed. A wilted or dusty plant undercuts the same trust the brand is built on.</p>" },
            { t: "image", img: IMG.lifeDigestive, caption: "A healthy planting shelf above a product display." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Frequently asked</h2>" },
            {
              t: "accordion",
              items: [
                { title: "Can a store use its own house lighting instead of 3000K fixtures?", html: "<p>No. Where house lighting can\u2019t be changed, add the approved 3000K fixture lighting on top of the display itself.</p>" },
                { title: "Is scent or fragrance part of the atmosphere guidance?", html: "<p>No scent is applied to displays; the goal is a clean, neutral, fragrance-free space.</p>" },
                { title: "What if planting is not allowed by the venue?", html: "<p>Use the approved faux botanical insert, which is sized to match the real planting shelf.</p>" }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Putting it together</h2><p>Lighting, planting and quiet materials combine differently in a pharmacy display than in a trade-show booth, but the feeling should always be the same.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.catHeart, caption: "A pharmacy sidecap display with warm lighting and planting." },
                { img: IMG.lifeWholeBody, caption: "A pop-up wellness stand at a community event." }
              ]
            },
            { t: "text", html: '<p>Next, see how we communicate in these spaces in <a href="/brand-in-space/communication">In-Store Communication</a>.</p>' }
          ]
        }
      ]
    },
    {
      source: "https://styleguide.audi.com/document/1814#/-/communication",
      path: "/brand-in-space/communication",
      title: "In-Store Communication",
      description: "Shelf talkers, wayfinding signage and messaging rules for Nature\u2019s Bounty retail and event spaces.",
      hero: IMG.info3,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Saying the right thing, in the right place</h2><p>In-store communication covers everything printed or displayed on a fixture: shelf talkers, wayfinding signage, header cards and sampling-table messaging. It should always help a shopper decide faster, never pressure or overstate what a product does.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Shelf talkers</h2><p>A shelf talker calls out one benefit area in a short phrase (for example, \u201CSupport your sleep routine\u201D), paired with the category icon. It never claims a product treats or cures a condition.</p>" },
            { t: "image", img: IMG.lifeSleep, caption: "A shelf talker on a sleep-support shelf edge." }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Wayfinding signage</h2><p>Wayfinding signage uses the same icon and color-coding system as packaging, so a shopper can move from an aisle sign to a shelf to a bottle without re-learning the system each time.</p>" },
            { t: "image", img: IMG.info3, caption: "A category wayfinding sign above an aisle." },
            {
              t: "accordion",
              items: [
                { title: "Can wayfinding signage combine two categories on one sign?", html: "<p>Yes, when shelf space is limited, but each category keeps its own icon and color block rather than blending them.</p>" },
                { title: "Who approves new wayfinding copy?", html: '<p>All new signage copy is reviewed through the retail partner approval process; see <a href="/retail-partners/retail-partners">Retail Partners</a>.</p>' }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Messaging rules</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: "Describe a benefit area in general wellness language." },
                { kind: "do", color: COLORS.lime, text: "Pair claims with the approved supplement disclaimer where required." },
                { kind: "dont", color: COLORS.charcoal, text: "State or imply that a product treats, cures or prevents any disease." },
                { kind: "dont", color: COLORS.white, text: "Use urgency language such as limited stock claims that aren\u2019t true." }
              ]
            }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Pharmacy counter signage</h2><p>Counter signage near a pharmacy keeps copy especially short and calm, since shoppers here are often making a quick, considered decision.</p>" },
            { t: "image", img: IMG.catHeart, caption: "Counter signage next to a pharmacy register." },
            { t: "text", html: '<p>See <a href="/brand-in-space/atmosphere">Atmosphere</a> for the lighting that pairs with this signage.</p>' },
            {
              t: "accordion",
              items: [
                { title: "Can counter signage include a price?", html: "<p>Yes, prices can appear on counter signage; they follow the retailer\u2019s own pricing format.</p>" }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Keep in mind</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.sage, text: "Keep every claim consistent with the approved packaging copy." },
                { kind: "dont", color: COLORS.charcoal, text: "Introduce a new health claim in-store that doesn\u2019t appear on the product label." }
              ]
            }
          ]
        }
      ]
    },
    {
      source: "https://styleguide.audi.com/document/1814#/-/cases",
      path: "/brand-in-space/cases",
      title: "Cases",
      description: "Illustrative, fictional examples of the Nature\u2019s Bounty brand built out in retail and trade-show spaces.",
      hero: IMG.catImmune,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Case studies: the brand in the wild</h2><p>The examples below are illustrative composites built to show how form, atmosphere and communication guidance come together. They are not records of a specific retailer\u2019s results.</p>" }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Example: a regional pharmacy chain shelf refresh</h2><p>A regional pharmacy chain refreshed its wellness aisle using the full endcap module, warm 3000K lighting and planting shelves. Shelf talkers called out benefit areas by category instead of individual products.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.catDigestive, caption: "Refreshed digestive health endcap." },
                { img: IMG.catHeart, caption: "Heart health shelf strip with talkers." },
                { img: IMG.lifeDigestive, caption: "Planting shelf above the display." }
              ]
            },
            {
              t: "accordion",
              items: [
                { title: "What changed", html: "<p>The aisle moved from mixed-brand signage to a single consistent wayfinding system across every category.</p>" },
                { title: "What we learned", html: "<p>Shoppers found it easier to locate a benefit area when the icon system matched the packaging they already recognized.</p>" }
              ]
            }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Example: a downtown wellness pop-up</h2><p>A weekend wellness pop-up used the folding pop-up stand and sampling table to introduce the brand to a new neighborhood, pairing a short talk on daily wellness habits with product sampling.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.lifeWholeBody, caption: "The pop-up stand set up for the weekend event." },
                { img: IMG.testimonial1, caption: "A visitor speaking with a brand ambassador." }
              ]
            },
            {
              t: "accordion",
              items: [
                { title: "Setup time", html: "<p>The stand assembled in under an hour with two people and no tools.</p>" },
                { title: "Follow-up", html: "<p>Visitors were invited to continue learning through the brand\u2019s regular wellness content, with no on-the-spot health claims made.</p>" }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Example: a national trade-show booth</h2><p>A larger modular booth used the trade-show kit at full scale, combining shelf-strip product walls with a lounge area for longer conversations with attendees.</p>" },
            {
              t: "carousel",
              slides: [
                { img: IMG.catImmune, caption: "The full-scale modular booth frame." },
                { img: IMG.billboardGummies, caption: "A product wall inside the booth." },
                { img: IMG.testimonial2, caption: "A conversation area within the booth." }
              ]
            },
            {
              t: "accordion",
              items: [
                { title: "Scale", html: "<p>The same frame system used for a single shelf strip scaled up to a full booth without changing finishes.</p>" },
                { title: "Staffing", html: "<p>Staff used the approved messaging guidance from In-Store Communication for every conversation.</p>" }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>More on brand in space</h2>" },
            {
              t: "cards",
              items: [
                { title: "Form", text: "The fixture modules behind every case above.", link: { href: "/brand-in-space/form", label: "Go to Form" } },
                { title: "Atmosphere", text: "The lighting and planting guidance used in each example.", link: { href: "/brand-in-space/atmosphere", label: "Go to Atmosphere" } },
                { title: "In-Store Communication", text: "The signage and messaging rules that shaped these spaces.", link: { href: "/brand-in-space/communication", label: "Go to In-Store Communication" } }
              ]
            }
          ]
        }
      ]
    },
    {
      source: "https://styleguide.audi.com/document/1815#/-/motorsport",
      path: "/sponsorship/partnerships",
      title: "Partnerships",
      description: "How Nature\u2019s Bounty sponsors wellness and fitness events, and the rules for showing our logo there.",
      hero: IMG.lifeWholeBody,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Partnering with wellness and fitness events</h2><p>Nature\u2019s Bounty sponsors community fun runs, fitness festivals, yoga and wellness retreats, and charity health walks. Sponsorship puts the brand alongside moments when people are actively taking care of themselves, which is exactly where we want to be.</p>" },
            {
              t: "downloads",
              items: [
                { file: FILES.logoGreenSvg, text: "Primary sponsor logo for light event materials." },
                { file: FILES.logoCreamSvg, text: "Sponsor logo for dark backgrounds and banners." }
              ]
            },
            { t: "text", html: '<p>Every sponsorship is approved individually; see <a href="/retail-partners/retail-partners">Retail Partners</a> for the general approval process.</p>' }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Eligible event types</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.lifeWholeBody, title: "Community Fun Runs", text: "Local and regional 5K and 10K runs with a wellness or charity focus." },
                { img: IMG.lifeSkin, title: "Fitness Festivals", text: "Multi-activity outdoor festivals combining movement, classes and wellness talks." },
                { img: IMG.lifeSleep, title: "Yoga & Wellness Retreats", text: "Smaller, focused retreats centered on rest, recovery and mindful movement." },
                { img: IMG.lifeWomen, title: "Charity Health Walks", text: "Walks raising funds or awareness for health-related causes." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Logo presence rules</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: "Keep the logo a consistent, legible size across banners, shirts and signage." },
                { kind: "do", color: COLORS.lime, text: "Give the logo clear space equal to the height of the wordmark on every side." },
                { kind: "dont", color: COLORS.charcoal, text: "Place the logo over busy photography or competing sponsor marks." },
                { kind: "dont", color: COLORS.white, text: "Stretch, recolor or add effects to the logo for an event theme." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: '<p>Looking for grassroots sampling and community events instead of larger sponsorships? See <a href="/sponsorship/community-events">Community Events</a>.</p>' }
          ]
        }
      ]
    },
    {
      source: "https://styleguide.audi.com/document/1815#/-/customer-racing",
      path: "/sponsorship/community-events",
      title: "Community Events",
      description: "Guidelines for community runs, health fairs and sampling events carrying the Nature\u2019s Bounty brand.",
      hero: IMG.testimonial1,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Community events</h2><p>Beyond larger sponsorships, Nature\u2019s Bounty shows up at smaller, local community runs, health fairs and sampling events. These moments are often the first time someone meets the brand in person, so the same calm, trustworthy tone applies at a folding table as it does on a shelf.</p>" },
            {
              t: "downloads",
              items: [
                { file: FILES.logoGreenSvg, text: "Event banner and table-cloth logo artwork." },
                { file: FILES.trustedBannerPng, text: "Trusted quality banner for sampling tables." }
              ]
            }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Event types</h2>" },
            {
              t: "cards",
              items: [
                { img: IMG.lifeWholeBody, title: "Community Fun Runs", text: "Supporting local runs with hydration-station branding and sampling." },
                { img: IMG.catHeart, title: "Health Fairs", text: "Educational tables at community and workplace health fairs." },
                { img: IMG.lifeSkin, title: "Sampling Events", text: "Short, staffed sampling sessions at retail partner locations." },
                { img: IMG.lifeWomen, title: "Campus Wellness Days", text: "Wellness-themed days at colleges and workplaces." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "media", img: IMG.lifeWholeBody, html: '<h3>Sampling table setup</h3><p>Sampling tables use the pop-up stand from <a href="/brand-in-space/form">Form</a>, a trusted-quality banner, and single-serving samples only. Staff speak to general wellness habits, never to treating or curing a condition.</p>', reverse: false }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Sampling do\u2019s and don\u2019ts</h2>" },
            {
              t: "do-dont",
              items: [
                { kind: "do", color: COLORS.deepGreen, text: "Offer samples with the product\u2019s label and serving guidance visible." },
                { kind: "dont", color: COLORS.charcoal, text: "Make a personal health recommendation in place of label guidance." }
              ]
            }
          ]
        }
      ]
    },
    {
      source: "https://styleguide.audi.com/document/1816#/-/dealer-facility",
      path: "/retail-partners/retail-partners",
      title: "Retail Partners",
      description: "How retail partners get access to Nature\u2019s Bounty brand assets and get in-store materials approved.",
      hero: IMG.aboutSplit,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>Working with our retail partners</h2><p>Retail partners &mdash; pharmacies, grocery and specialty wellness retailers &mdash; are given direct access to Nature\u2019s Bounty brand assets so in-store materials stay consistent with everything else carrying our name.</p>" }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>Getting brand assets</h2><p>Approved retail partners can download logo files, the trusted-quality banner and sample packshots directly for use in approved in-store and local marketing materials.</p>" },
            {
              t: "downloads",
              items: [
                { file: FILES.logoGreenSvg, text: "Logo for light in-store materials." },
                { file: FILES.logoCreamSvg, text: "Logo for dark in-store materials." },
                { file: FILES.trustedBannerPng, text: "Trusted quality banner for shelf and counter use." },
                { file: FILES.packshotSample, text: "Sample product packshot for layout reference." }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Approval process</h2>" },
            {
              t: "table",
              head: ["Step", "What happens"],
              rows: [
                ["1. Request access", "Retail partner contact requests brand asset access through their account manager."],
                ["2. Submit layout", "Partner submits the planned signage, shelf or sampling-table layout for review."],
                ["3. Brand review", "Layout is checked against Form, Atmosphere and In-Store Communication guidance."],
                ["4. Approved for use", "Approved layouts may be produced and installed; unapproved claims are flagged for revision."]
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Related guidance</h2>" },
            {
              t: "cards",
              items: [
                { title: "Form", text: "The fixture shapes retail partners can order or build to.", link: { href: "/brand-in-space/form", label: "Go to Form" } },
                { title: "In-Store Communication", text: "Signage and messaging rules that every approved layout follows.", link: { href: "/brand-in-space/communication", label: "Go to In-Store Communication" } },
                { title: "Partnerships", text: "Sponsorship guidance for events hosted with a retail partner.", link: { href: "/sponsorship/partnerships", label: "Go to Partnerships" } }
              ]
            }
          ]
        }
      ]
    },
    {
      source: "https://styleguide.audi.com/document/2716#/-/updates",
      path: "/updates/updates",
      title: "Updates",
      description: "A running changelog of what\u2019s new across the Nature\u2019s Bounty brand portal.",
      hero: IMG.info2,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>2026</h2>" },
            {
              t: "accordion",
              items: [
                { title: "November 2026 \u2013 New packaging guidelines", html: '<p>Updated label hierarchy and claims guidance. See <a href="/communication-media/packaging">Packaging</a>.</p>' },
                { title: "September 2026 \u2013 Brand in Space section added", html: '<p>New guidance for retail shelf, pharmacy, pop-up and trade-show spaces. See <a href="/brand-in-space/introduction">Brand in Space: Introduction</a>.</p>' },
                { title: "July 2026 \u2013 Color system refresh", html: '<p>Deep Green and Vitality Lime moved to the front of the palette, with Sage and Linen as supporting tones. See <a href="/basics/colors">Colors</a>.</p>' },
                { title: "May 2026 \u2013 Sponsorship guidance published", html: '<p>New rules for event sponsorships and community events. See <a href="/sponsorship/partnerships">Partnerships</a> and <a href="/sponsorship/community-events">Community Events</a>.</p>' },
                { title: "February 2026 \u2013 Retail partner approval process launched", html: '<p>A single approval flow for retail partner brand asset access. See <a href="/retail-partners/retail-partners">Retail Partners</a>.</p>' }
              ]
            }
          ]
        },
        {
          style: "linen",
          blocks: [
            { t: "text", html: "<h2>2025</h2>" },
            {
              t: "accordion",
              items: [
                { title: "November 2025 \u2013 Tone of voice guidance expanded", html: '<p>Added more worked examples for digital and in-store copy. See <a href="/basics/tone-of-voice">Tone of Voice</a>.</p>' },
                { title: "August 2025 \u2013 Typography update", html: '<p>Refined headline and body weights for better readability at small sizes. See <a href="/basics/typography">Typography</a>.</p>' },
                { title: "April 2025 \u2013 Imagery guidelines revised", html: '<p>New direction for lifestyle and product photography. See <a href="/basics/imagery">Imagery</a>.</p>' }
              ]
            }
          ]
        }
      ]
    },
    {
      source: "https://styleguide.audi.com/document/4196#/-/faq",
      path: "/faq/faq",
      title: "FAQ",
      description: "Answers to common questions about using the Nature\u2019s Bounty brand across logo, assets and approvals.",
      hero: IMG.aboutPage,
      sections: [
        {
          blocks: [
            { t: "text", html: "<h2>General</h2>" },
            {
              t: "accordion",
              items: [
                { title: "Who is this portal for?", html: "<p>Anyone creating something that carries the Nature\u2019s Bounty name: internal teams, agencies, retail partners and event partners.</p>" },
                { title: "Where do I start?", html: '<p>Start with <a href="/basics/logo">Logo</a> and <a href="/basics/colors">Colors</a>, then move to the section most relevant to what you\u2019re building.</p>' },
                { title: "How often is the portal updated?", html: '<p>New guidance is added as it\u2019s finalized; check <a href="/updates/updates">Updates</a> for the latest changes.</p>' }
              ]
            }
          ]
        },
        {
          style: "sage",
          blocks: [
            { t: "text", html: "<h2>Logo & Assets</h2>" },
            {
              t: "accordion",
              items: [
                { title: "Where do I download the logo?", html: '<p>Approved logo files are available on <a href="/basics/logo">Logo</a> and, for retail partners, on <a href="/retail-partners/retail-partners">Retail Partners</a>.</p>' },
                { title: "Can I recolor the logo?", html: "<p>No. Use only the provided Deep Green or Cream versions; recoloring is never permitted.</p>" },
                { title: "Can I use brand photography from the website?", html: '<p>Only images provided through this portal or an approved asset library may be used; see <a href="/basics/imagery">Imagery</a>.</p>' }
              ]
            }
          ]
        },
        {
          blocks: [
            { t: "text", html: "<h2>Approvals</h2>" },
            {
              t: "accordion",
              items: [
                { title: "Does every piece of marketing need approval?", html: '<p>Anything produced by a retail or event partner goes through the review process on <a href="/retail-partners/retail-partners">Retail Partners</a>; internal teams follow their own creative review.</p>' },
                { title: "How long does approval take?", html: "<p>Most layout reviews are completed within a few business days once a complete layout is submitted.</p>" },
                { title: "What if my layout includes a health claim?", html: "<p>Any wording suggesting a product treats, cures or prevents a condition will be flagged and must be revised before approval.</p>" }
              ]
            }
          ]
        }
      ]
    }
  ];

  // tools/importer/nb-content/nav-data.js
  var nav_data_default = [
    {
      "key": "brand-appearance",
      "name": "Brand Appearance",
      "pages": [
        {
          "path": "/brand-appearance/brand-essence",
          "title": "Brand Essence",
          "source": "https://styleguide.audi.com/document/2307#/-/progressive-premium"
        }
      ]
    },
    {
      "key": "basics",
      "name": "Basics",
      "pages": [
        {
          "path": "/basics/logo",
          "title": "Logo",
          "source": "https://styleguide.audi.com/document/1811#/-/rings"
        },
        {
          "path": "/basics/brand-claim",
          "title": "Brand Claim",
          "source": "https://styleguide.audi.com/document/1811#/-/brand-claim"
        },
        {
          "path": "/basics/colors",
          "title": "Colors",
          "source": "https://styleguide.audi.com/document/1811#/-/colours"
        },
        {
          "path": "/basics/typography",
          "title": "Typography",
          "source": "https://styleguide.audi.com/document/1811#/-/typography"
        },
        {
          "path": "/basics/layout-structure",
          "title": "Layout Structure",
          "source": "https://styleguide.audi.com/document/1811#/-/layout-structure"
        },
        {
          "path": "/basics/imagery",
          "title": "Imagery",
          "source": "https://styleguide.audi.com/document/1811#/-/imagery"
        },
        {
          "path": "/basics/illustration",
          "title": "Illustration",
          "source": "https://styleguide.audi.com/document/1811#/-/illustration"
        },
        {
          "path": "/basics/icons",
          "title": "Icons",
          "source": "https://styleguide.audi.com/document/1811#/-/icons"
        },
        {
          "path": "/basics/animation",
          "title": "Animation",
          "source": "https://styleguide.audi.com/document/1811#/-/animation"
        },
        {
          "path": "/basics/tone-of-voice",
          "title": "Tone of Voice",
          "source": "https://styleguide.audi.com/document/1811#/-/tone-of-voice"
        },
        {
          "path": "/basics/sonic-identity",
          "title": "Sonic Identity",
          "source": "https://styleguide.audi.com/document/1811#/-/sound"
        }
      ]
    },
    {
      "key": "communication-media",
      "name": "Communication Media",
      "pages": [
        {
          "path": "/communication-media/advertisements",
          "title": "Advertisements",
          "source": "https://styleguide.audi.com/document/1323#/-/advertisements"
        },
        {
          "path": "/communication-media/print-literature",
          "title": "Print & Literature",
          "source": "https://styleguide.audi.com/document/1323#/-/literature"
        },
        {
          "path": "/communication-media/online-banners",
          "title": "Online Banners",
          "source": "https://styleguide.audi.com/document/1323#/-/online-banners"
        },
        {
          "path": "/communication-media/retailer-advertising",
          "title": "Retailer Advertising",
          "source": "https://styleguide.audi.com/document/1323#/-/dealer-advertisement"
        },
        {
          "path": "/communication-media/newsletter",
          "title": "Newsletter",
          "source": "https://styleguide.audi.com/document/1323#/-/newsletter"
        },
        {
          "path": "/communication-media/introduction",
          "title": "Introduction",
          "source": "https://styleguide.audi.com/document/1323#/-/introduction"
        },
        {
          "path": "/communication-media/audio-ads",
          "title": "Audio Ads",
          "source": "https://styleguide.audi.com/document/1323#/-/radio-commercials"
        },
        {
          "path": "/communication-media/facebook",
          "title": "Facebook",
          "source": "https://styleguide.audi.com/document/1323#/-/facebook"
        },
        {
          "path": "/communication-media/instagram",
          "title": "Instagram",
          "source": "https://styleguide.audi.com/document/1323#/-/instagram"
        },
        {
          "path": "/communication-media/linkedin",
          "title": "LinkedIn",
          "source": "https://styleguide.audi.com/document/1323#/-/linkedin"
        },
        {
          "path": "/communication-media/x",
          "title": "X",
          "source": "https://styleguide.audi.com/document/1323#/-/x"
        },
        {
          "path": "/communication-media/youtube",
          "title": "YouTube",
          "source": "https://styleguide.audi.com/document/1323#/-/youtube"
        },
        {
          "path": "/communication-media/badges-seals",
          "title": "Badges & Seals",
          "source": "https://styleguide.audi.com/document/1323#/-/badge"
        },
        {
          "path": "/communication-media/campaign-imagery",
          "title": "Campaign Imagery",
          "source": "https://styleguide.audi.com/document/1323#/-/imagery"
        },
        {
          "path": "/communication-media/packaging",
          "title": "Packaging",
          "source": "https://styleguide.audi.com/document/1323#/-/car-sound"
        },
        {
          "path": "/communication-media/responsible-marketing",
          "title": "Responsible Marketing",
          "source": "https://styleguide.audi.com/document/1323#/-/responsible-marketing"
        },
        {
          "path": "/communication-media/ai-label",
          "title": "AI Label",
          "source": "https://styleguide.audi.com/document/1323#/-/ai-label"
        }
      ]
    },
    {
      "key": "corporate-branding",
      "name": "Corporate Branding",
      "pages": [
        {
          "path": "/corporate-branding/wordmarks",
          "title": "Wordmarks & Sub-brands",
          "source": "https://styleguide.audi.com/document/1812#/-/wordmarks"
        },
        {
          "path": "/corporate-branding/fleet-branding",
          "title": "Fleet Branding",
          "source": "https://styleguide.audi.com/document/1812#/-/vehicle-lettering"
        },
        {
          "path": "/corporate-branding/apparel",
          "title": "Apparel & Merchandise",
          "source": "https://styleguide.audi.com/document/1812#/-/textiles"
        }
      ]
    },
    {
      "key": "motion-pictures",
      "name": "Motion Pictures",
      "pages": [
        {
          "path": "/motion-pictures/motion-branding",
          "title": "Motion Branding",
          "source": "https://styleguide.audi.com/document/1813#/-/motion-branding"
        },
        {
          "path": "/motion-pictures/explainer-videos",
          "title": "Explainer Videos",
          "source": "https://styleguide.audi.com/document/1813#/-/explanatory-films"
        },
        {
          "path": "/motion-pictures/animated-typography",
          "title": "Animated Typography",
          "source": "https://styleguide.audi.com/document/1813#/-/animated-typography"
        }
      ]
    },
    {
      "key": "co-branding",
      "name": "Co-Branding",
      "pages": [
        {
          "path": "/co-branding/introduction",
          "title": "Introduction",
          "source": "https://styleguide.audi.com/document/2302#/-/introduction"
        },
        {
          "path": "/co-branding/endorsement",
          "title": "Endorsement (Our Channels)",
          "source": "https://styleguide.audi.com/document/2302#/-/endorsement"
        },
        {
          "path": "/co-branding/co-communication",
          "title": "Co-Communication (Our Channels)",
          "source": "https://styleguide.audi.com/document/2302#/-/co-communication"
        },
        {
          "path": "/co-branding/partner-endorsement",
          "title": "Endorsement (Partner Channels)",
          "source": "https://styleguide.audi.com/document/2302#/-/endorsement-1"
        },
        {
          "path": "/co-branding/partner-co-communication",
          "title": "Co-Communication (Partner Channels)",
          "source": "https://styleguide.audi.com/document/2302#/-/co-communication-1"
        }
      ]
    },
    {
      "key": "brand-in-space",
      "name": "Brand in Space",
      "pages": [
        {
          "path": "/brand-in-space/introduction",
          "title": "Introduction",
          "source": "https://styleguide.audi.com/document/1814#/-/introduction"
        },
        {
          "path": "/brand-in-space/form",
          "title": "Form",
          "source": "https://styleguide.audi.com/document/1814#/-/form"
        },
        {
          "path": "/brand-in-space/atmosphere",
          "title": "Atmosphere",
          "source": "https://styleguide.audi.com/document/1814#/-/atmosphere"
        },
        {
          "path": "/brand-in-space/communication",
          "title": "In-Store Communication",
          "source": "https://styleguide.audi.com/document/1814#/-/communication"
        },
        {
          "path": "/brand-in-space/cases",
          "title": "Cases",
          "source": "https://styleguide.audi.com/document/1814#/-/cases"
        }
      ]
    },
    {
      "key": "sponsorship",
      "name": "Sponsorship",
      "pages": [
        {
          "path": "/sponsorship/partnerships",
          "title": "Partnerships",
          "source": "https://styleguide.audi.com/document/1815#/-/motorsport"
        },
        {
          "path": "/sponsorship/community-events",
          "title": "Community Events",
          "source": "https://styleguide.audi.com/document/1815#/-/customer-racing"
        }
      ]
    },
    {
      "key": "retail-partners",
      "name": "Retail Partners",
      "pages": [
        {
          "path": "/retail-partners/retail-partners",
          "title": "Retail Partners",
          "source": "https://styleguide.audi.com/document/1816#/-/dealer-facility"
        }
      ]
    },
    {
      "key": "updates",
      "name": "Updates",
      "pages": [
        {
          "path": "/updates/updates",
          "title": "Updates",
          "source": "https://styleguide.audi.com/document/2716#/-/updates"
        }
      ]
    },
    {
      "key": "faq",
      "name": "FAQ",
      "pages": [
        {
          "path": "/faq/faq",
          "title": "FAQ",
          "source": "https://styleguide.audi.com/document/4196#/-/faq"
        }
      ]
    }
  ];

  // tools/importer/import.js
  var PAGES = [...home_default, ...basics_default, ...communication_media_1_default, ...communication_media_2_default, ...branding_motion_cobranding_default, ...space_partners_support_default];
  var SUPPORT_HTML = '<h2>Your brand support</h2><p>Questions about using the Nature\u2019s Bounty brand, or need a file that isn\u2019t here? The brand team reviews every request.</p><p><strong><a href="/faq/faq">Contact the brand team</a></strong></p>';
  function key(url) {
    const u = new URL(url);
    const path = u.pathname.replace(/\/index\.html$/, "/").replace(/\/$/, "");
    return `${u.origin}${path}${u.hash}`;
  }
  var BY_SOURCE = new Map(PAGES.map((p) => [key(p.source), p]));
  function el(document, html) {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div;
  }
  function frag(document, html) {
    const t = document.createElement("template");
    t.innerHTML = html;
    return t.content;
  }
  function imgSrc(src) {
    return /\.svg($|\?)/.test(src) ? src : `${src}?width=1600`;
  }
  function img(document, asset) {
    const image = document.createElement("img");
    image.src = imgSrc(asset.src);
    image.alt = asset.alt || "";
    return image;
  }
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function block(document, name, cells) {
    return WebImporter.Blocks.createBlock(document, { name, cells });
  }
  function renderBlock(document, b) {
    switch (b.t) {
      case "text":
        return frag(document, b.html);
      case "image": {
        const f = document.createDocumentFragment();
        const p = document.createElement("p");
        p.append(img(document, b.img));
        f.append(p);
        if (b.caption) f.append(frag(document, `<p><em>${escapeHtml(b.caption)}</em></p>`));
        return f;
      }
      case "cards":
        return block(document, "Cards", b.items.map((i) => {
          const body = el(document, `<h3>${escapeHtml(i.title)}</h3><p>${escapeHtml(i.text)}</p>` + (i.link ? `<p><a href="${i.link.href}">${escapeHtml(i.link.label)}</a></p>` : ""));
          return i.img ? [img(document, i.img), body] : [body];
        }));
      case "media": {
        const image = img(document, b.img);
        const text = el(document, b.html);
        return block(document, "Columns", [b.reverse ? [text, image] : [image, text]]);
      }
      case "do-dont":
        return block(document, "Do Dont", b.items.map((i) => [
          i.kind === "dont" ? "Don\u2019t" : "Do",
          i.img ? img(document, i.img) : i.color.hex,
          el(document, `<p>${escapeHtml(i.text)}</p>`)
        ]));
      case "accordion":
        return block(document, "Accordion", b.items.map((i) => [i.title, el(document, i.html)]));
      case "carousel":
        return block(document, "Carousel", b.slides.map((s) => [
          img(document, s.img),
          s.caption ? el(document, `<p>${escapeHtml(s.caption)}</p>`) : ""
        ]));
      case "downloads":
        return block(document, "Downloads", b.items.map((i) => [
          el(document, `<p><a href="${i.file.href}">${escapeHtml(i.file.title)}</a></p>`),
          i.text || "",
          i.file.format || ""
        ]));
      case "colors":
        return block(document, "Color Swatches", b.items.map((c) => [c.name, c.hex, c.rgb || "", c.role || ""]));
      case "video":
        return block(document, "Video", [
          [img(document, b.poster)],
          [b.caption || ""]
        ]);
      case "callout":
        return block(document, b.kind === "example" ? "Callout (example)" : "Callout", [[el(document, b.html)]]);
      case "table":
        return block(document, "Table", [b.head, ...b.rows].map((r) => r.map((c) => el(document, `<p>${c}</p>`))));
      case "type-specimen":
        return block(document, "Type Specimen", b.items.map((i) => [i.label, i.sample, String(i.weight || ""), i.size || "l"]));
      default:
        throw new Error(`Unknown content block type: ${b.t}`);
    }
  }
  function sectionMetadata(document, style) {
    return block(document, "Section Metadata", [["style", style]]);
  }
  function sectionNameFor(path) {
    const section = nav_data_default.find((s) => s.pages.some((p) => p.path === path));
    return section ? section.name : null;
  }
  function buildPage(document, page) {
    const main = document.createElement("div");
    const eyebrow = sectionNameFor(page.path);
    const heroText = el(document, `${eyebrow ? `<p>${escapeHtml(eyebrow)}</p>` : ""}<h1>${escapeHtml(page.heroTitle || page.title)}</h1>`);
    main.append(block(document, "Hero", page.hero ? [[img(document, page.hero)], [heroText]] : [[heroText]]));
    page.sections.forEach((section) => {
      main.append(document.createElement("hr"));
      section.blocks.forEach((b) => main.append(renderBlock(document, b)));
      if (section.style) main.append(sectionMetadata(document, section.style));
    });
    main.append(document.createElement("hr"));
    main.append(frag(document, SUPPORT_HTML));
    main.append(sectionMetadata(document, "green, support"));
    const meta = [
      ["Title", page.path === "/index" ? page.title : `${page.title} | Nature\u2019s Bounty Brand Portal`],
      ["Description", page.description]
    ];
    if (page.hero) meta.push(["Image", img(document, page.hero)]);
    main.append(block(document, "Metadata", meta));
    return main;
  }
  function buildNav(document) {
    const nav = document.createElement("div");
    nav.append(frag(document, '<p><a href="/">Nature\u2019s Bounty Brand Portal</a></p>'));
    nav.append(document.createElement("hr"));
    const ul = document.createElement("ul");
    nav_data_default.forEach((section) => {
      const li = document.createElement("li");
      if (section.pages.length === 1) {
        li.innerHTML = `<a href="${section.pages[0].path}">${escapeHtml(section.name)}</a>`;
      } else {
        li.innerHTML = `${escapeHtml(section.name)}<ul>${section.pages.map((p) => `<li><a href="${p.path}">${escapeHtml(p.title)}</a></li>`).join("")}</ul>`;
      }
      ul.append(li);
    });
    nav.append(ul);
    nav.append(document.createElement("hr"));
    nav.append(frag(document, '<p><a href="https://naturesbounty.com/">Visit naturesbounty.com</a></p>'));
    return nav;
  }
  function buildFooter(document) {
    const footer = document.createElement("div");
    footer.append(frag(document, '<p><a href="/">Nature\u2019s Bounty</a></p><p>The single, living source for creating with the Nature\u2019s Bounty brand.</p>'));
    footer.append(document.createElement("hr"));
    footer.append(frag(document, '<ul><li><a href="/faq/faq">FAQ</a></li><li><a href="/updates/updates">Updates</a></li><li><a href="https://naturesbounty.com/pages/contact-us">Contact</a></li><li><a href="https://naturesbounty.com/pages/privacy-policy">Privacy Policy</a></li><li><a href="https://naturesbounty.com/pages/terms-of-use">Terms of Use</a></li></ul>'));
    footer.append(document.createElement("hr"));
    footer.append(frag(document, `<p>\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} Nature\u2019s Bounty. All rights reserved.</p>`));
    return footer;
  }
  var import_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const sourceUrl = params.originalURL || url;
      const page = BY_SOURCE.get(key(sourceUrl));
      if (!page) throw new Error(`No Nature's Bounty content mapped for ${sourceUrl}`);
      const sourceTitle = document.title || "";
      const results = [{
        element: buildPage(document, page),
        path: page.path,
        report: { title: page.title, sourceTitle, sections: page.sections.length }
      }];
      if (page.path === "/index") {
        results.push({ element: buildNav(document), path: "/nav", report: { title: "nav" } });
        results.push({ element: buildFooter(document), path: "/footer", report: { title: "footer" } });
      }
      return results;
    }
  };
  return __toCommonJS(import_exports);
})();
