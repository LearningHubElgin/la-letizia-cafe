const FULL_ADDRESS =
  '70, Beckbagan Row, Opposite Quest Mall Gate 5, Ballygunge, Kolkata';

export const CAFE_INFO = {
  name: 'La Letizia Cafe & Restro',
  address: FULL_ADDRESS,
  shortAddress: '70, Beckbagan Row, Opp. Quest Mall Gate 5, Ballygunge, Kolkata',
  phone: '+91 97481 35155',
  phoneHref: 'tel:+919748135155',
  photoContactPhone: '9748135155',
  photoContactHref: 'tel:+919748135155',
  email: 'Laletiziacafeandrestro@gmail.com',
  hours: 'Daily: 12:00 PM – 5:00 AM',
  facebookUrl: 'https://www.facebook.com/rustic.roots.in',
  instagramUrl: 'https://www.instagram.com/laletizia.ccu?cnvx=MTBybzJrNjJrOGp3Yg==',
  whatsappUrl: `https://wa.me/919748135155?text=${encodeURIComponent(
    'Hello La Letizia Cafe & Restro, I would like to connect with you.'
  )}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    FULL_ADDRESS
  )}`,
  mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(
    FULL_ADDRESS
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
  facilities: [
    { id: 'indoor-seating', label: 'Indoor seating', icon: 'Armchair' },
    { id: 'open-mic', label: 'Open mic', icon: 'Mic' },
    { id: 'smoking-area', label: 'Smoking area', icon: 'Flame' },
    { id: 'wifi-available', label: 'Wi-Fi available', icon: 'Wifi' },
    { id: 'outdoor-seating', label: 'Outdoor seating', icon: 'Trees' },
    { id: 'standard-parking', label: 'Standard parking', icon: 'ParkingSquare' },
    { id: 'stags-allowed', label: 'Stags allowed', icon: 'Users' },
    { id: 'rooftop-seating', label: 'Rooftop seating', icon: 'Sun' },
    { id: 'kid-friendly', label: 'Kid-friendly', icon: 'Baby' },
    { id: 'drive-through', label: 'Drive-through', icon: 'Car' },
  ],
};
