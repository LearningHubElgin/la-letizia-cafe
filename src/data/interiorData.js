/**
 * Curated Interior & Spaces Data for HomePage (`#interior`)
 * Imports 3 curated photos from `gallery img/enterior/`, using the
 * high-resolution (1512x1006) originals from `gallery img/enviroment/`.
 */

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
  'Rooftop Cabana',
  'Indoor Lounge',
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
    title: 'Rooftop Canopy & Party Pergola',
    space: 'Rooftop Cabana',
    caption: 'Vine-draped open-air pergola with warm fairy lights, Edison bulbs & party decor.',
    imageUrl: '/images/rooftop-canopy.jpg',
    isHd: true,
    featured: true,
  },
  {
    id: 'int-indoor-lounge',
    title: 'Honeycomb Indoor Lounge',
    space: 'Indoor Lounge',
    caption: 'Geometric gold-lit honeycomb walls, cushioned booths & foosball table.',
    imageUrl: findImage(enviromentModules, '473377796_'),
    isHd: true,
    featured: false,
  },
].filter((item) => Boolean(item.imageUrl));
