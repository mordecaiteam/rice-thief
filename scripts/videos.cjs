// Encodes every site video from ../source-video into src/assets/video as silent VP9 WebM with WebP posters.
// Run from site/: node scripts/videos.cjs   (needs the ffmpeg-static dev dependency)
const { spawnSync } = require('node:child_process')
const { mkdirSync, rmSync } = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const sharp = require('sharp')
const ffmpeg = require('ffmpeg-static')

const src = path.resolve(__dirname, '../../source-video')
const out = path.resolve(__dirname, '../src/assets/video')
const tmp = path.join(os.tmpdir(), 'rice-thief-video')
mkdirSync(out, { recursive: true })
mkdirSync(tmp, { recursive: true })

function run(args) {
  const result = spawnSync(ffmpeg, ['-v', 'error', '-y', ...args], { stdio: 'inherit' })
  if (result.status !== 0) throw new Error('ffmpeg failed: ' + args.join(' '))
}

// Two-pass VP9 so each file lands near its byte budget.
function encode({ input, filter, complex, bitrate, file }) {
  const log = path.join(tmp, file)
  const video = complex ? ['-filter_complex', complex, '-map', '[v]'] : ['-vf', filter]
  const common = [...input, ...video, '-an', '-c:v', 'libvpx-vp9', '-b:v', bitrate, '-maxrate', Math.round(parseInt(bitrate) * 1.3) + 'k',
    '-bufsize', Math.round(parseInt(bitrate) * 2) + 'k', '-deadline', 'good', '-cpu-used', '2', '-row-mt', '1', '-pix_fmt', 'yuv420p', '-passlogfile', log]
  run([...common, '-pass', '1', '-f', 'webm', os.platform() === 'win32' ? 'NUL' : '/dev/null'])
  run([...common, '-pass', '2', path.join(out, file)])
}

async function poster(input, at, filter, file, width) {
  const png = path.join(tmp, file + '.png')
  run(['-ss', String(at), ...input, '-frames:v', '1', '-vf', filter, png])
  await sharp(png).resize(width).webp({ quality: 70 }).toFile(path.join(out, file))
}

// Gallery clips: [file, source, start seconds]. Square crops from the upper part of each frame, which keeps creator captions out.
const inf = 'tiktok/infatuation_nyc-7200212955894648110.mp4'
const clips = [
  ['clip-crab-rice', inf, 43.5],
  ['clip-soy-pour', inf, 14],
  ['clip-table-spread', inf, 16.8],
  ['clip-salmon', inf, 25],
  ['clip-crab-open', inf, 37.6],
  ['clip-spicy-crab', 'tiktok/itsjulianmu-7195747990810971438.mp4', 30],
  ['clip-stew', 'tiktok/munchieswithstephh-7617630371139685663.mp4', 6],
]

;(async () => {
  const only = process.argv[2]

  if (!only || only === 'hero') {
    // Phones: the full portrait reel. clean_reel.py removes its burned-in caption first.
    const mobile = ['-i', path.join(src, 'gunsan-platter-clean.mp4')]
    encode({ input: mobile, filter: 'scale=576:1024', bitrate: '340k', file: 'hero-mobile.webm' })
    await poster(mobile, 0, 'scale=576:1024', 'hero-mobile-poster.webp', 576)

    // Desktop: storefront, platter, crab lifted and squeezed over rice. Cropped above the burned-in subtitles.
    const desktop = ['-i', path.join(src, 'elny-ricethief.mp4')]
    const cuts = [[8.6, 10.8], [77.3, 79.9], [87.0, 89.6], [95.0, 97.6]]
    const complex = cuts.map(([a, b], i) => `[0:v]trim=${a}:${b},setpts=PTS-STARTPTS[c${i}]`).join(';') +
      ';' + cuts.map((_, i) => `[c${i}]`).join('') + `concat=n=${cuts.length}:v=1:a=0,crop=1920:920:0:0,scale=1280:614,fps=30,format=yuv420p[v]`
    encode({ input: desktop, complex, bitrate: '220k', file: 'hero-desktop.webm' })
    await poster(desktop, 8.6, 'crop=1920:920:0:0', 'hero-desktop-poster.webp', 1280)
  }

  if (!only || only === 'clips') {
    for (const [name, file, start] of clips) {
      const input = ['-ss', String(start), '-t', '4', '-i', path.join(src, file)]
      const crop = 'crop=iw:iw:0:ih*0.1'
      encode({ input, filter: `${crop},scale=400:400,fps=30`, bitrate: '190k', file: name + '.webm' })
      encode({ input, filter: `${crop},scale=720:720,fps=30`, bitrate: '520k', file: name + '-lg.webm' })
      await poster(['-i', path.join(src, file)], start, crop, name + '.webp', 400)
    }
  }

  rmSync(tmp, { recursive: true, force: true })
  console.log('Videos written to', out)
})()
