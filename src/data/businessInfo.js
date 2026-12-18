// Single source of truth for business details. Update here only.
// Source: the business's Google Maps listing and supplied photos.
export const business = {
  name: 'Las Vegas Tattoo Collective LLC at Sick One Tattoo',
  category: 'Tattoo shop',
  street: '300 W Utah Ave Unit 104',
  city: 'Las Vegas',
  region: 'NV',
  postalCode: '89102',
  phoneDisplay: '+1 702-776-1865',
  phoneHref: 'tel:+17027761865',
  hours: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => ({ day, time: 'Open 24 hours' })),
  // Owner post on the Maps listing. Hidden automatically after endsOn. Verify the year with the owner.
  promo: { text: 'Flash tattoos: $50 full colour', dates: '14 December – 31 January', endsOn: '2027-01-31' }
}

export const fullAddress = `${business.street}, ${business.city}, ${business.region} ${business.postalCode}`
export const directionsHref =
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(`${business.name}, ${fullAddress}`)

// Only photos supplied by the business.
export const gallery = [
  { src: '/images/octopus.webp', alt: 'Purple and blue colour octopus with yellow eyes on an arm', w: 663, h: 768 },
  { src: '/images/dragon-back.webp', alt: 'Black and grey Asian-style dragon with stippled shading on an upper back', w: 680, h: 768 },
  { src: '/images/skull-roses.webp', alt: 'Black and grey skull framed by roses and leaves on a lower leg', w: 534, h: 692 },
  { src: '/images/floral-sleeve.webp', alt: 'Black and grey lilies, hibiscus and leaves on an upper arm', w: 680, h: 768 },
  { src: '/images/skeleton-parachute.webp', alt: 'Black and grey skeleton parachuting over clouds, bats, a castle and a roller coaster', w: 578, h: 768 },
  { src: '/images/pug-ladybug.webp', alt: 'Colourful cartoon pug dog wearing ladybug wings', w: 651, h: 768 },
  { src: '/images/eagle.webp', alt: 'Traditional black and grey eagle in flight on an elbow', w: 655, h: 768 },
  { src: '/images/rose-hand.webp', alt: 'Black and grey rose on the back of a hand', w: 680, h: 768 },
  { src: '/images/barbed-heart.webp', alt: 'Watercolour-style flaming heart wrapped in barbed wire with lettering', w: 655, h: 768 },
  { src: '/images/skeleton-hand-flowers.webp', alt: 'Fine black line skeleton hand holding wildflowers', w: 680, h: 768 },
  { src: '/images/thunderbird.webp', alt: 'Black and grey thunderbird design on a forearm', w: 655, h: 768 },
  { src: '/images/rose.webp', alt: 'Traditional black and grey rose with leaves on a forearm', w: 655, h: 768 },
  { src: '/images/dragon-arm.webp', alt: 'Black and grey dragon forming a loop with falling scales on an arm', w: 680, h: 768 },
  { src: '/images/neck-skull.webp', alt: 'Black and grey skull with smoke-like swirls on the neck', w: 680, h: 768 }
]
