/**
 * Curated Fun, Masti & Late-Night Vibes Data for HomePage (`#fun-masti`)
 * Imports all 15 high-resolution photos from `gallery img/enviroment/`.
 */

const enviromentModules = import.meta.glob(
  '../../gallery img/enviroment/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

function findEnvImage(prefix) {
  const entry = Object.entries(enviromentModules).find(([path]) => {
    const file = path.split('/').pop() || '';
    return file.startsWith(prefix);
  });
  return entry ? entry[1] : '';
}

export const FUN_MASTI_ITEMS = [
  {
    id: 'fm-group-rooftop',
    title: 'Friends & Rooftop Hangouts',
    mood: 'Group Hangouts',
    caption: 'Laughter, late-night stories, and starry fairy lights with your favorite crew.',
    imageUrl: findEnvImage('471916905_'),
  },
  {
    id: 'fm-college-meetups',
    title: 'After-College Meet-Ups',
    mood: 'Squad Vibes',
    caption: 'Ballygunge’s go-to hangout under glowing emerald neon lights.',
    imageUrl: findEnvImage('486357236_'),
  },
  {
    id: 'fm-picture-perfect',
    title: 'Picture-Perfect Rooftop Nights',
    mood: 'Late-Night Vibes',
    caption: 'City skyline views, neon glow, and unhurried evenings open till late.',
    imageUrl: findEnvImage('472878156_'),
  },
  {
    id: 'fm-balloon-bar',
    title: 'Festive Bar & Party Nights',
    mood: 'Celebrations',
    caption: 'Birthday bashes, warm Edison bulbs, and celebration-ready bar nights.',
    imageUrl: findEnvImage('471981155_'),
  },
  {
    id: 'fm-rooftop-party',
    title: 'Rooftop Party & Fairy Lights',
    mood: 'Celebrations',
    caption: 'Golden balloons, vine-covered canopy, and warm evening lights.',
    imageUrl: findEnvImage('471857049_'),
  },
  {
    id: 'fm-foosball-lounge',
    title: 'Foosball & Honeycomb Lounge',
    mood: 'Games & Masti',
    caption: 'Friendly foosball rivalries, match screenings, and cozy booth seating.',
    imageUrl: findEnvImage('471958807_'),
  },
  {
    id: 'fm-indoor-games',
    title: 'Indoor Games & Booths',
    mood: 'Games & Masti',
    caption: 'Geometric gold-lit walls framing lively table games and chill corners.',
    imageUrl: findEnvImage('473377796_'),
  },
  {
    id: 'fm-sheesha-craft',
    title: 'Artisanal Sheesha Lounge',
    mood: 'Sheesha Vibes',
    caption: 'Smooth aromatic flavours crafted for relaxed evening conversations.',
    imageUrl: findEnvImage('467879353_'),
  },
  {
    id: 'fm-royal-hookah',
    title: 'Signature Hookah Nights',
    mood: 'Sheesha Vibes',
    caption: 'Ornate lounge pieces & mellow twilight ambiance for unhurried nights.',
    imageUrl: findEnvImage('486127538_'),
  },
  {
    id: 'fm-rooftop-cabana',
    title: 'Sunlit Rooftop Cabana',
    mood: 'Rooftop Vibes',
    caption: 'Cushioned circular daybeds surrounded by cascading green vines.',
    imageUrl: findEnvImage('473624884_'),
  },
  {
    id: 'fm-vine-pergola',
    title: 'Lush Vine Pergola',
    mood: 'Rooftop Vibes',
    caption: 'Open-air canopy seating perfect for breezy afternoon catch-ups.',
    imageUrl: findEnvImage('473631040_'),
  },
  {
    id: 'fm-emerald-glasshouse',
    title: 'Emerald Neon Glasshouse',
    mood: 'Late-Night Vibes',
    caption: 'Crisp wooden tables lit by an electric emerald ceiling grid after dusk.',
    imageUrl: findEnvImage('473589607_'),
  },
  {
    id: 'fm-daylight-glasshouse',
    title: 'Daylight Glasshouse Dining',
    mood: 'Daytime Hangouts',
    caption: 'Bright conservatory tables ideal for coffee dates and group lunches.',
    imageUrl: findEnvImage('473582917_'),
  },
  {
    id: 'fm-bar-counter',
    title: 'Group Tables & Bar Counter',
    mood: 'Group Hangouts',
    caption: 'Spacious indoor-outdoor seating right beside our cold beverage bar.',
    imageUrl: findEnvImage('473989200_'),
  },
  {
    id: 'fm-edison-rope',
    title: 'Warm Edison Rope Glow',
    mood: 'Evening Mood',
    caption: 'Hand-knotted rope pendants casting a golden glow over the lounge.',
    imageUrl: findEnvImage('471978768_'),
  },
].filter((item) => Boolean(item.imageUrl));
