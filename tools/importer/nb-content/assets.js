/* eslint-disable */
/* Nature's Bounty brand assets (official naturesbounty.com CDN). Use keys, never raw URLs, in page files. */
const CDN = 'https://naturesbounty.com/cdn/shop';

export const IMG = {
  // logos
  logoGreen: { src: `${CDN}/files/NB-logo-dark-green.svg`, alt: "Nature's Bounty logo in Deep Green" },
  logoCream: { src: `${CDN}/files/NB-logo.svg`, alt: "Nature's Bounty logo in Cream" },
  trustedBanner: { src: `${CDN}/files/trusted-banner.png`, alt: "Nature's Bounty trusted quality banner" },

  // lifestyle / category imagery
  catDigestive: { src: `${CDN}/files/probiotic_tile_8099dafb-cd37-43c1-9de5-5b7876ab4f1d.png`, alt: 'Digestive health category tile' },
  catHeart: { src: `${CDN}/files/coq10_category_tile_bca72ec6-8b2c-4777-873a-e795728e7bf1.png`, alt: 'Heart health category tile' },
  catImmune: { src: `${CDN}/files/Mask_group-5.png`, alt: 'Immune support category image' },
  lifeWholeBody: { src: `${CDN}/files/magnesium.jpg`, alt: 'Woman stretching outdoors, whole body support' },
  lifeSkin: { src: `${CDN}/files/offer-skin.png`, alt: 'Hair, skin and nails lifestyle image' },
  lifeSleep: { src: `${CDN}/files/offer-sleep.jpg`, alt: 'Restful sleep lifestyle image' },
  lifeWomen: { src: `${CDN}/files/hair-growth.png`, alt: "Women's health lifestyle image" },
  lifeHairBlog: { src: `${CDN}/files/blog-thumbnail-hair-growth.jpg`, alt: 'Hair growth editorial image' },
  lifeDigestive: { src: `${CDN}/files/Digestive.png`, alt: 'Digestive wellness lifestyle image' },
  testimonial1: { src: `${CDN}/files/089377.webp`, alt: 'Customer testimonial portrait' },
  testimonial2: { src: `${CDN}/files/NB_UltraProbiotic10_Beauty_30Caps_IFCst-F.png`, alt: 'Probiotic 10 bottle beauty shot' },
  aboutHero: { src: `${CDN}/files/about-us_hero-desktop.png`, alt: "Nature's Bounty heritage banner" },
  aboutSplit: { src: `${CDN}/files/about-us_content-split-1.png`, alt: "Nature's Bounty quality and science" },
  aboutPage: { src: `${CDN}/files/Page24.png-2_2e564a5e-e18c-4dae-937b-06f327094b7c.png`, alt: "Nature's Bounty brand story image" },
  info1: { src: `${CDN}/files/info1.png`, alt: 'Brand infographic one' },
  info2: { src: `${CDN}/files/info2.png`, alt: 'Brand infographic two' },
  info3: { src: `${CDN}/files/info3.png`, alt: 'Brand infographic three' },

  // campaign / billboard (square)
  billboardMagnesium: { src: `${CDN}/files/AdvMagGly.png`, alt: 'Advanced Magnesium Glycinate campaign visual' },
  billboardHairGrowth: { src: `${CDN}/files/first_day_of_spring_2025-2.png`, alt: 'Hair Growth capsules spring campaign visual' },
  billboardBComplex: { src: `${CDN}/files/SupercomplexB.png`, alt: 'Super B-Complex campaign visual' },
  billboardVitaminC: { src: `${CDN}/files/Vitamin_C.png`, alt: 'Vitamin C campaign visual' },
  billboardGummies: { src: `${CDN}/files/GummiesBillboard.png`, alt: 'Advanced Hair, Skin + Nails gummies campaign visual' },

  // product packshots (portrait, white background)
  packCoq10: { src: `${CDN}/products/087139.png`, alt: 'Co Q-10 200 mg softgels bottle' },
  packImmune24: { src: `${CDN}/products/030920.png`, alt: 'Immune 24 Hour+ bottle' },
  packProbiotic10: { src: `${CDN}/files/Nature_sBountyUltraProbiotic10_IFC_30Caps_US_AWP_A24_04E_44352379_30924_074312008122_2024-02-08T21_37_20-BoxSt-F.png`, alt: 'Probiotic 10 bottle and box' },
  packSleep3: { src: `${CDN}/files/NEW_NaturesBounty_Sleep3_IFC_10mg_30Tabs_US_AWP_44360731_A24_00A_074312016233_2024-03-11T21_35_45st-F.png`, alt: 'Sleep3 tri-layer melatonin bottle' },
  packHsnGummies: { src: `${CDN}/files/NB_HSN_Adv_80ct_BeautyShot-Ang1.png`, alt: 'Advanced Hair, Skin & Nails gummies bottle' },
  packHairGrowth: { src: `${CDN}/files/NB_Hair_Growth_Beauty_30ct_IFCst-F.png`, alt: 'Hair Growth bottle' },
  packMagnesium: { src: `${CDN}/products/32502_NB_MAIN.png`, alt: 'Magnesium Glycinate bottle' },
  packSleepGummies: { src: `${CDN}/files/G074312011238_44320920_L032151NB01Bst-F.png`, alt: '10 mg Sleep gummies bottle' },
  pack5htp: { src: `${CDN}/products/005315.png`, alt: '5-HTP bottle' },
  packAcidophilus: { src: `${CDN}/products/005721.png`, alt: 'Acidophilus bottle' },
  packCharcoal: { src: `${CDN}/products/078569.png`, alt: 'Activated Charcoal bottle' },
  packActiveMind: { src: `${CDN}/products/activemindnew.png`, alt: 'Active Mind bottle' },
  packMultiGummies: { src: `${CDN}/files/074312304217_C1N1.jpg`, alt: 'Adult Multivitamin gummies bottle' },
  packMenopause: { src: `${CDN}/files/0074312016400_C1L2_44389473-min.jpg`, alt: 'Advanced Menopause Relief bottle' },
  packIntimacy: { src: `${CDN}/files/NB_Intimacy_Beauty_60ct_IFCst-F.png`, alt: 'Intimacy Booster bottle' },
};

/** Official brand colors (sampled from naturesbounty.com and the logo files). */
export const COLORS = {
  deepGreen: { name: 'Deep Green', hex: '#27463A', rgb: '39 70 58', role: 'Primary brand color. Logo, headlines, footer, text on lime.' },
  leafGreen: { name: 'Leaf Green', hex: '#5A7D54', rgb: '90 125 84', role: 'Secondary green. Supporting text, icons, illustration.' },
  lime: { name: 'Vitality Lime', hex: '#D2E38F', rgb: '210 227 143', role: 'Accent. Buttons, highlights, calls to action.' },
  sage: { name: 'Sage', hex: '#B5D7A8', rgb: '181 215 168', role: 'Soft accent. Backgrounds, badges, illustration fills.' },
  fern: { name: 'Fern', hex: '#67893C', rgb: '103 137 60', role: 'Supporting green for charts and illustration.' },
  cream: { name: 'Bounty Cream', hex: '#F1E5D4', rgb: '241 229 212', role: 'Logo on dark backgrounds, warm accents.' },
  linen: { name: 'Linen', hex: '#F8F2EB', rgb: '248 242 235', role: 'Light page and section background.' },
  charcoal: { name: 'Charcoal', hex: '#333333', rgb: '51 51 51', role: 'Body copy on light backgrounds.' },
  white: { name: 'White', hex: '#FFFFFF', rgb: '255 255 255', role: 'Base background, text on Deep Green.' },
};

/** Real downloadable files. Download items may only link to these. */
export const FILES = {
  logoGreenSvg: { href: `${CDN}/files/NB-logo-dark-green.svg`, format: 'SVG', title: "Nature's Bounty logo – Deep Green" },
  logoCreamSvg: { href: `${CDN}/files/NB-logo.svg`, format: 'SVG', title: "Nature's Bounty logo – Cream (for dark backgrounds)" },
  trustedBannerPng: { href: `${CDN}/files/trusted-banner.png`, format: 'PNG', title: 'Trusted quality banner' },
  billboardPack: { href: `${CDN}/files/AdvMagGly.png`, format: 'PNG', title: 'Campaign key visual sample' },
  packshotSample: { href: `${CDN}/products/087139.png`, format: 'PNG', title: 'Packshot sample (Co Q-10)' },
  montserrat: { href: 'https://fonts.google.com/specimen/Montserrat', format: 'Web', title: 'Montserrat (free fallback typeface)' },
};
