/**
 * Curated Delicious Dishes Data for HomePage Signature Highlights
 * Imports all 8 photos from `gallery img/delicious/`, using the
 * higher-resolution (750x750) version from `gallery img/food/` where available.
 */

const deliciousModules = import.meta.glob(
  '../../gallery img/delicious/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const foodModules = import.meta.glob(
  '../../gallery img/food/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

function findDishImage(modules, prefix) {
  const entry = Object.entries(modules).find(([path]) => {
    const file = path.split('/').pop() || '';
    return file.startsWith(prefix);
  });
  return entry ? entry[1] : '';
}

export const DELICIOUS_HIGHLIGHTS = [
  {
    id: 'del-biryani',
    title: 'Royal Dum Biryani',
    tag: 'Biryani',
    caption: 'Aromatic layered basmati biryani finished with crispy fried onions, fresh herbs & lime.',
    imageUrl: findDishImage(deliciousModules, '122461401_'),
    isHd: false,
  },
  {
    id: 'del-chicken-lollipop',
    title: 'Crispy Chicken Lollipop',
    tag: 'Chinese Starters',
    caption: 'Fiery wok-tossed chicken lollipops glazed in signature house spices & scallions.',
    imageUrl: findDishImage(foodModules, '122781160_') || findDishImage(deliciousModules, '122781160_'),
    isHd: true,
  },
  {
    id: 'del-chicken-tikka',
    title: 'Charcoal Chicken Tikka',
    tag: 'Tandoori Starters',
    caption: 'Smoky tandoor-roasted chicken tikka served on a wooden board with crisp onion rings & lime.',
    imageUrl: findDishImage(deliciousModules, '132636450_'),
    isHd: false,
  },
  {
    id: 'del-drums-of-heaven',
    title: 'Drums of Heaven',
    tag: 'Chef Special',
    caption: 'Juicy foil-wrapped tandoori drumsticks tossed in rich garlic-chili glaze.',
    imageUrl: findDishImage(deliciousModules, '138657603_'),
    isHd: false,
  },
  {
    id: 'del-cheesy-pizza',
    title: 'Garden Cheesy Pizza',
    tag: 'Pizza',
    caption: 'Golden-baked crust loaded with mozzarella, sweet corn, olives, broccoli & bell peppers.',
    imageUrl: findDishImage(deliciousModules, '143971827_'),
    isHd: false,
  },
  {
    id: 'del-sizzling-platter',
    title: 'Signature Sizzling Platter',
    tag: 'Continental',
    caption: 'Piping-hot sizzler platter with crispy cutlets, tossed noodles & roasted vegetables.',
    imageUrl: findDishImage(deliciousModules, '144454420_'),
    isHd: false,
  },
  {
    id: 'del-club-sandwich',
    title: 'Grilled Club & Nachos',
    tag: 'Sandwich',
    caption: 'Toasted triple-decker club sandwiches paired with crunchy golden tortilla chips.',
    imageUrl: findDishImage(deliciousModules, '153536261_'),
    isHd: false,
  },
  {
    id: 'del-garlic-naan',
    title: 'Tandoori Butter Naan',
    tag: 'Indian Bread',
    caption: 'Fluffy clay-oven naan brushed with butter and toasted nigella seeds.',
    imageUrl: findDishImage(deliciousModules, '154935284_'),
    isHd: false,
  },
].filter((item) => Boolean(item.imageUrl));
