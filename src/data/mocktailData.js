/**
 * Curated Mocktails & Coolers Data for HomePage (`#mocktails`)
 * Imports all 7 unique photos from `gallery img/mocktail/`, skipping duplicate copies.
 */

const mocktailModules = import.meta.glob(
  '../../gallery img/mocktail/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

function findMocktailImage(prefix) {
  const entry = Object.entries(mocktailModules).find(([path]) => {
    const file = path.split('/').pop() || '';
    return file.startsWith(prefix) && !/\(\d+\)\.[^.]+$/.test(file);
  });
  return entry ? entry[1] : '';
}

export const MOCKTAIL_ITEMS = [
  {
    id: 'mock-amber-citrus',
    title: 'Amber Citrus Splash',
    tag: 'Signature Splash',
    notes: 'Sparkling orange & spiced citrus infusion chilled over crystal ice.',
    imageUrl: findMocktailImage('486372678_'),
    isHd: true,
    featured: true,
  },
  {
    id: 'mock-weekend-flight',
    title: 'Weekend Chilled Flight',
    tag: 'House Quartet',
    notes: 'Blue Lagoon, Strawberry Mint, Citrus Fizz & Classic Iced Tea.',
    imageUrl: findMocktailImage('485766416_'),
    isHd: true,
    featured: true,
  },
  {
    id: 'mock-blue-lagoon',
    title: 'Blue Lagoon Cooler',
    tag: 'Citrus & Mint',
    notes: 'Electric-blue curaçao cooler muddled with garden mint & fresh lemon.',
    imageUrl: findMocktailImage('485992324_'),
    isHd: true,
    featured: true,
  },
  {
    id: 'mock-summer-shakes',
    title: 'Summer Milkshakes Trio',
    tag: 'Chilled Shakes',
    notes: 'Creamy berry swirl, chocolate-loaded & tropical pineapple-mango shakes.',
    imageUrl: findMocktailImage('485636464_'),
    isHd: true,
    featured: true,
  },
  {
    id: 'mock-emerald-mojito',
    title: 'Emerald Mint Mojito',
    tag: 'Classic Mojito',
    notes: 'Crushed ice, zesty lime wheels & crisp muddled mint leaves.',
    imageUrl: findMocktailImage('483104301_'),
    isHd: false,
    featured: false,
  },
  {
    id: 'mock-blood-orange',
    title: 'Blood Orange Berry Cooler',
    tag: 'Fruity Refresher',
    notes: 'Sun-ripened orange & berry blend topped with fresh citrus & mint.',
    imageUrl: findMocktailImage('485401591_'),
    isHd: false,
    featured: false,
  },
  {
    id: 'mock-cranberry-fizz',
    title: 'Cranberry Mint Spritzer',
    tag: 'Smoky Fizz',
    notes: 'Chilled cranberry & lime refresher finished with crushed berries.',
    imageUrl: findMocktailImage('486171808_'),
    isHd: false,
    featured: false,
  },
].filter((item) => Boolean(item.imageUrl));
