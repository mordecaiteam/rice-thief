// Business details for Rice Thief. Sources: Google Business Profile, Resy, the order.online menu and @ricethief.nyc.
// Confirm hours and the domain with the owner before launch.

// Placeholder domain until the owner picks one. Used for canonical links, sitemap.xml and link previews.
export const siteUrl = 'https://www.ricethiefnyc.com'

// Demo builds stay out of search. Set to false when the owner approves launch.
export const noindex = true

export const name = 'Rice Thief'
export const tagline = 'Korean soy-marinated seafood'
export const phone = '(917) 832-7108'
export const call = 'tel:+19178327108'
export const street = '39-37 30th St'
export const city = 'Long Island City'
export const region = 'NY'
export const postalCode = '11101'
export const address = `${street}, ${city}, ${region} ${postalCode}`
export const latitude = 40.7521203
export const longitude = -73.9343824

export const resy = 'https://resy.com/cities/new-york-ny/venues/rice-thief'
export const orderOnline = 'https://order.online/store/rice-thief-long-island-city-24612043/'
export const doordash = 'https://www.doordash.com/store/rice-thief-long-island-city-24612043/'
export const uberEats = 'https://www.ubereats.com/store/rice-thief/D3iI-f3lW7WoHQsg9ZafKw'
export const instagram = 'https://www.instagram.com/ricethief.nyc/'
export const instagramHandle = '@ricethief.nyc'
export const yelp = 'https://www.yelp.com/biz/rice-thief-long-island-city'

export const maps = 'https://maps.google.com/?cid=5599857471015884328'
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=Rice+Thief%2C+39-37+30th+St%2C+Long+Island+City%2C+NY+11101'
export const appleMaps = `https://maps.apple.com/?daddr=${encodeURIComponent(address)}&q=Rice%20Thief`
export const mapEmbed = 'https://www.google.com/maps?q=Rice+Thief,+39-37+30th+St,+Long+Island+City,+NY+11101&z=16&output=embed'
export const googleReviews = 'https://www.google.com/maps/place//data=!4m4!3m3!1s0x89c25faee86d119f:0x4db6b0b358b81628!9m1!1b1'

// Verified on the Google Business Profile, December 2026.
export const rating = { value: 4.4, count: 533, source: 'Google' }

// Hours from the Google Business Profile. day: 0 = Sunday. Times are 24-hour, New York time.
export const schedule = [
  { day: 0, opens: '11:30', closes: '22:00' },
  { day: 1, opens: '17:00', closes: '22:00' },
  { day: 2, opens: '17:00', closes: '22:00' },
  { day: 3, opens: '17:00', closes: '22:00' },
  { day: 4, opens: '17:00', closes: '22:00' },
  { day: 5, opens: '12:00', closes: '22:00' },
  { day: 6, opens: '11:30', closes: '22:00' },
]

export const hours = [
  { label: 'Monday to Thursday', time: '5 - 10 p.m.', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '17:00', closes: '22:00' },
  { label: 'Friday', time: '12 - 10 p.m.', days: ['Friday'], opens: '12:00', closes: '22:00' },
  { label: 'Saturday and Sunday', time: '11:30 a.m. - 10 p.m.', days: ['Saturday', 'Sunday'], opens: '11:30', closes: '22:00' },
]

export const onlineOrderingHours = '11:30 a.m. - 9:10 p.m.'

// Verified excerpts from the Google Business Profile. Rating is the star rating shown with each review.
// photo: an optional dish photo (src/assets/dishes) shown on short reviews. It is the restaurant's photo, not the reviewer's.
export const reviews = [
  { name: 'Angela C', excerpt: 'This was a phenomenal experience! Everything we ordered - the marinated crabs, abalone congee, wild shrimp, and grilled pork belly were incredibly delicious.', source: 'Google', rating: 5 },
  { name: 'Jeannie T.', excerpt: 'Korean raw marinated crabs! That\'s the reason I ventured to LIC. Packed with umami and so fresh.', source: 'Google', rating: 5, photo: 'soy-crab', photoAlt: 'Soy-marinated blue crab' },
  { name: 'Tony Wu', excerpt: 'Honestly some of the freshest seafood I ate. The salmon, the abalone and shrimp are so tender, it literally comes apart in your mouth.', source: 'Google', rating: 5 },
  { name: 'Peichi Chung', excerpt: 'Everything was so tasty. I personally especially loved the soy sauce crabs and both of the shrimps, chicken feet and the abalone congee!', source: 'Google', rating: 5 },
  { name: 'Won Ko', excerpt: 'After coming here a handful of times now, the one thing that stands out is their consistency.', source: 'Google', rating: 5, photo: 'gunsan-platter', photoAlt: 'Gunsan premium platter' },
]

export const pages = [
  { path: '/', nav: 'Home', title: 'Rice Thief | Korean Soy-Marinated Crab in Long Island City', description: 'Ganjang gejang, soy-marinated shrimp and abalone, seafood platters and Korean soups at 39-37 30th St, Long Island City. Reserve on Resy or order pickup.' },
  { path: '/menu', nav: 'Menu', title: 'Menu & Prices | Rice Thief, Long Island City', description: 'The full Rice Thief menu with prices: soy-marinated crab and shrimp, seafood platters, sets, Korean soups, appetizers and mains.' },
  { path: '/story', nav: 'Our Story', title: 'Our Story & Press | Rice Thief, Long Island City', description: 'How Rice Thief grew from a home kitchen and a Sunnyside ghost kitchen into a Long Island City restaurant, with coverage from Eater NY, Grub Street and The Infatuation.' },
  { path: '/gallery', nav: 'Gallery', title: 'Gallery | Rice Thief, Long Island City', description: 'Photos of Rice Thief\'s soy-marinated crab, seafood platters, soups and the dining room on 30th Street.' },
  { path: '/visit', nav: 'Visit', title: 'Visit, Hours & Reservations | Rice Thief, Long Island City', description: 'Hours, directions, reservations and answers to common questions for Rice Thief at 39-37 30th St, Long Island City, NY 11101.' },
  { path: '/privacy', title: 'Privacy Policy | Rice Thief', description: 'How the Rice Thief website handles contact messages, maps and links.' },
  { path: '/terms', title: 'Terms of Service | Rice Thief', description: 'Terms for using the Rice Thief website.' },
]

export const notFoundPage = { title: 'Page Not Found | Rice Thief', description: 'This page does not exist. Return to the Rice Thief home page.' }
