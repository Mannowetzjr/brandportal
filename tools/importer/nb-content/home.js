/* eslint-disable */
import { IMG } from './assets.js';

export default [
  {
    source: 'https://styleguide.audi.com/',
    path: '/index',
    title: "Nature's Bounty Brand Portal",
    heroTitle: 'Rooted in Nature. Backed by Science.',
    description: "The Nature's Bounty brand portal: logo, colors, typography, imagery, tone of voice and guidance for every touchpoint.",
    hero: IMG.lifeWholeBody,
    sections: [
      {
        blocks: [
          {
            t: 'text',
            html: "<h2>Feel your best, every day</h2><p>For more than 50 years, Nature's Bounty has helped people take an active role in their wellness. Our brand is warm, optimistic and grounded in science, and every expression of it should feel the same way: trustworthy, approachable and full of natural vitality.</p><p>This portal is the single, living source for creating with our brand. It gathers the essentials, from logo and color to tone of voice and retail spaces, with practical examples so you can get started right away. It grows with every new touchpoint.</p>",
          },
        ],
      },
      {
        style: 'linen',
        blocks: [
          { t: 'text', html: '<h2>Highlights</h2>' },
          {
            t: 'cards',
            items: [
              { img: IMG.billboardMagnesium, title: 'A refreshed color system', text: 'Deep Green and Vitality Lime now lead every layout, with Sage and Linen as calm supporting tones.', link: { href: '/basics/colors', label: 'More about color' } },
              { img: IMG.lifeSkin, title: 'Typography that feels human', text: 'A bold, rounded sans serif for headlines and an open, readable weight for body copy across print and digital.', link: { href: '/basics/typography', label: 'More about typography' } },
              { img: IMG.packProbiotic10, title: 'Packaging and shelf impact', text: 'New guidance on label hierarchy, packshots and claims so every bottle reads clearly at shelf and online.', link: { href: '/communication-media/packaging', label: 'Go to packaging' } },
            ],
          },
        ],
      },
    ],
  },
];
