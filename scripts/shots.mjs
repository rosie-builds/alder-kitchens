import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const URL = process.env.URL || 'http://127.0.0.1:4173/'
const OUT = process.env.OUT || 'shots'
mkdirSync(OUT, { recursive: true })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null })

async function shoot(page, prefix, targets, opts = {}) {
  await page.goto(URL, { waitUntil: 'load', timeout: 30000 })
  await page.evaluate(() => document.fonts.ready)
  await sleep(1200)
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < total; y += 700) {
    await page.evaluate((v) => window.scrollTo(0, v), y)
    await sleep(80)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await sleep(700)

  let i = 0
  for (const [name, sel, extra] of targets) {
    i += 1
    const ok = await page.evaluate((s, ex) => {
      const el = document.querySelector(s)
      if (!el) return false
      const y = el.getBoundingClientRect().top + window.scrollY - 8 + (ex || 0)
      window.scrollTo(0, Math.max(0, y))
      return true
    }, sel, extra || 0)
    if (!ok) { console.log('missing', sel); continue }
    await sleep(opts.delay || 700)
    await page.screenshot({ path: `${OUT}/${prefix}${String(i).padStart(2, '0')}-${name}.png` })
    console.log('shot', prefix + name)
  }
}

const d = await browser.newPage()
await d.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await shoot(d, '', [
  ['hero', '.hero', 0],
  ['work', '.work', -20],
  ['sketch', '.sketch', 40],
  ['kitchens', '.kitchens', 60],
  ['ways', '.ways', 40],
  ['process', '.process', 40],
  ['enquiry', '.enq', 40],
  ['project', '.proj', 40],
  ['areas', '.areas', 40],
  ['faq', '.faq', 40],
  ['footer', '.foot', -120],
])

// modal
await d.evaluate(() => window.scrollTo(0, 0))
await sleep(400)
await d.click('.hdr__cta')
await sleep(1000)
await d.screenshot({ path: `${OUT}/modal-1.png` })
await d.click('.opt')
await sleep(900)
await d.screenshot({ path: `${OUT}/modal-2.png` })
await d.type('.mfield input', '6012')
await d.click('.modal__submit')
await sleep(900)
await d.screenshot({ path: `${OUT}/modal-3.png` })
console.log('modal ok')
await d.close()

const m = await browser.newPage()
await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
await shoot(m, 'm-', [
  ['hero', '.hero', 0],
  ['work', '.work', -10],
  ['sketch', '.sketch', 30],
  ['kitchens', '.kitchens', 40],
  ['ways', '.ways', 20],
  ['enquiry', '.enq', 20],
  ['project', '.proj', 20],
  ['footer', '.foot', -60],
])
await m.close()
browser.disconnect()
console.log('done')
