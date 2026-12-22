/**
 * Centralized Gallery Data for La Letizia Café & Restro
 * Auto-loads all images from `gallery img/` and its section-named subfolders
 * using Vite's `import.meta.glob`.
 */

export const GALLERY_CATEGORIES = [
  'All',
  'Moment and Environment',
  'Food Image',
  'Photos and Reviews',
];

export const GALLERY_SECTIONS = [
  {
    category: 'Moment and Environment',
    subtitle:
      'Sunlit rooftop cabanas, emerald neon glasshouse nights, and cozy late-night hangout corners.',
  },
  {
    category: 'Food Image',
    subtitle:
      'Handcrafted mocktails, signature starters, and culinary highlights served fresh to your table.',
  },
  {
    category: 'Photos and Reviews',
    subtitle:
      'Five-star guest testimonials, weekend group moments, and warm Ballygunge hospitality.',
  },
];

// Existing filename -> metadata mappings for root-level images in `gallery img/`
const ROOT_FILE_CATEGORY_MAP = {
  '472878156_18053599430302432_3152051127191105979_n.jpg': 'Moment and Environment',
  '473582917_1108739244245208_3917173614259192883_n.jpg': 'Moment and Environment',
  '473589607_1108739117578554_4648928340667167994_n.jpg': 'Moment and Environment',
  '473377796_1108739000911899_517711597860447201_n.jpg': 'Moment and Environment',
  '486357236_1090149466463503_2379542195205486324_n.jpg': 'Moment and Environment',
  '471981155_1097331028719363_3259156384597991970_n.jpg': 'Moment and Environment',
  '485990190_1089299349881848_6911688042675953519_n.jpg': 'Food Image',
  '486083977_1089798209831962_4533165904953660950_n.jpg': 'Food Image',
  '486372678_1090073169804466_2207658611095808615_n.jpg': 'Food Image',
  '473667805_1108726087579857_2304248234730839079_n.jpg': 'Photos and Reviews',
  '486127543_1090073303137786_10298670421958227_n.jpg': 'Photos and Reviews',
};

// Human-readable titles and captions matched to each gallery photo
const PHOTO_CONTEXT_MAP = {
  // Moment and Environment
  '471857049': {
    title: 'Rooftop Party & Fairy Lights',
    caption: 'Golden celebration balloons, vine-covered canopy, and warm evening lights.',
  },
  '471916905': {
    title: 'Friends & Rooftop Hangouts',
    caption: 'Late-night conversations and laughter under our starry rooftop lights.',
  },
  '471958807': {
    title: 'Foosball & Honeycomb Lounge',
    caption: 'Friendly foosball games, screen lounge, and cushioned booth seating.',
  },
  '471978768': {
    title: 'Warm Edison Rope Glow',
    caption: 'Hand-knotted rope pendant lights casting a golden evening glow.',
  },
  '471981155': {
    title: 'Festive Bar & Party Nights',
    caption: 'Birthday celebrations and warm Edison lighting beside the main bar.',
  },
  '472878156': {
    title: 'Picture-Perfect Rooftop Nights',
    caption: 'City skyline views, neon glow, and unhurried evenings open till late.',
  },
  '473377796': {
    title: 'Honeycomb Indoor Lounge',
    caption: 'Geometric gold-lit walls framing indoor games and plush booth corners.',
  },
  '473582917': {
    title: 'Sunlit Glasshouse Dining',
    caption: 'Bright daytime conservatory with warm timber slat tables and armchairs.',
  },
  '473589607': {
    title: 'Emerald Glasshouse Night Lounge',
    caption: 'Backlit emerald ceiling grid, wooden slat tables, and open bar after dusk.',
  },
  '473989200': {
    title: 'Group Tables & Beverage Bar',
    caption: 'Spacious indoor-outdoor seating right beside our cold beverage bar.',
  },
  '486357236': {
    title: 'After-College Meet-Ups',
    caption: 'Ballygunge’s favorite hangout spot under glowing emerald neon lights.',
  },

  // Food Image (food/, delicious/, mocktail/)
  '122781160': {
    title: 'Crispy Chicken Lollipop',
    caption: 'Fiery wok-tossed chicken lollipops glazed in signature house spices & scallions.',
  },
  '149777764': {
    title: 'Creamy Baked Platter & Naan',
    caption: 'Signature rich cheese-baked specialty served warm with soft butter naan.',
  },
  '471496755': {
    title: 'Bhatti Ka Murgh',
    caption: 'Charcoal-roasted tandoori chicken morsels plated with crisp onion rings & herbs.',
  },
  '471820588': {
    title: 'Makmali Paneer Tikka',
    caption: 'Velvety marinated cottage cheese cubes grilled with bell peppers & mint chutney.',
  },
  '471959974': {
    title: 'Signature Platter & Pizza Combo',
    caption: 'Wood-fired pizza, smoky chicken skewers, crispy starters, and chilled shakes.',
  },
  '472049857': {
    title: 'Shami Shikampuri Kebab',
    caption: 'Tender spiced lentil-and-meat patties served with laccha onions and mint dip.',
  },
  '472191095': {
    title: 'Sufiyani Biryani',
    caption: 'Fragrant white-spiced basmati biryani layered with tender chicken, eggs & fried onions.',
  },
  '485798619': {
    title: 'Classic Arrabbiata Spaghetti',
    caption: 'Steaming hot tomato-basil spaghetti finished with grated parmesan & fresh basil.',
  },
  '485897894': {
    title: 'Pan-Seared Momos in Chili Glaze',
    caption: 'Golden crispy-bottomed dumplings drizzled with savory soy-garlic glaze & scallions.',
  },
  '485990190': {
    title: 'Berry Sunset Mocktail',
    caption: 'Layered berry-citrus cooler finished with fresh blackberries and orange wheel.',
  },
  '486083977': {
    title: 'Crispy Cocktail Prawns',
    caption: 'Golden crunchy prawns served in shot glasses over tangy chili-garlic salsa.',
  },
  '486372678': {
    title: 'Ocean Citrus Mocktail',
    caption: 'Refreshing layered citrus and blue curacao cooler garnished with fresh orange.',
  },
  '643349698': {
    title: 'Refreshing Mocktails Trio',
    caption: 'Blue Lagoon, Berry Delight, and Virgin Mojito served ice-cold.',
  },
  '483104301': {
    title: 'Signature Mocktails Menu',
    caption: 'Freshly muddled citrus, berry, and mint coolers crafted at our bar.',
  },
  '485401591': {
    title: 'Spiced Cranberry Citrus Cooler',
    caption: 'Chilled mid-week refresher with blood orange, cranberries, and fresh mint.',
  },
  '485636464': {
    title: 'Summer-Ready Shakes & Coolers',
    caption: 'Creamy whipped-cream milkshakes and tropical pineapple coolers.',
  },
  '485766416': {
    title: 'Chilled Weekend Mocktails',
    caption: 'Four vibrant fruit-and-mint mocktails served over crushed ice.',
  },
  '485992324': {
    title: 'Blue Lagoon Cooler',
    caption: 'Electric blue curacao citrus refresher garnished with mint & lemon.',
  },
  '486171808': {
    title: 'Smoky Raspberry Mint Cooler',
    caption: 'Muddled raspberries, fresh lime, and mint served chilled over ice.',
  },
  '122461401': {
    title: 'Royal Dum Biryani',
    caption: 'Aromatic layered basmati biryani finished with crispy fried onions & lime.',
  },
  '132636450': {
    title: 'Charcoal Chicken Tikka',
    caption: 'Smoky tandoor-roasted chicken tikka served with crisp onion rings & lime.',
  },
  '138657603': {
    title: 'Drums of Heaven',
    caption: 'Juicy tandoori drumsticks tossed in rich garlic-chili glaze.',
  },
  '143971827': {
    title: 'Garden Cheesy Pizza',
    caption: 'Golden-baked crust loaded with mozzarella, sweet corn, olives & bell peppers.',
  },
  '144454420': {
    title: 'Signature Sizzling Platter',
    caption: 'Piping-hot sizzler platter with crispy cutlets, tossed noodles & roasted veggies.',
  },
  '153536261': {
    title: 'Grilled Club & Nachos',
    caption: 'Toasted triple-decker club sandwiches paired with golden tortilla chips.',
  },
  '154935284': {
    title: 'Tandoori Butter Naan',
    caption: 'Fluffy clay-oven naan brushed with butter and toasted nigella seeds.',
  },

  // Photos and Reviews
  '131917373': {
    title: 'Saturday Magic Night Event',
    caption: 'Live magic & entertainment evenings hosted at La Letizia Café & Restro.',
  },
  '471817565': {
    title: 'Five-Star Guest Testimonials',
    caption: 'Warm guest reviews celebrating our rooftop ambience, pizza, and hospitality.',
  },
  '473667805': {
    title: 'Verified Guest Reviews',
    caption: 'Highlights from guests dining across our indoor and rooftop seating zones.',
  },
  '486127543': {
    title: 'Weekend Crowd & Glasshouse Vibes',
    caption: 'Weekend dinner memories inside our illuminated glasshouse lounge.',
  },
};

function resolveCategoryFromPath(filePath, fileName) {
  const normalized = filePath.toLowerCase().replace(/[_-]+/g, ' ');
  if (
    normalized.includes('/food image/') ||
    normalized.includes('/food/') ||
    normalized.includes('/delicious/') ||
    normalized.includes('/mocktail/') ||
    normalized.includes('/mocktails/') ||
    normalized.includes('/beverage/') ||
    normalized.includes('/drink/') ||
    normalized.includes('/drinks/')
  ) {
    return 'Food Image';
  }
  if (
    normalized.includes('/photos and reviews/') ||
    normalized.includes('/reviews/') ||
    normalized.includes('/review/')
  ) {
    return 'Photos and Reviews';
  }
  if (
    normalized.includes('/moment and environment/') ||
    normalized.includes('/environment/') ||
    normalized.includes('/enviroment/') ||
    normalized.includes('/enterior/')
  ) {
    return 'Moment and Environment';
  }
  if (ROOT_FILE_CATEGORY_MAP[fileName]) {
    return ROOT_FILE_CATEGORY_MAP[fileName];
  }
  return 'Moment and Environment';
}

// Prefer full-resolution folders over 206x206 thumbnail folders when deduplicating
function getFolderPriority(filePath) {
  const normalized = filePath.toLowerCase();
  if (
    normalized.includes('/enviroment/') ||
    normalized.includes('/moment and environment/') ||
    normalized.includes('/food/') ||
    normalized.includes('/food image/') ||
    normalized.includes('/review/') ||
    normalized.includes('/photos and reviews/')
  ) {
    return 0;
  }
  if (normalized.includes('/enterior/') || normalized.includes('/delicious/')) {
    return 2;
  }
  return 1;
}

const galleryModules = import.meta.glob(
  '../../gallery img/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const seenFiles = new Set();

export const GALLERY_ITEMS = Object.entries(galleryModules)
  .sort(([a], [b]) => {
    const priorityDiff = getFolderPriority(a) - getFolderPriority(b);
    return priorityDiff !== 0 ? priorityDiff : a.localeCompare(b);
  })
  .reduce((acc, [filePath, imageUrl], index) => {
    if (filePath.toLowerCase().includes('/menu/')) return acc;
    const fileName = filePath.split('/').pop() || `photo-${index + 1}`;
    const canonicalName = fileName.replace(/\s*\(\d+\)(?=\.[^.]+$)/, '');
    if (seenFiles.has(canonicalName)) return acc;
    seenFiles.add(canonicalName);

    const category = resolveCategoryFromPath(filePath, canonicalName);
    const prefix = canonicalName.split('_')[0];
    const meta = PHOTO_CONTEXT_MAP[prefix];

    const fallbackTitle = canonicalName
      .replace(/\.[^.]+$/, '')
      .replace(/[_-]+/g, ' ')
      .trim();

    acc.push({
      id: `gal-${index + 1}`,
      title: meta?.title || `La Letizia Café — ${fallbackTitle}`,
      caption:
        meta?.caption ||
        'Captured live at La Letizia Café & Restro, Ballygunge, Kolkata.',
      category,
      imageUrl,
    });
    return acc;
  }, []);
