// Published coverage of Rice Thief, newest first. Headlines and dates as published; summaries are our own words.
// mark: the phrase in the headline that gets highlighted on the Our Story page.
import eater from '../assets/logos/eater.webp'
import grubStreet from '../assets/logos/grub-street.webp'
import infatuation from '../assets/logos/infatuation.webp'

export const outlets = {
  eater: { name: 'Eater NY', logo: eater, width: 480, height: 236 },
  grubStreet: { name: 'Grub Street', logo: grubStreet, width: 300, height: 300 },
  infatuation: { name: 'The Infatuation', logo: infatuation, width: 480, height: 211 },
}

export const articles = [
  {
    outlet: 'grubStreet', date: 'December 16, 2025', author: 'Tammie Teclemariam',
    headline: 'This Seafood Tower Is Actually Interesting',
    mark: 'Actually Interesting',
    summary: 'On the seafood tower built around the soy-marinated crab.',
    href: 'https://www.grubstreet.com/article/rice-thief-seafood-tower-nyc.html',
  },
  {
    outlet: 'eater', date: 'January 2, 2025',
    headline: 'New NYC Restaurant Openings: January 2025',
    mark: 'January 2025',
    summary: 'The Rice Thief team opens Sinsa, a wine bar in the East Village.',
    href: 'https://ny.eater.com/2025/1/2/24325171/nyc-new-restaurant-openings-january-2025',
  },
  {
    outlet: 'infatuation', date: 'July 9, 2024', author: 'Molly Fitzpatrick', rating: '8.6',
    headline: 'At Rice Thief, soy-marinated raw crab is the star',
    mark: 'is the star',
    summary: 'The full review of the Long Island City dining room.',
    href: 'https://www.theinfatuation.com/new-york/reviews/rice-thief',
  },
  {
    outlet: 'eater', date: 'January 11, 2024', author: 'Emma Orlow',
    headline: 'This Secret Korean Crab Delivery Is Opening a Restaurant',
    mark: 'Opening a Restaurant',
    summary: 'From delivery-only to a full dining room on 30th Street.',
    href: 'https://ny.eater.com/2024/1/11/24025809/rice-thief-restaurant-opening-queens-korean-long-island-city',
  },
  {
    outlet: 'grubStreet', date: 'March 22, 2023', author: 'E. Alex Jung',
    headline: 'Ganjang Gejang Is Not for the Timid',
    mark: 'Not for the Timid',
    summary: 'A search for superior soy-marinated crab.',
    href: 'https://www.grubstreet.com/2023/03/the-year-i-ate-new-york-ganjang-gejang.html',
  },
  {
    outlet: 'eater', date: 'January 17, 2023', author: 'Emma Orlow',
    headline: 'The Secret Korean Crab Delivery You Need to Know About',
    mark: 'Need to Know About',
    summary: 'The first big feature on the family and its marinade.',
    href: 'https://ny.eater.com/2023/1/17/23554239/rice-thief-korean-crab-delivery-opening',
  },
]

// Lists from The Infatuation that include Rice Thief.
export const accolades = [
  { title: 'NYC\'s Best New Restaurants Of 2024', href: 'https://www.theinfatuation.com/new-york/guides/best-new-restaurants-new-york-2024' },
  { title: 'The 25 Best New Dishes Of 2024', href: 'https://www.theinfatuation.com/new-york/guides/best-new-dishes-nyc-2024' },
  { title: 'The Best Seafood Restaurants In NYC', href: 'https://www.theinfatuation.com/new-york/guides/best-seafood-restaurants-nyc' },
]

// One short verbatim line from each outlet, linked to the full article.
export const critics = [
  { outlet: 'infatuation', quote: 'Rice Thief makes some of the prettiest food we\'ve eaten in recent memory.', credit: 'Molly Fitzpatrick', rating: '8.6', href: 'https://www.theinfatuation.com/new-york/reviews/rice-thief' },
  { outlet: 'grubStreet', quote: 'In an ocean of sameness, Rice Thief\'s raw-bar platter stands out.', credit: 'Underground Gourmet', href: 'https://www.grubstreet.com/article/rice-thief-seafood-tower-nyc.html' },
  { outlet: 'eater', quote: 'Soy-marinated crab is the star at Rice Thief.', credit: 'Eater NY', href: 'https://ny.eater.com/2023/1/17/23554239/rice-thief-korean-crab-delivery-opening' },
]
