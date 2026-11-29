// Renders the animated version to MP4 (30fps, H.264, no audio) for feed and story.
// Usage: node marketing/eden-beauty-shop-bell/video.cjs [product.png] [logo.png]
const path = require('path')
const fs = require('fs')
const { execFileSync } = require('child_process')
const { chromium } = require('playwright')

const FPS = 30
;(async () => {
  const dir = __dirname
  const rel = (p) => (p ? path.relative(dir, path.resolve(p)) : '')
  const [photo, logo] = [rel(process.argv[2]), rel(process.argv[3])]
  const browser = await chromium.launch()
  for (const [format, height] of [['feed', 1350], ['story', 1920]]) {
    const frames = fs.mkdtempSync(path.join(require('os').tmpdir(), `bell-${format}-`))
    const page = await browser.newPage({ viewport: { width: 1080, height }, deviceScaleFactor: 1 })
    const qs = new URLSearchParams({ format, anim: '1', ...(photo && { img: photo }), ...(logo && { logo }) })
    await page.goto(`file://${path.join(dir, 'ad.html')}?${qs}`)
    await page.evaluate(() => document.fonts.ready)
    await page.waitForFunction(() => [...document.images].every((i) => i.complete))
    const total = Math.round((await page.evaluate(() => window.duration)) * FPS)
    for (let i = 0; i < total; i++) {
      await page.evaluate((t) => window.seek(t), i / FPS)
      await page.screenshot({ path: path.join(frames, `${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 })
    }
    const out = path.join(dir, `bell-gift-${format}-1080x${height}.mp4`)
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(frames, '%04d.jpg'),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', out])
    fs.rmSync(frames, { recursive: true, force: true })
    console.log('saved', out, `${total} frames`)
    await page.close()
  }
  await browser.close()
})()
