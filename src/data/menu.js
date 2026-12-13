// Menu and prices from Rice Thief's online ordering page (order.online), December 2026.
// Dine-in prices and market items may differ. Confirm with the owner before launch.

// tags: raw (served raw), spicy. note: a short label based on the restaurant's own ordering page.
// photo: a file in src/assets/dishes. Its -lg version loads only when a visitor enlarges the photo.
// Both dumplings share one photo, as they do on the restaurant's own Uber Eats menu.
const files = import.meta.glob('../assets/dishes/*.webp', { eager: true, import: 'default' })
// Most large photos are 1200 square. These come from Uber Eats at other sizes.
const largeSizes = {
  abalone: [660, 440], 'salmon-set': [550, 541], 'soy-salmon': [550, 440], scallops: [550, 440], 'salmon-bowl': [550, 440], shikhye: [550, 440],
  'white-rice': [850, 850], seaweed: [850, 850], sodas: [850, 850],
  ...Object.fromEntries(['gunsan-crab', 'seolleongtang', 'dwaeji-gukbap', 'seafood-pancake', 'kimchi-pancake', 'calamari', 'chicken-feet', 'mandoo',
    'kimchi-pork-ribs', 'pork-belly-ssam', 'la-galbi', 'eel-deopbap', 'spicy-pork-belly', 'shrimp-fried-rice'].map((name) => [name, [586, 440]])),
}
const dish = (name, price, description, { photo, ...extra }) => {
  const [fullWidth, fullHeight] = largeSizes[photo] ?? [1200, 1200]
  return {
    name, price, description, tags: [], ...extra, photo: files[`../assets/dishes/${photo}.webp`],
    large: { type: 'image', full: files[`../assets/dishes/${photo}-lg.webp`], fullWidth, fullHeight, alt: name },
  }
}

export const menu = [
  {
    id: 'marinated', short: 'Raw Marinated', title: 'Raw Marinated Seafood', intro: 'Crab, shrimp and more, cured raw in house soy or a spicy marinade.',
    items: [
      dish('Soy Marinated Blue Crab', '$28.75+', 'Ganjang gejang: raw blue crab in house soy marinade. Choose 3, 6 or 12 crabs.', { photo: 'soy-crab', tags: ['raw'] }),
      dish('Spicy Flower Crab', '$28.75+', 'Flower crab in a spicy marinade. Choose 3, 6 or 12 crabs.', { photo: 'spicy-crab', tags: ['raw', 'spicy'] }),
      dish('Gunsan Premium Crab (Large)', '$39.25', 'A large premium Gunsan crab.', { photo: 'gunsan-crab', tags: ['raw'] }),
      dish('White Shrimp', '$18.75+', 'Soy-marinated white shrimp.', { photo: 'white-shrimp', tags: ['raw'], note: 'Most Liked' }),
      dish('Wild Argentine Red Shrimp', '$18.75+', 'Wild Argentine red shrimp. Choose 3, 6 or 12 pieces.', { photo: 'red-shrimp', tags: ['raw'] }),
      dish('Soy Marinated Salmon', '$25.75', 'Thinly sliced salmon marinated in soy, with pickled ginger, jalapeño, lemon, sesame and wasabi.', { photo: 'soy-salmon', tags: ['raw'] }),
      dish('Hokkaido Scallops', '$24.75', 'Tender Hokkaido scallops in a savory marinade with lemon, jalapeño and sliced peppers.', { photo: 'scallops', tags: ['raw'] }),
      dish('Abalone', '$12.75', 'Tender marinated abalone, per piece, with lemon, green pepper and red chili.', { photo: 'abalone', tags: ['raw'] }),
    ],
  },
  {
    id: 'platters', short: 'Platters', title: 'Combo Platters', intro: 'Built for the table, each with rice and seaweed wraps.',
    items: [
      dish('Gunsan Premium Platter', '$138.75', '2 large premium Gunsan crabs, 6 white shrimp, 4 red shrimp and 2 abalone. With 2 white rice and 2 seaweed wraps.', { photo: 'gunsan-platter', tags: ['raw'] }),
      dish('Soy Platter', '$89.75', '3 soy-marinated blue crabs, 6 white shrimp, 4 red shrimp and 2 abalone. With 2 white rice and 2 seaweed wraps.', { photo: 'soy-platter', tags: ['raw'] }),
      dish('Spicy Platter', '$89.75', '3 spicy marinated flower crabs, 6 white shrimp, 4 red shrimp and 2 abalone. With 2 white rice and 2 seaweed wraps.', { photo: 'spicy-platter', tags: ['raw', 'spicy'] }),
      dish('Half & Half', '$42.75', '2 soy-marinated blue crabs and 2 spicy marinated flower crabs. With 1 white rice and 1 seaweed wrap.', { photo: 'half-and-half', tags: ['raw', 'spicy'] }),
    ],
  },
  {
    id: 'sets', short: 'Sets', title: 'Special Sets', intro: 'A taste of everything for one, with steamed rice and roasted seaweed.',
    items: [
      dish('Soy Set', '$24.75', '1 soy-marinated crab, 1 wild Argentine red shrimp and 2 soy-marinated white shrimp.', { photo: 'soy-set', tags: ['raw'], note: 'Most Liked' }),
      dish('Spicy Set', '$24.75', '2 half-cut spicy marinated flower crabs, 1 wild Argentine red shrimp and 2 soy-marinated white shrimp.', { photo: 'spicy-set', tags: ['raw', 'spicy'] }),
      dish('Salmon Set', '$24.75', '3 pieces of soy-marinated salmon, 1 wild Argentine red shrimp and 2 soy-marinated white shrimp.', { photo: 'salmon-set', tags: ['raw'] }),
    ],
  },
  {
    id: 'soups', short: 'Soups', title: 'Soups & Stews', intro: 'Slow-simmered Korean soups and stews, served bubbling.',
    items: [
      dish('Gamjatang', '$27.75', 'Pork bone soup with potatoes and perilla seeds, simmered for hours into a rich, spicy broth. With rice.', { photo: 'gamjatang', tags: ['spicy'] }),
      dish('Galbi Tang', '$32.00', 'Beef short rib soup with glass noodles, scallion and shredded egg.', { photo: 'galbi-tang' }),
      dish('Samgyetang', '$29.75', 'Young whole chicken with ginseng, sticky rice and dates in a deep, comforting broth.', { photo: 'samgyetang' }),
      dish('Army Stew', '$28.00', 'Spicy kimchi stew with Spam, sausage, ramen, rice cakes and tofu.', { photo: 'army-stew', tags: ['spicy'] }),
      dish('Mushroom Doenjang Jjigae', '$25.75', 'Earthy soybean paste stew with assorted mushrooms, tofu and vegetables.', { photo: 'doenjang-jjigae' }),
      dish('Seolleongtang', '$21.00', 'Oxtail bone broth.', { photo: 'seolleongtang' }),
      dish('Dwaeji Gukbap', '$21.00', 'Pork bone broth soup.', { photo: 'dwaeji-gukbap' }),
    ],
  },
  {
    id: 'appetizers', short: 'Starters', title: 'Appetizers', intro: 'Crispy, chewy and made for sharing.',
    items: [
      dish('Jokbal + Memil Noodles', '$29.75', 'Thinly sliced braised pork hock with buckwheat noodles, sesame, julienned carrots and dipping sauces.', { photo: 'jokbal' }),
      dish('Seafood Pancake', '$22.00', 'Crispy Korean pancake with squid, shrimp, clam and scallion, with a home-style soy dip.', { photo: 'seafood-pancake' }),
      dish('Pork Belly Kimchi Pancake', '$18.00', 'Classic kimchi pancake with pork belly and crispy fried batter.', { photo: 'kimchi-pancake', tags: ['spicy'] }),
      dish('Korean Calamari', '$19.00', 'Lightly battered squid fried golden, with a spicy avocado citrus aioli.', { photo: 'calamari' }),
      dish('Spicy Chicken Feet', '$19.00', 'Braised chicken feet tossed in a fiery Korean chili, garlic and spice sauce.', { photo: 'chicken-feet', tags: ['spicy'] }),
      dish('Homemade Beef Mandoo', '$15.25', 'Four fried Korean beef dumplings.', { photo: 'mandoo' }),
      dish('Homemade Kimchi Mandoo', '$13.75', 'Four fried dumplings with kimchi, chives and glass noodles.', { photo: 'mandoo' }),
    ],
  },
  {
    id: 'mains', short: 'Mains', title: 'Mains', intro: 'Hot dishes for anyone who wants it cooked.',
    items: [
      dish('Abalone Congee', '$28.00', 'Rice porridge with tender abalone and vegetables, topped with butter-garlic charred abalone.', { photo: 'abalone-congee', note: 'Fan Favorite' }),
      dish('Mugeunji Kimchi Pork Ribs', '$42.00', 'Pork ribs braised with aged kimchi. Tender, rich and made for sharing.', { photo: 'kimchi-pork-ribs', tags: ['spicy'] }),
      dish('Grilled Pork Belly Ssam Set', '$40.00', 'Grilled pork belly with sautéed kimchi, lettuce wraps, scallion salad and spicy bean paste dip.', { photo: 'pork-belly-ssam' }),
      dish('BBQ Marinated LA Galbi', '$35.00', 'Beef ribeye in a sweet soy-garlic marinade, sautéed with onions and vegetables.', { photo: 'la-galbi' }),
      dish('Soy Marinated Salmon Bowl', '$35.00', 'Soy-marinated salmon with avocado, ikura, tobiko and cured egg yolk over rice. With miso soup.', { photo: 'salmon-bowl', tags: ['raw'] }),
      dish('Eel Deopbap', '$34.00', 'Grilled eel glazed in sweet soy over warm rice, with seasonal vegetables and a soft egg.', { photo: 'eel-deopbap' }),
      dish('Spicy Pork Belly', '$28.00', 'Pork belly in a gochujang garlic glaze with vegetables and rice cakes.', { photo: 'spicy-pork-belly', tags: ['spicy'] }),
      dish('Shrimp Kimchi Fried Rice', '$24.00', 'Kimchi fried rice with red and white shrimp, vegetables, Spam and seaweed, topped with a fried egg.', { photo: 'shrimp-fried-rice', tags: ['spicy'] }),
    ],
  },
  {
    id: 'sides', short: 'Sides', title: 'Rice, Sides & Drinks', intro: 'Everything you need to finish the crab properly.',
    items: [
      dish('Rice Thief Bowl', '$8.00', 'Rice topped with seaweed, fish roe, pickled radish, chopped red vegetables and sesame.', { photo: 'rice-thief-bowl', note: 'Most Liked' }),
      dish('White Rice', '$3.00', 'Light and fluffy steamed rice.', { photo: 'white-rice' }),
      dish('Seaweed Wrap', '$2.00', 'Roasted seaweed for wrapping crab and rice.', { photo: 'seaweed' }),
      dish('Shikhye Rice Punch', '$6.25', 'Sweet fermented rice punch with barley malt and dried jujube.', { photo: 'shikhye' }),
      dish('Soft Drinks', '$3.00', 'Coca-Cola, Diet Coke, Sprite or ginger ale.', { photo: 'sodas' }),
    ],
  },
]

// Four dishes featured on the home page, in order.
export const signatureNames = ['Soy Marinated Blue Crab', 'Gunsan Premium Platter', 'Soy Set', 'Abalone Congee']
export const signatures = signatureNames.map((name) => menu.flatMap((section) => section.items).find((item) => item.name === name))
