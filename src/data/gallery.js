// Photos from Rice Thief's online ordering page and @ricethief.nyc. Confirm permission with the owner before launch.
// src is the tile shown in grids. full is the larger version, loaded only when a visitor enlarges it.
import diningRoom from '../assets/photos/dining-room.webp'
import crabRoe from '../assets/photos/crab-roe.webp'
import tableSpread from '../assets/photos/table-spread.webp'

const dishes = import.meta.glob('../assets/dishes/*.webp', { eager: true, import: 'default' })
const dishPhoto = (file, alt) => ({
  type: 'image', alt, width: 560, height: 560,
  src: dishes[`../assets/dishes/${file}.webp`],
  full: dishes[`../assets/dishes/${file}-lg.webp`], fullWidth: 1200, fullHeight: 1200,
})
const videos = import.meta.glob('../assets/video/clip-*', { eager: true, import: 'default' })
// Short loops cut from TikToks about Rice Thief (The Infatuation and NYC food creators). Confirm permission before launch.
const clip = (name, alt) => ({
  type: 'video', alt, width: 400, height: 400, fullWidth: 720, fullHeight: 720,
  src: videos[`../assets/video/${name}.webm`], full: videos[`../assets/video/${name}-lg.webm`], poster: videos[`../assets/video/${name}.webp`],
})
const photo = (src, width, height, alt) => ({ type: 'image', src, full: src, width, height, fullWidth: width, fullHeight: height, alt })

export const gallery = [
  clip('clip-crab-rice', 'Wrapping crab and rice in roasted seaweed'),
  dishPhoto('gunsan-platter', 'Gunsan premium platter with crab, shrimp and abalone'),
  photo(diningRoom, 512, 640, 'The Rice Thief dining room with wood lattice walls and a long bench'),
  dishPhoto('soy-crab', 'Soy-marinated blue crab with lemon and jalapeño'),
  dishPhoto('gamjatang', 'Gamjatang pork bone soup in a stone pot'),
  photo(crabRoe, 512, 640, 'A hand holding soy-marinated crab with roe over rice'),
  dishPhoto('red-shrimp', 'Wild Argentine red shrimp in soy marinade'),
  dishPhoto('spicy-crab', 'Spicy marinated flower crab'),
  clip('clip-soy-pour', 'Pouring soy marinade over crab and shrimp'),
  dishPhoto('abalone-congee', 'Abalone congee in a speckled bowl'),
  photo(tableSpread, 515, 640, 'A full table of marinated crab, shrimp and side dishes'),
  clip('clip-table-spread', 'A tray of soy-marinated crab with jalapeño and lemon'),
  dishPhoto('half-and-half', 'Half and half platter with soy and spicy crab, rice and seaweed'),
  dishPhoto('rice-thief-bowl', 'Rice Thief bowl with fish roe, pickled radish and seaweed'),
  clip('clip-spicy-crab', 'Spicy marinated crab with lemon'),
  dishPhoto('samgyetang', 'Samgyetang ginseng chicken soup'),
  clip('clip-crab-open', 'Opening a soy-marinated blue crab'),
  dishPhoto('jokbal', 'Sliced jokbal pork hock with buckwheat noodles'),
  clip('clip-salmon', 'Pulling a soy-marinated shrimp from its shell'),
  dishPhoto('white-shrimp', 'Soy-marinated white shrimp with lemon'),
  dishPhoto('galbi-tang', 'Galbi tang short rib soup'),
  dishPhoto('soy-platter', 'Soy platter with blue crab, shrimp and abalone'),
  clip('clip-stew', 'Bubbling Korean stew in a stone pot'),
]
