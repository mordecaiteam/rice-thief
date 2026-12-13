// One-off: converts the source photos into WebP sizes used by the site. Run with: node scripts/images.cjs
const sharp = require('sharp')
const potrace = require('potrace')
const fs = require('fs')
const { execFileSync } = require('child_process')
const ffmpeg = require('ffmpeg-static')
const src = '../source-photos/'
const out = 'src/assets/'
const dishes = ['abalone-congee','army-stew','doenjang-jjigae','galbi-tang','gamjatang','gunsan-platter','half-and-half','jokbal','red-shrimp','rice-thief-bowl','samgyetang','soy-crab','soy-platter','soy-set','spicy-crab','spicy-platter','spicy-set','white-shrimp']
;(async () => {
  for (const d of dishes) {
    await sharp(src + d + '.jpg').resize(560, 560).webp({ quality: 70 }).toFile(out + 'dishes/' + d + '.webp')
    await sharp(src + d + '.jpg').resize(1200, 1200).webp({ quality: 76 }).toFile(out + 'dishes/' + d + '-lg.webp')
  }
  await sharp(src + 'soy-platter.jpg').extract({ left: 0, top: 330, width: 1600, height: 900 }).webp({ quality: 66 }).toFile(out + 'photos/menu-hero.webp')
  for (const [f, n] of [['ig-1', 'dining-room'], ['ig-3', 'crab-roe'], ['ig-4', 'table-spread']]) {
    await sharp(src + f + '.jpg').webp({ quality: 74 }).toFile(out + 'photos/' + n + '.webp')
  }
  await sharp(src + 'first_time_img.avif').resize(960).webp({ quality: 68 }).toFile(out + 'photos/first_time_img.webp')
  await sharp(src + 'gunsan-platter.jpg').resize(1600, 900, { position: 'centre' }).webp({ quality: 66 }).toFile(out + 'photos/platter-wide.webp')
  // Stills from the ELNY video, cropped above its subtitles.
  for (const [n, at] of [['storefront', 11.2], ['tables', 46], ['lattice', 51.5], ['takeout', 73.6], ['storefront-wide', 11.2]]) {
    const png = execFileSync(ffmpeg, ['-v', 'error', '-ss', String(at), '-i', '../source-video/elny-ricethief.mp4', '-frames:v', '1', '-vf', 'crop=1920:920:0:0', '-f', 'image2pipe', '-c:v', 'png', '-'], { maxBuffer: 1e8 })
    await sharp(png).resize(n === 'lattice' || n === 'storefront-wide' ? 1800 : 1200).webp({ quality: 70 }).toFile(out + 'photos/' + n + '.webp')
  }
  await sharp(src + 'header.jpg').resize(1200, 630, { position: 'centre' }).jpeg({ quality: 80, mozjpeg: true }).toFile('public/og-image.jpg')
  // Logo: trace the Instagram mark to a crisp vector.
  const big = await sharp(src + 'ig-logo.jpg').resize(1200).threshold(140).png().toBuffer()
  potrace.trace(big, { threshold: 128, turdSize: 40, optTolerance: 0.4 }, (err, svg) => {
    if (err) throw err
    fs.writeFileSync(out + 'logo-raw.svg', svg)
  })
})()
