/**
 * Curated Interior & Spaces Data for HomePage (`#interior`)
 * Imports 6 curated photos from `gallery img/enterior/`, using the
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
].filter((item) => Boolean(item.imageUrl));
