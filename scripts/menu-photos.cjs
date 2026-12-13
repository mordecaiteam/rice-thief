// Dish photos from the restaurant's Uber Eats menu, plus rice and seaweed cropped from the platter photo.
// Each gets a square tile and a full-frame -lg version. Run from site/: node scripts/menu-photos.cjs
const sharp = require('sharp')
const src = '../source-photos/ubereats/'
const out = 'src/assets/dishes/'
const names = ['gunsan-crab', 'soy-salmon', 'scallops', 'abalone', 'salmon-set', 'seolleongtang', 'dwaeji-gukbap', 'seafood-pancake', 'kimchi-pancake', 'calamari',
  'chicken-feet', 'mandoo', 'kimchi-pork-ribs', 'pork-belly-ssam', 'la-galbi', 'salmon-bowl', 'eel-deopbap', 'spicy-pork-belly', 'shrimp-fried-rice', 'shikhye']
// Square crops that need to sit off center or closer in.
const crops = { calamari: { left: 0, top: 0, width: 440, height: 440 }, abalone: { left: 170, top: 55, width: 320, height: 320 }, 'eel-deopbap': { left: 113, top: 40, width: 360, height: 360 } }
const platter = '../source-photos/first_time_img.avif'

;(async () => {
  for (const name of names) {
    const tile = crops[name] ? sharp(src + name + '.jpg').extract(crops[name]) : sharp(src + name + '.jpg')
    await tile.resize(440, 440).webp({ quality: 72 }).toFile(out + name + '.webp')
    const { width, height } = await sharp(src + name + '.jpg').webp({ quality: 80 }).toFile(out + name + '-lg.webp')
    console.log(name, width, height)
  }
  for (const [name, area] of [['white-rice', { left: 2560, top: 0, width: 850, height: 850 }], ['seaweed', { left: 2750, top: 900, width: 1250, height: 1250 }]]) {
    await sharp(platter).extract(area).resize(440).webp({ quality: 72 }).toFile(out + name + '.webp')
    await sharp(platter).extract(area).resize(850).webp({ quality: 76 }).toFile(out + name + '-lg.webp')
  }
  // Three soda photos side by side in one square.
  const glass = async (name) => sharp(await sharp(src + name + '.jpg').trim({ threshold: 12 }).toBuffer()).resize({ height: 560, width: 270, fit: 'inside' }).toBuffer({ resolveWithObject: true })
  const layers = []
  for (const [index, name] of ['coke', 'diet-coke', 'sprite'].entries()) {
    const { data, info } = await glass(name)
    layers.push({ input: data, left: Math.round(155 + index * 270 - info.width / 2), top: 690 - info.height })
  }
  const sodas = await sharp({ create: { width: 850, height: 850, channels: 3, background: '#fff' } }).composite(layers).png().toBuffer()
  await sharp(sodas).resize(440).webp({ quality: 74 }).toFile(out + 'sodas.webp')
  await sharp(sodas).webp({ quality: 78 }).toFile(out + 'sodas-lg.webp')
})()
