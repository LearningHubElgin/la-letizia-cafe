/**
 * Curated Interior & Spaces Data for HomePage (`#interior`)
 * Imports all 12 unique photos from `gallery img/enterior/`, using the
 * high-resolution (1512x1006) originals from `gallery img/enviroment/` where
 * available and the unique square shots directly from `gallery img/enterior/`.
 */

const enteriorModules = import.meta.glob(
  '../../gallery img/enterior/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const enviromentModules = import.meta.glob(
  '../../gallery img/enviroment/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

function findImage(modules, prefix) {
  const entry = Object.entries(modules).find(([path]) => {
    const file = path.split('/').pop() || '';
    return file.startsWith(prefix) && !/\(\d+\)\.[^.]+$/.test(file);
  });
  return entry ? entry[1] : '';
}

export const INTERIOR_SPACES = [
  'All Spaces',
  'Glasshouse',
  'Rooftop',
  'Indoor Lounge',
  'Games & Screening',
  'Outdoor & Photo',
];

export const INTERIOR_PHOTOS = [
  {
    id: 'int-emerald-glasshouse',
    title: 'Emerald Glasshouse Night Lounge',
    space: 'Glasshouse',
    caption: 'Backlit emerald ceiling grid, wooden slat tables & open bar after dusk.',
    imageUrl: findImage(enviromentModules, '473589607_'),
    isHd: true,
    featured: true,
  },
  {
    id: 'int-sunlit-glasshouse',
    title: 'Sunlit Glasshouse Dining',
    space: 'Glasshouse',
    caption: 'Bright daytime conservatory with warm timber tables & leather armchairs.',
    imageUrl: findImage(enviromentModules, '473582917_'),
    isHd: true,
    featured: true,
  },
  {
    id: 'int-rooftop-canopy',
    title: 'Rooftop Greenery Canopy',
    space: 'Rooftop',
    caption: 'Breezy open-air pergola draped in cascading vines & cushioned seating.',
    imageUrl: findImage(enviromentModules, '473631040_'),
    isHd: true,
    featured: true,
  },
  {
    id: 'int-honeycomb-foosball',
    title: 'Honeycomb Booths & Foosball',
    space: 'Games & Screening',
    caption: 'Geometric honeycomb ceiling above cozy window booths & foosball table.',
    imageUrl: findImage(enviromentModules, '473377796_'),
    isHd: true,
    featured: true,
  },
  {
    id: 'int-storefront-patio',
    title: 'Storefront & Outdoor Patio',
    space: 'Outdoor & Photo',
    caption: 'Palm-lined entrance & open patio tables welcoming guests at Ballygunge.',
    imageUrl: findImage(enteriorModules, '474526914_'),
    isHd: false,
    featured: false,
  },
  {
    id: 'int-chandelier-hall',
    title: 'Golden Ring Chandelier Hall',
    space: 'Indoor Lounge',
    caption: 'Sculptural golden halo lighting over crimson & teal velvet armchairs.',
    imageUrl: findImage(enteriorModules, '474464090_'),
    isHd: false,
    featured: false,
  },
  {
    id: 'int-botanical-dining',
    title: 'Velvet & Botanical Dining',
    space: 'Indoor Lounge',
    caption: 'Hanging greenery & warm ribbed lighting across intimate group tables.',
    imageUrl: findImage(enteriorModules, '474766244_'),
    isHd: false,
    featured: false,
  },
  {
    id: 'int-match-screening',
    title: 'Match Screening & Lounge',
    space: 'Games & Screening',
    caption: 'Large-screen live screening wall paired with plush lounge seating.',
    imageUrl: findImage(enteriorModules, '474495175_'),
    isHd: false,
    featured: false,
  },
  {
    id: 'int-pool-billiards',
    title: 'Pool & Billiards Corner',
    space: 'Games & Screening',
    caption: 'Dedicated billiards zone for unhurried late-night games with friends.',
    imageUrl: findImage(enteriorModules, '474738412_'),
    isHd: false,
    featured: false,
  },
  {
    id: 'int-floral-neon',
    title: '@La Letizia Floral Neon Wall',
    space: 'Outdoor & Photo',
    caption: 'Signature glowing neon emblem framed by a lush pastel rose backdrop.',
    imageUrl: findImage(enteriorModules, '474321610_'),
    isHd: false,
    featured: false,
  },
  {
    id: 'int-celebration-arch',
    title: 'Celebration & Party Arch',
    space: 'Indoor Lounge',
    caption: 'Warm Edison pendant glow & festive decor ready for group celebrations.',
    imageUrl: findImage(enteriorModules, '474534536_'),
    isHd: false,
    featured: false,
  },
  {
    id: 'int-lantern-evening',
    title: 'Lantern-Lit Evening Mood',
    space: 'Indoor Lounge',
    caption: 'Warm floating lanterns & fairy lights casting an intimate dinner glow.',
    imageUrl: findImage(enteriorModules, '474708612_'),
    isHd: false,
    featured: false,
  },
].filter((item) => Boolean(item.imageUrl));
