// Renders the feed ad (1080×1350) and the story (1080×1920) to PNG.
// Usage:  node marketing/eden-beauty-shop-bell/render.cjs [product.png] [logo.png]
const path = require('path')
const { chromium } = require('playwright')

;(async () => {
  const dir = __dirname
  const rel = (p) => (p ? path.relative(dir, path.resolve(p)) : '')
  const [photo, logo] = [rel(process.argv[2]), rel(process.argv[3])]
  const browser = await chromium.launch()
  for (const [format, height] of [['feed', 1350], ['story', 1920]]) {
    const page = await browser.newPage({ viewport: { width: 1080, height }, deviceScaleFactor: 1 })
    const qs = new URLSearchParams({ format, ...(photo && { img: photo }), ...(logo && { logo }) })
    await page.goto(`file://${path.join(dir, 'ad.html')}?${qs}`)
    await page.evaluate(() => document.fonts.ready)
    await page.waitForFunction(() => [...document.images].every((i) => i.complete))
    await page.waitForTimeout(300)
    const out = path.join(dir, `bell-gift-${format}-${1080}x${height}.png`)
    await page.screenshot({ path: out })
    console.log('saved', out)
  }
  await browser.close()
})()
