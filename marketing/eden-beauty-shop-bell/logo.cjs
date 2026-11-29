// Renders logo.html to a transparent PNG: node marketing/eden-beauty-shop-bell/logo.cjs
const path = require('path')
const { chromium } = require('playwright')
;(async () => {
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: 2000, height: 675 } })
  await p.goto('file://' + path.join(__dirname, 'logo.html'))
  await p.evaluate(() => document.fonts.ready)
  await p.locator('.badge').screenshot({ path: path.join(__dirname, 'logo-beautyshop.png'), omitBackground: true })
  await b.close()
  console.log('saved logo-beautyshop.png')
})()
