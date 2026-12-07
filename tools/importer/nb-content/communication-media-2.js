/* eslint-disable */
import { IMG, COLORS, FILES } from './assets.js';

export default [
  // ------------------------------------------------------------------
  // Communication Media > Facebook
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/facebook',
    path: '/communication-media/facebook',
    title: 'Facebook',
    description: "Profile, cover and post guidance for the Nature's Bounty Facebook page.",
    hero: IMG.logoCream,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Nature's Bounty on Facebook</h2><p>Facebook is where we talk with our community day to day: product questions, wellness tips and customer care. The page should always feel approachable, warm and clearly branded, even inside Facebook's fixed layout.</p>" },
          { t: 'image', img: IMG.logoCream, caption: 'Profile picture: the Cream wordmark centered on a solid Deep Green circle, following the reversed-lockup rules in Logo.' },
          { t: 'text', html: '<p>Keep the profile picture identical across every platform so the brand is instantly recognizable wherever people find us.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Cover photo</h2><p>Upload covers at 820×312px for desktop; Facebook automatically crops the center for mobile, so keep the logo and headline inside the safe zone in the middle third of the frame.</p>' },
          { t: 'image', img: IMG.lifeWholeBody, caption: "Cover photo uses a single lifestyle image with the logo kept clear of Facebook's mobile crop zone." },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Keep the logo and any text inside the central safe zone of the cover.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never place the logo near the edges, where it gets cropped on mobile.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h3>Feed posts — 1080×1080</h3><p>Square posts are the default for feed content: one product, one benefit, one clear headline.</p>' },
          { t: 'image', img: IMG.billboardMagnesium, caption: 'Square feed post at 1080×1080px, one product paired with a single benefit headline.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h3>Feed posts — 1080×1350</h3><p>Taller portrait posts earn more space in the feed and suit feature launches or longer ingredient stories.</p>' },
          { t: 'image', img: IMG.billboardVitaminC, caption: 'Portrait 1080×1350px post for feature launches, with the logo lockup placed bottom-left.' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Caption tone and hashtag</h2><p>Write captions like a knowledgeable, encouraging friend: short sentences, plain language and a clear call to action. Close every caption with <strong>#NaturesBounty</strong>.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.billboardGummies, caption: '"New day, same routine. Advanced Hair, Skin + Nails, now in your feed. #NaturesBounty"' },
              { img: IMG.lifeSkin, caption: '"Small habits add up. Here\'s what a balanced morning routine can look like. #NaturesBounty"' },
              { img: IMG.catDigestive, caption: '"Gut health, simplified. Swipe to see how our Probiotic 10 fits into a daily routine. #NaturesBounty"' },
              { img: IMG.testimonial1, caption: '"Real customer, real routine. Thank you for being part of our community. #NaturesBounty"' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Community management</h2><p>Reply to comments and messages within one business day, in the same warm tone as our captions. Thank people for feedback, answer general questions directly, and never diagnose a condition or recommend a dosage in a public comment; invite that conversation to move to customer care instead.</p>" },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'carousel',
            slides: [
              { img: IMG.lifeWomen, caption: 'Engagement post inviting followers to share their own wellness routines.' },
              { img: IMG.info1, caption: 'Educational carousel post explaining a key ingredient in plain language.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Disclosure and claims</h2><p>Never alter an approved product claim to fit a caption. See <a href="/communication-media/responsible-marketing">Responsible Marketing</a> for the required disclaimer language whenever a specific health benefit is discussed.</p>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.charcoal, text: 'Never run a paid partnership post without the Facebook branded-content tag and #ad.' },
              { kind: 'dont', color: COLORS.fern, text: 'Never answer a medical question or recommend a dosage change in the comments.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > Instagram
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/instagram',
    path: '/communication-media/instagram',
    title: 'Instagram',
    description: "Profile, feed, Stories and Reels guidance for the Nature's Bounty Instagram account.",
    hero: IMG.lifeSkin,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Nature\'s Bounty on Instagram</h2><p>Instagram is our most visual channel: warm lifestyle photography, close-up ingredient shots and short-form video that show wellness as something anyone can start today.</p>' },
          { t: 'image', img: IMG.logoCream, caption: 'Profile picture: the Cream wordmark centered on a solid Deep Green circle, identical to our other channels.' },
          { t: 'text', html: '<p>Keep the grid feeling calm and consistent: alternate lifestyle, product and educational imagery rather than posting the same type of shot back to back.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Feed posts — 1080×1080</h2><p>Square is the default feed format. Keep a single clear subject and plenty of negative space for an optional headline overlay.</p>' },
          { t: 'image', img: IMG.catHeart, caption: 'Square 1080×1080px feed post pairing a packshot with a simple supporting graphic.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Feed posts — 1080×1350</h2><p>Portrait posts take up more vertical space in the grid and suit launches, carousels and ingredient explainers.</p>' },
          { t: 'image', img: IMG.billboardHairGrowth, caption: 'Portrait 1080×1350px post used for a seasonal launch carousel.' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Stories and Reels — 1080×1920</h2><p>Vertical Stories and Reels use the full 1080×1920px frame. Keep key text inside the safe zone, clear of the top and bottom interface overlays.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.lifeSleep, caption: 'Story reminding followers to take their evening routine, logo sticker bottom-center.' },
              { img: IMG.lifeDigestive, caption: 'Reel cover introducing a 3-step morning ritual.' },
              { img: IMG.packProbiotic10, caption: 'Story highlighting a single product benefit with a swipe-up link sticker.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Caption tone and hashtag</h2><p>Captions are short, warm and conversational, with one clear idea per post. Close every caption with <strong>#NaturesBounty</strong> and keep additional hashtags limited to three or four relevant terms.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.testimonial2, caption: '"Gut health, gently. Meet the Probiotic 10 that fits right into your morning. #NaturesBounty"' },
              { img: IMG.billboardBComplex, caption: '"Afternoon dip? A B-Complex can help support steady energy. #NaturesBounty"' },
              { img: IMG.lifeHairBlog, caption: '"Progress, not perfection. Here\'s what a hair-health routine can really look like. #NaturesBounty"' },
            ],
          },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Community management</h2><p>Reply to comments and DMs within one business day, in the same warm tone as our captions. Celebrate customer stories, answer general questions directly, and move any medical or dosage question to customer care rather than answering it publicly.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Disclosure and claims</h2><p>Influencer and creator partnerships must disclose the relationship clearly, using Instagram\'s Paid Partnership label and <strong>#ad</strong> in the caption itself, not buried in a hashtag block.</p>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.charcoal, text: 'Never publish a sponsored post without the Paid Partnership label and #ad.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never let a creator alter an approved product claim in their own words.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > LinkedIn
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/linkedin',
    path: '/communication-media/linkedin',
    title: 'LinkedIn',
    description: "Profile, post and tone guidance for the Nature's Bounty LinkedIn page.",
    hero: IMG.aboutHero,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Nature's Bounty on LinkedIn</h2><p>LinkedIn is our professional voice: company news, science and sourcing stories, and recruiting. The tone stays warm but shifts slightly more informative, speaking to partners, retailers and future teammates.</p>" },
          { t: 'image', img: IMG.logoCream, caption: 'Profile picture: the Cream wordmark centered on a solid Deep Green circle, identical to our other channels.' },
          { t: 'text', html: '<p>The LinkedIn banner should pair the logo with a short, factual statement, such as the brand claim, rather than a promotional offer.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Cover banner</h2><p>Upload the banner at 1584×396px. Keep the logo and claim inside the center two-thirds of the frame so they survive LinkedIn\'s automatic crop on mobile.</p>' },
          { t: 'image', img: IMG.aboutHero, caption: 'LinkedIn banner pairing the logo lockup with the brand claim on a clean Deep Green field.' },
          { t: 'text', html: '<p>Avoid dense photography in the banner; a flat color field keeps the logo and claim legible at the small sizes LinkedIn renders them at.</p>' },
        ],
      },
      {
        blocks: [
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Keep the banner simple: logo, claim, flat Deep Green or Linen background.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never crowd the banner with product photography or small print.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h3>Company updates — 1080×1080</h3><p>Square posts cover product news, sourcing stories and science explainers.</p>' },
          { t: 'image', img: IMG.aboutSplit, caption: 'Square 1080×1080px update introducing a quality or sourcing milestone.' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Caption tone and hashtag</h2><p>Captions are clear and informative, slightly more formal than Instagram or Facebook, and still close with <strong>#NaturesBounty</strong>.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.info2, caption: '"Behind every bottle is a rigorous testing process. Here\'s how we verify quality at every step. #NaturesBounty"' },
              { img: IMG.lifeWomen, caption: '"We\'re hiring across our quality and R&D teams. Learn what it\'s like to work on wellness. #NaturesBounty"' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h3>Thought leadership — 1080×1350</h3><p>Portrait posts give room for a longer quote or data point from our science team.</p>' },
          { t: 'image', img: IMG.info3, caption: 'Portrait post sharing a sourcing or testing fact from our quality team.' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h3>Executive and employee posts</h3><p>When team members post on behalf of the brand, they should follow the same tone and claims guidance as any other channel.</p>' },
          { t: 'image', img: IMG.catImmune, caption: 'Employee spotlight post introducing a member of the quality team.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Disclosure and community management</h2><p>Reply to comments within one business day. Never make a health claim beyond what is on the approved product label, and route any medical question to customer care.</p>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.charcoal, text: 'Never state an unapproved health claim in a comment reply, even informally.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > X
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/x',
    path: '/communication-media/x',
    title: 'X',
    description: "Profile, post and reply guidance for the Nature's Bounty account on X.",
    hero: IMG.lifeDigestive,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Nature's Bounty on X</h2><p>X is our fastest, most conversational channel: quick wellness tips, customer care replies and timely moments. Keep posts short, friendly and useful.</p>" },
          { t: 'image', img: IMG.logoCream, caption: 'Profile picture: the Cream wordmark centered on a solid Deep Green circle, identical to our other channels.' },
          { t: 'text', html: '<p>Header images follow the same flat, logo-forward approach used on LinkedIn, sized to 1500×500px.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Header image</h2><p>Keep the header simple and legible: a flat Deep Green or Sage field with the logo, never a busy photograph that competes with the profile picture overlapping it.</p>' },
          { t: 'image', img: IMG.catDigestive, caption: 'Header image using a single calm category graphic behind the logo.' },
        ],
      },
      {
        blocks: [
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.sage, text: 'Use a flat color field or simple graphic for the header image.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never place busy photography directly behind the profile picture overlap.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Post images — 1080×1080 and 1080×1350</h2><p>Use square images for quick tips and portrait images when a post needs more visual room, such as a short carousel of steps.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.billboardVitaminC, caption: 'Square 1080×1080px post sharing a quick vitamin C tip.' },
              { img: IMG.lifeSleep, caption: 'Portrait 1080×1350px post walking through an evening routine.' },
              { img: IMG.packSleep3, caption: 'Portrait post introducing the Sleep3 tri-layer formula.' },
              { img: IMG.info1, caption: 'Square post explaining an ingredient in one clear graphic.' },
            ],
          },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Caption tone and hashtag</h2><p>Keep posts brief and conversational, like a quick, friendly reply rather than an ad. Close with <strong>#NaturesBounty</strong> when space allows.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Replies and community management</h2><p>Reply quickly and personably. Thank people, answer general questions, and never diagnose a condition or recommend a dosage change publicly; invite that conversation into direct messages with customer care instead.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Disclosure and claims</h2><p>Paid posts and creator partnerships must include <strong>#ad</strong> directly in the post text, not only in a profile bio or linked disclosure page.</p>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.lime, text: 'Never omit #ad from a sponsored post, even in a fast-moving reply thread.' },
              { kind: 'dont', color: COLORS.fern, text: 'Never restate a product claim more strongly than the approved label language.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > YouTube
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/youtube',
    path: '/communication-media/youtube',
    title: 'YouTube',
    description: "Channel art, thumbnail and video branding guidance for the Nature's Bounty YouTube channel.",
    hero: IMG.lifeWomen,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>Nature's Bounty on YouTube</h2><p>YouTube carries our longer-form education: ingredient deep dives, routine explainers and brand story films. Channel art and thumbnails should feel consistent with every other touchpoint.</p>" },
          { t: 'image', img: IMG.logoCream, caption: 'Channel icon: the Cream wordmark centered on a solid Deep Green circle, identical to our other channels.' },
          { t: 'text', html: '<p>Channel art is 2560×1440px, with the safe area for text and logo centered at 1546×423px so it displays correctly across TV, desktop and mobile.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Thumbnails</h2><p>Upload thumbnails at 1280×720px. Use one clear subject, large readable type and consistent logo placement in a bottom corner on every video.</p>' },
          { t: 'image', img: IMG.catHeart, caption: 'Thumbnail pairing a packshot with a short, benefit-led title.' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Keep thumbnail text short, high-contrast and consistent in placement.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never use clickbait text or imagery that overstates what the video covers.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Video intro and outro</h2><p>Open every video with the two-second sonic logo and a brief Deep Green title card; close with the logo lockup and claim.</p>' },
          { t: 'image', img: IMG.aboutHero, caption: 'Closing title card pairing the logo with the brand claim on Deep Green.' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Video formats</h2><p>Long-form videos use a standard 16:9 frame; Shorts use the full 9:16 vertical frame, following the same Stories safe-zone guidance used on Instagram.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.lifeSkin, caption: 'Long-form 16:9 explainer on building a hair, skin and nails routine.' },
              { img: IMG.lifeSleep, caption: 'Short 9:16 vertical clip on a simple evening wind-down routine.' },
              { img: IMG.catImmune, caption: 'Long-form ingredient deep dive on immune support.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Branded templates</h2><p>Use the approved thumbnail and title-card templates for every upload rather than creating new layouts per video.</p>' },
          { t: 'downloads', items: [{ file: FILES.trustedBannerPng, text: 'Reference sheet for channel art and thumbnail safe zones.' }] },
        ],
      },
      {
        blocks: [
          { t: 'accordion', items: [
            { title: 'Can I use a thumbnail without the logo?', html: '<p>No. Every thumbnail carries the logo in the same corner so the channel is recognizable in search and recommended results.</p>' },
            { title: 'Can creators use their own intro instead of ours?', html: "<p>No, on co-branded videos our sonic logo and title card still open and close the video; the creator's own branding can appear within the body of the content.</p>" },
          ] },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Video descriptions and formats</h2><p>Include a clear description, approved claim language, and links to related products using only text, not graphic overlays, in the description field.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.info1, caption: 'Description layout: summary, ingredient notes, disclaimer, links.' },
              { img: IMG.info2, caption: 'Pinned comment reinforcing the video\'s key takeaway in plain language.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Disclosure and comment moderation</h2><p>Sponsored and creator-partnership videos must state the paid relationship verbally and in the description with <strong>#ad</strong>. Moderate comments for medical questions and route them to customer care rather than answering on-platform.</p>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.charcoal, text: 'Never leave a paid partnership undisclosed in the video or its description.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > Badges & Seals
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/badge',
    path: '/communication-media/badges-seals',
    title: 'Badges & Seals',
    description: "Usage rules for quality and claim badges such as Non-GMO and Gluten Free.",
    hero: IMG.trustedBanner,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Trust marks, used sparingly</h2><p>Quality and claim badges, such as Non-GMO and Gluten Free, reassure shoppers at a glance. They must always reflect a verified, approved claim and never be applied decoratively.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: 'Non-GMO', text: 'Applied only to formulations verified as non-GMO by our quality team.' },
              { title: 'Gluten Free', text: 'Applied only to formulations tested and confirmed free of gluten ingredients.' },
              { title: 'Quality Tested', text: 'Our general trust seal confirming third-party potency and purity testing.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Badge construction</h2><p>Every badge is a simple circular mark in Sage or Vitality Lime, with a short Leaf Green icon and Deep Green type, matching the rounded, friendly style used across the brand.</p>' },
          { t: 'image', img: IMG.trustedBanner, caption: 'Badge family built as flat circular marks in Sage and Vitality Lime.' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Download and placement</h2><p>Use only the official badge artwork below; never redraw, recolor or combine badges into a single custom mark.</p>' },
          { t: 'downloads', items: [{ file: FILES.trustedBannerPng, text: 'Approved badge and trust-seal artwork for packaging and digital use.' }] },
          { t: 'text', html: '<p>Place badges in the lower third of a label or layout, at a consistent small size relative to the logo.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Minimum size and clear space</h2><p>Badges must remain legible at a minimum of 12mm wide in print and 32px wide on screen, with clear space equal to half the badge\'s own diameter around it.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.packCoq10, caption: 'Badge placed on a packshot at approved minimum size and clear space.' },
              { img: IMG.packMultiGummies, caption: 'Two badges placed side by side with equal spacing between them.' },
            ],
          },
          { t: 'text', html: '<p>Never stack more than two badges together on a single pack face; prioritize the claims most relevant to that product.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'image', img: IMG.packAcidophilus, caption: 'A Non-GMO badge applied consistently across the Acidophilus label family.' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Approval before use</h2><p>Only apply a badge once the underlying claim has been verified and approved by the quality and regulatory teams; the badge itself is never sufficient evidence of a claim on its own.</p>' },
          { t: 'image', img: IMG.packCharcoal, caption: 'A Quality Tested seal applied only after third-party verification.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.sage, text: 'Use a circular Sage or Vitality Lime mark for every approved badge.' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never apply a badge to a product that has not been verified for that claim.' },
              { kind: 'dont', img: IMG.lifeSkin, text: 'Never alter the wording or icon inside an approved badge.' },
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > Campaign Imagery
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/imagery',
    path: '/communication-media/campaign-imagery',
    title: 'Campaign Imagery',
    description: "How to build a consistent campaign key visual across advertising and retail.",
    hero: IMG.billboardMagnesium,
    sections: [
      {
        blocks: [
          { t: 'media', img: IMG.billboardMagnesium, html: '<h3>One product, one benefit</h3><p>Every campaign key visual centers on a single product and a single clear benefit statement, so the message reads in under a second.</p>', reverse: false },
        ],
      },
      {
        blocks: [
          { t: 'media', img: IMG.billboardGummies, html: '<h3>Negative space for the headline</h3><p>Leave generous, uncluttered space for a short headline set in Sofia Pro ExtraBold, usually in the upper third of the frame.</p>', reverse: true },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'image', img: IMG.billboardVitaminC, caption: 'Key visual built on a flat Sage background with generous negative space.' },
          { t: 'text', html: '<h2>Backgrounds and color</h2><p>Use a flat color field from the primary or secondary palette rather than a busy photographic backdrop, so the product and headline stay the clear focus.</p>' },
          {
            t: 'cards',
            items: [
              { title: 'Flat color field', text: 'Sage, Linen or Deep Green backgrounds keep attention on the product.' },
              { title: 'Single light source', text: 'One soft, consistent light direction across the whole campaign.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'image', img: IMG.billboardBComplex, caption: 'Campaign visual pairing a hero product with a botanical accent.' },
          { t: 'media', img: IMG.billboardHairGrowth, html: '<h3>Seasonal and botanical accents</h3><p>A single botanical element, such as a leaf or root, can reinforce the "naturally" idea without crowding the layout.</p>', reverse: false },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'image', img: IMG.lifeWholeBody, caption: 'Lifestyle-led campaign variant used for channels that favor photography over flat color.' },
          { t: 'text', html: '<p>For retail and in-store adaptations of this system, see <a href="/communication-media/packaging">Packaging</a> and <a href="/communication-media/badges-seals">Badges & Seals</a>.</p>' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > Packaging
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/car-sound',
    path: '/communication-media/packaging',
    title: 'Packaging',
    description: "Front-of-pack hierarchy, logo band and color-coding for Nature's Bounty labels.",
    hero: IMG.packMagnesium,
    sections: [
      {
        blocks: [
          { t: 'text', html: "<h2>A label that reads in three seconds</h2><p>Front-of-pack must communicate what the product is, what it's for and how to take it, at a glance, on a crowded shelf or a small mobile thumbnail. Hierarchy and consistency matter more than decoration.</p><p>Every label follows the same stacked order from top to bottom: logo band, product name, benefit callout, then count and dose.</p>" },
          { t: 'image', img: IMG.packMagnesium, caption: 'Front-of-pack hierarchy: logo band, product name, benefit callout, count and dose.' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Logo band and product name</h2><p>The logo band sits at the very top of the pack at a fixed height, always on a solid Deep Green or Linen field. The product name follows directly below in Sofia Pro Bold, left-aligned to the same margin as the logo.</p>' },
          {
            t: 'table',
            head: ['Zone', 'Content', 'Placement'],
            rows: [
              ['Logo band', 'Wordmark only', 'Top of pack, fixed height'],
              ['Product name', 'e.g. "Magnesium Glycinate"', 'Directly below logo band'],
              ['Benefit callout', 'e.g. "Helps support muscle relaxation"', 'Below product name'],
              ['Count / dose', 'e.g. "60 Capsules · 1 per day"', 'Lower third of front panel'],
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Color-coding by need state</h2><p>A consistent accent color on the logo band and callout helps shoppers find their need state quickly across the full range, without replacing the Deep Green and Vitality Lime core identity.</p>' },
          { t: 'callout', kind: 'info', html: '<p>Example: a Sleep product uses a Sage accent band behind the benefit callout, while a Digestive product uses a Leaf Green accent, keeping Deep Green as the shared base across every need state.</p>' },
          { t: 'colors', items: [COLORS.sage, COLORS.leafGreen] },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Benefit callouts and claims</h2><p>Benefit callouts use "supports" or "helps maintain" language only, matching the approved claim on file for that formulation; see <a href="/communication-media/responsible-marketing">Responsible Marketing</a> for the full claims framework.</p>' },
          { t: 'downloads', items: [{ file: FILES.packshotSample, text: 'Reference packshot showing approved front-of-pack hierarchy and spacing.' }] },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > Responsible Marketing
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/responsible-marketing',
    path: '/communication-media/responsible-marketing',
    title: 'Responsible Marketing',
    description: "Claims, substantiation and disclosure rules every piece of Nature's Bounty marketing must follow.",
    hero: IMG.aboutSplit,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Compliant by default, not as an afterthought</h2><p>As a dietary supplement brand, our marketing operates under DSHEA structure/function rules: we can describe how an ingredient supports the normal structure or function of the body, but we can never claim to diagnose, treat, cure or prevent a disease.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h3>Structure/function claims</h3><p>Use language such as "supports immune health" or "helps maintain healthy joints," which describe a normal body function, rather than disease-related language such as "treats arthritis" or "prevents colds."</p>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'do', color: COLORS.deepGreen, text: 'Say "helps support a healthy immune system" or "helps maintain joint comfort."' },
              { kind: 'dont', color: COLORS.charcoal, text: 'Never say "treats," "cures," "prevents" or name a specific disease.' },
            ],
          },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h3>The FDA disclaimer</h3><p>Any material that states a structure/function benefit must carry the full disclaimer, exactly as written, wherever space allows: in packaging, print, video end cards and long-form digital content.</p>' },
          { t: 'callout', kind: 'info', html: '<p>*These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.</p>' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h3>Substantiation</h3><p>Every claim used in marketing, from a product label to a single social caption, must be backed by competent and reliable scientific evidence on file with the regulatory team before it is published. Never state a benefit that goes beyond what is substantiated for that specific formulation.</p>' },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h3>Influencer and creator disclosure</h3><p>Anyone compensated, or given free product, to post about Nature\'s Bounty must disclose the relationship clearly and conspicuously, using the platform\'s own disclosure tool and <strong>#ad</strong> in the caption itself, not only in a bio link.</p>' },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.lime, text: 'Never allow a creator to publish without a visible #ad or paid-partnership disclosure.' },
              { kind: 'dont', color: COLORS.fern, text: 'Never let a creator restate a claim more strongly than the approved label language.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h3>Never target minors</h3><p>Our marketing is directed at adults. Do not target advertising to minors, use media placements aimed primarily at children, or feature anyone appearing to be under 18 as the subject of a product endorsement.</p>' },
          { t: 'callout', kind: 'example', html: '<p>If a family lifestyle image includes children in the background, the product and any claim language must remain clearly addressed to the adult in the scene.</p>' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------
  // Communication Media > AI Label
  // ------------------------------------------------------------------
  {
    source: 'https://styleguide.audi.com/document/1323#/-/ai-label',
    path: '/communication-media/ai-label',
    title: 'AI Label',
    description: "When AI-generated imagery is allowed, and the label it must carry.",
    hero: IMG.info2,
    sections: [
      {
        blocks: [
          { t: 'text', html: '<h2>Transparency first</h2><p>AI-generated and AI-assisted imagery can be useful for early concepting and background elements, but it must never replace real product photography or real customers, and it must always be clearly labeled when used in anything published.</p>' },
        ],
      },
      {
        style: 'linen',
        blocks: [
          {
            t: 'cards',
            items: [
              { title: 'Concept exploration', text: 'AI imagery may support early mood boards and layout concepts, never final published assets.' },
              { title: 'Background and texture', text: 'Abstract botanical textures or backgrounds may use AI generation if clearly labeled.' },
              { title: 'Never packshots', text: 'Product packshots must always be real photography of the real label and formulation.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Where labeling is required</h2><p>Any published asset containing AI-generated or AI-modified imagery must carry a visible "AI-generated image" label, sized to remain legible at the asset\'s smallest published size.</p>' },
          {
            t: 'carousel',
            slides: [
              { img: IMG.info1, caption: 'Approved use: an abstract botanical background, labeled "AI-generated image" in a corner.' },
              { img: IMG.info3, caption: 'Approved use: a concept mood board, labeled clearly for internal review only.' },
            ],
          },
        ],
      },
      {
        style: 'sage',
        blocks: [
          { t: 'text', html: '<h2>Label placement and wording</h2><p>Place the label in a corner of the image at a consistent size, using the exact wording "AI-generated image," never a vaguer term that could be missed by a reader.</p>' },
          { t: 'image', img: IMG.info2, caption: 'Correct label placement and wording on an approved AI-assisted background.' },
        ],
      },
      {
        blocks: [
          { t: 'text', html: '<h2>Reference asset</h2><p>Use the approved label mark below rather than recreating the text treatment by hand.</p>' },
          { t: 'downloads', items: [{ file: FILES.trustedBannerPng, text: 'Approved "AI-generated image" label mark and placement guide.' }] },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: "<h2>Don'ts — packshots and people</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.charcoal, text: 'Never generate an AI packshot of a product, bottle or label.' },
              { kind: 'dont', color: COLORS.lime, text: 'Never present an AI-generated person as a real customer, reviewer or testimonial.' },
            ],
          },
        ],
      },
      {
        blocks: [
          { t: 'text', html: "<h2>Don'ts — disclosure</h2>" },
          {
            t: 'do-dont',
            items: [
              { kind: 'dont', color: COLORS.fern, text: 'Never publish AI-generated imagery without the required visible label.' },
              { kind: 'dont', color: COLORS.deepGreen, text: 'Never use AI to simulate before-and-after results for a product.' },
            ],
          },
        ],
      },
    ],
  },
];
