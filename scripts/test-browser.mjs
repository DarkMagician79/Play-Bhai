// Browser checks on dist. Every test gets its own context, so they run side by side.
import { chromium } from 'playwright'
import fs from 'node:fs'
import { serve } from './serve.mjs'

const reg = JSON.parse(fs.readFileSync(new URL('../src/data/platforms.json', import.meta.url), 'utf8'))
const PORT = 4987; const base = `http://localhost:${PORT}`
const server = await serve('dist', PORT)
const browser = await chromium.launch()
const pages = ['/', '/how-to-play/', '/how-to-play/rummy/', '/how-to-play/slots/', '/how-to-play/spin/', '/how-to-play/arcade/', '/how-to-play/bingo/', '/how-to-play/mixed/', '/how-to-play/tambola/', '/how-to-play/tambola-tickets/', '/how-to-play/tambola-numbers/', '/how-to-play/tambola-games-for-kitty/', '/how-to-play/tambola-themes/', '/answers/', '/about/', '/missing-page/']
const want = { 320: 142, 360: 156, 390: 171, 430: 191, 768: 340, 1024: 444, 1440: 564 }
const tests = []
const test = (name, opt, fn) => tests.push({ name, opt, fn })
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${m}: got ${JSON.stringify(a)}, expected ${JSON.stringify(b)}`) }
const yes = (c, m) => { if (!c) throw new Error(m) }
const shown = p => p.locator('.card:visible').count()

for (const [w, cardW] of Object.entries(want)) {
  test(`layout ${w}px`, { viewport: { width: +w, height: 900 } }, async p => {
    for (const path of pages) {
      await p.goto(base + path)
      const over = await p.evaluate(() => {
        const bad = [...document.querySelectorAll('main *, header *, footer *')].filter(e => { if (e.closest('.chips, .vh, .sprite, .props, .roller, .six, .ball') || !e.checkVisibility()) return false; const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1 }).map(e => e.className || e.tagName)
        return { page: document.documentElement.scrollWidth - innerWidth, bad: bad.slice(0, 3) }
      })
      yes(over.page <= 0 && !over.bad.length, `${path} overflows ${JSON.stringify(over)}`)
    }
    await p.goto(base + '/')
    while (await p.locator('#more').isVisible()) await p.locator('#more').click()
    const r = await p.evaluate(() => {
      const box = e => e.getBoundingClientRect()
      const cs = [...document.querySelectorAll('.card')]
      const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
      return {
        n: cs.length, cols: new Set(cs.map(c => c.offsetLeft)).size, touching: cs.filter((c, i) => i % 2 && hit(box(c), box(cs[i - 1]))).length, w: Math.round(box(cs[0]).width),
        small: cs.flatMap(c => [...c.querySelectorAll('button,a')]).filter(b => box(b).height < 43.5 || box(b).width < 43.5).length,
        clipped: cs.flatMap(c => [...c.querySelectorAll('.btn,h3')]).filter(b => b.scrollWidth > b.clientWidth + 1).map(b => b.textContent),
        overlap: cs.filter(c => hit(box(c.querySelector('.logo')), box(c.querySelector('.save'))) || hit(box(c.querySelector('h3')), box(c.querySelector('.save')))).length,
        uneven: cs.filter((c, i) => i % 2 && Math.abs(box(c.querySelector('.actions')).bottom - box(cs[i - 1].querySelector('.actions')).bottom) > 1).length
      }
    })
    eq(r, { n: 61, cols: 2, touching: 0, w: cardW, small: 0, clipped: [], overlap: 0, uneven: 0 }, 'directory')
  })
}
test('one column below 310px', { viewport: { width: 300, height: 700 } }, async p => {
  await p.goto(base + '/')
  eq(await p.evaluate(() => getComputedStyle(document.querySelector('#grid')).gridTemplateColumns.split(' ').length), 1, 'columns')
})
test('200% text zoom does not overflow', { viewport: { width: 390, height: 844 } }, async p => {
  for (const path of ['/', '/how-to-play/rummy/', '/how-to-play/tambola/', '/how-to-play/tambola-numbers/', '/answers/']) {
    await p.goto(base + path); await p.evaluate(() => { document.documentElement.style.setProperty('font-size', '200%') })
    yes(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} overflows at 200%`)
  }
})
test('search', {}, async p => {
  await p.goto(base + '/')
  const names = async q => { await p.fill('#q', q); await p.waitForTimeout(160); return p.locator('.card:visible h3').allTextContents() }
  eq(await names('123rummy'), ['123 Rummy'], '123rummy'); eq(await names('JAI-HO 9 1'), ['Jaiho 91'], 'spacing')
  eq(await names('rummyzip9.com'), ['Rummy Zip'], 'domain'); eq(await names('https://www.cashrummy777.com/?code=x'), ['Cash Rummy'], 'full address')
  eq(await names('zzzz'), [], 'no result'); yes(await p.locator('#empty').isVisible(), 'empty state')
  await p.click('#empty-reset'); eq(await shown(p), 12, 'after reset')
  await p.fill('#q', 'yes spin'); await p.waitForTimeout(160); await p.locator('#quick a').first().click()
  yes(await p.locator('#yes-spin').evaluate(e => e.classList.contains('found')), 'quick result reveals card')
})
test('filters, batches, deep links', {}, async p => {
  await p.goto(base + '/')
  eq(await shown(p), 12, 'first batch'); await p.click('#more'); eq(await shown(p), 24, 'second batch')
  for (const k of ['yono', 'rummy', 'slots', 'spin', 'jaiho', 'arcade', 'others']) {
    await p.click(`[data-cat=${k}]`)
    const n = reg.filter(x => x.categories.includes(k)).length
    eq(await shown(p), Math.min(12, n), k); yes((await p.textContent('#count')).includes(`of ${n} `), `${k} count`)
    eq(await p.locator('[data-practice]:visible').count(), 1, `${k} practice`)
  }
  yes(p.url().includes('category=others'), 'state in address')
  const last = [...reg].sort((a, b) => a.order - b.order).at(-1)
  await p.goto(base + '/?x=1#' + last.slug); yes(await p.locator('#' + last.slug).isVisible(), 'deep link to last card')
  await p.goto(base + '/?category=rummy#platforms'); eq(await p.locator('[data-cat=rummy]').getAttribute('aria-pressed'), 'true', 'filter from address')
  await p.selectOption('#sort', 'az'); eq(await p.locator('.card:visible h3').first().textContent(), '123 Rummy', 'A to Z')
})
test('return keeps filter, batch and scroll', {}, async p => {
  await p.goto(base + '/'); await p.click('[data-cat=rummy]'); await p.click('#more'); const n = await shown(p)
  await p.locator('.card:visible').nth(n - 1).scrollIntoViewIfNeeded(); await p.waitForTimeout(400)
  const y = await p.evaluate(() => scrollY)
  await p.locator('.card:visible .guide').nth(n - 1).click(); await p.click('[data-full]'); await p.waitForURL('**/rummy/'); await p.goBack(); await p.waitForTimeout(400)
  eq(await shown(p), n, 'batch'); yes(Math.abs(await p.evaluate(() => scrollY) - y) < 60, 'scroll position')
})
test('bookmarks persist', {}, async p => {
  await p.goto(base + '/'); await p.click('#101z .save, [id="101z"] .save').catch(() => p.locator('[id="101z"] .save').click())
  await p.reload(); eq(await p.textContent('[data-count]'), '1', 'count')
  await p.click('[data-saved]'); eq(await p.locator('.card:visible h3').allTextContents(), ['101Z'], 'saved view')
  await p.locator('[id="101z"] .save').click(); yes(await p.locator('#empty').isVisible(), 'empty saved view')
})
test('works with storage blocked', {}, async p => {
  await p.addInitScript(() => { for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(window, k, { get () { throw new Error('blocked') } }) })
  await p.goto(base + '/'); await p.locator('.save').first().click()
  eq(await p.textContent('[data-count]'), '1', 'memory list'); yes((await p.textContent('#count')).includes('this visit only'), 'storage message')
})
test('download dialog: all links exact', {}, async p => {
  await p.goto(base + '/'); while (await p.locator('#more').isVisible()) await p.locator('#more').click()
  const got = await p.evaluate(() => [...document.querySelectorAll('.dl-open')].map(b => { b.click(); const g = document.querySelector('[data-go]'); const o = [b.closest('.card').id, g.getAttribute('href'), document.querySelector('[data-host]').textContent, document.querySelector('[data-shared]').hidden]; document.querySelector('#dl-dialog').close(); return o }))
  for (const [slug, href, host, noWarn] of got) {
    const r = reg.find(x => x.slug === slug); const bare = u => new URL(u).hostname.replace(/^www\./, '')
    eq([href, host], [r.referralUrl, new URL(r.referralUrl).hostname], slug)
    eq(noWarn, reg.filter(x => bare(x.referralUrl) === bare(r.referralUrl)).length === 1, `${slug} shared warning`)
  }
  eq(got.length, reg.filter(r => r.review.state !== 'hold').length, 'live links')
})
test('dialog keyboard, focus and copy', { permissions: ['clipboard-read', 'clipboard-write'] }, async p => {
  await p.goto(base + '/'); const b = p.locator('.dl-open').first(); await b.focus(); await p.keyboard.press('Enter')
  yes(await p.locator('#dl-dialog').isVisible(), 'opens'); await p.click('[data-copy]')
  eq(await p.evaluate(() => navigator.clipboard.readText()), await p.locator('[data-go]').getAttribute('href'), 'copied text')
  await p.keyboard.press('Escape'); yes(await b.evaluate(e => e === document.activeElement), 'focus returns')
  await b.click(); await p.locator('#dl-dialog [data-close]').click(); yes(!(await p.locator('#dl-dialog').isVisible()), 'cancel')
})
test('blocked clipboard offers the link', {}, async p => {
  await p.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('no')) } }))
  await p.goto(base + '/'); await p.locator('.dl-open').first().click(); await p.click('[data-copy]')
  eq(await p.inputValue('[data-copied] input'), await p.locator('[data-go]').getAttribute('href'), 'fallback')
})
test('continue is the only step that leaves', {}, async (p, c) => {
  const out = []; await c.route(u => !u.href.startsWith(base) && !u.href.startsWith('https://www.googletagmanager.com/gtm.js'), r => { out.push(r.request().url()); return r.abort() })
  await p.goto(base + '/'); await p.locator('.dl-open').first().click(); eq(out, [], 'before continue')
  const href = await p.locator('[data-go]').getAttribute('href')
  await Promise.all([c.waitForEvent('page'), p.click('[data-go]')]); await p.waitForTimeout(300); eq(out[0], href, 'requested address')
})
test('practice: first rummy move as planned', {}, async p => {
  await p.goto(base + '/'); const f = p.locator('[data-practice=rummy]'); const s = f.locator('.step.on')
  const say = () => s.locator('[role=status]').textContent()
  await s.getByRole('button', { name: '7 of clubs' }).click(); eq(await say(), 'Right number, different suit. Look for a heart.', 'wrong suit')
  await s.getByRole('button', { name: '6 of spades' }).click(); eq(await say(), 'That repeats the six. Look for the next heart.', 'repeat')
  yes(!(await s.locator('[data-next]').isVisible()), 'next waits for the answer')
  await s.getByRole('button', { name: '7 of hearts' }).click(); eq(await say(), 'That’s a run. All three hearts are in order.', 'right')
  await f.locator('[data-skip]').click(); yes(await p.evaluate(() => document.activeElement.id === 'q'), 'skip focuses search')
  await p.reload(); yes(!(await f.isVisible()), 'skip remembered')
})
test('number caller: 90 different numbers, refresh, two-press reset', { viewport: { width: 360, height: 800 } }, async p => {
  await p.goto(base + '/how-to-play/tambola-numbers/')
  const big = p.locator('[data-big]'); const draw = p.locator('[data-draw]'); const clear = p.locator('[data-clear]')
  yes(await clear.isHidden(), 'no reset before the first call')
  const got = []
  for (let i = 0; i < 40; i++) { await draw.click(); got.push(+await big.textContent()) }
  await p.reload(); eq(+await big.textContent(), got.at(-1), 'kept after a refresh'); eq(await p.locator('.board90 .hit').count(), 40, 'board after a refresh')
  for (let i = 0; i < 50; i++) { await draw.click(); got.push(+await big.textContent()) }
  eq([...got].sort((a, b) => a - b), Array.from({ length: 90 }, (_, i) => i + 1), 'every number once')
  yes(await draw.isDisabled(), 'stops at 90'); eq(await p.textContent('[data-left]'), 'All 90 called', 'count')
  await clear.click(); eq(await p.locator('.board90 .hit').count(), 90, 'one press keeps the game'); await clear.click()
  eq(await p.locator('.board90 .hit').count(), 0, 'cleared'); eq(await big.textContent(), 'Ready', 'ready again')
})
test('ticket PDF downloads', {}, async p => {
  await p.goto(base + '/how-to-play/tambola-tickets/')
  const r = await p.request.get(base + await p.locator('.answer .btn.gold').getAttribute('href')); eq(r.status(), 200, 'PDF'); eq((await r.body()).subarray(0, 5).toString(), '%PDF-', 'PDF content')
})
for (const k of ['rummy', 'slots', 'spin', 'arcade', 'bingo', 'mixed', 'tambola']) test(`practice round: ${k}`, { viewport: { width: 360, height: 800 } }, async p => {
  await p.goto(`${base}/how-to-play/${k}/`); const f = p.locator('[data-practice]'); const s = f.locator('.step.on')
  const h = (await f.boundingBox()).height
  for (let turn = 0; turn < 2; turn++) {
    for (let n = 1; n <= 3; n++) {
      eq(await f.locator('[data-now]').textContent(), `Ball ${n} of 3`, 'progress')
      // First pass: miss once on move 2. Second pass: keyboard only, no misses.
      if (!turn && n === 2) { await s.locator('.opt:not([data-ok])').first().click(); yes((await s.locator('.say').textContent()).length > 10, 'hint') }
      if (turn) { await s.locator('[data-ok]').focus(); await p.keyboard.press('Enter') } else await s.locator('[data-ok]').click()
      eq((await f.boundingBox()).height, h, `height at move ${n}`)
      const fits = await s.evaluate(e => { const b = e.closest('.felt').getBoundingClientRect(); return [...e.querySelectorAll('*')].filter(x => x.checkVisibility({ visibilityProperty: true }) && !x.closest('.vh')).every(x => { const r = x.getBoundingClientRect(); return r.left >= b.left + 8 && r.right <= b.right - 8 && r.bottom <= b.bottom }) })
      yes(fits, `move ${n} stays inside the table`)
      if (n < 3) { await s.locator('[data-next]').click(); yes(await p.evaluate(() => document.activeElement.matches('.step.on .ask')), 'focus moves to the question') }
    }
    yes((await s.locator('.say').textContent()).endsWith(`Round finished: ${turn ? 3 : 2} of 3 on the first try.`), 'result')
    if (!turn) await s.locator('[data-again]').click()
  }
  await p.goto(base + '/how-to-play/'); yes(await p.locator(`[data-done=${k}]`).isVisible(), 'finished mark'); eq(await p.locator('.done:visible').count(), 1, 'only this round')
})
test('no JavaScript', { javaScriptEnabled: false }, async p => {
  await p.goto(base + '/'); eq(await shown(p), 61, 'cards'); await p.locator('.dl summary').first().click()
  yes(await p.locator('.dl .go').first().isVisible(), 'address disclosure'); await p.goto(base + '/how-to-play/rummy/'); yes(await p.locator('noscript .say', { hasText: 'Answer: 7 of hearts' }).isVisible(), 'answer shown')
})
test('motion: opening delivery, pitch ball and falling bails', {}, async p => {
  await p.goto(base + '/')
  yes(await p.evaluate(() => document.getAnimations().some(a => a.animationName === 'cross' || a.animationName === 'delivery')), 'opening delivery')
  const y = () => p.locator('.delivery svg').evaluate(e => e.getBoundingClientRect().top - document.querySelector('#ground').getBoundingClientRect().top)
  const bail = () => p.locator('.stumps.z .bail').first().evaluate(e => getComputedStyle(e).transform)
  const to = end => p.evaluate(e => { const r = document.querySelector('#ground').getBoundingClientRect(); scrollBy({ top: e ? r.bottom - innerHeight + 5 : r.top, behavior: 'instant' }) }, end)
  await to(false); await p.waitForTimeout(150)
  const a = await y(); const up = await bail()
  await to(true); await p.waitForTimeout(150)
  yes(await y() > a + 300, 'ball travels'); yes(await bail() !== up, 'bails fall')
})

test('motion fallback without scroll timelines', {}, async p => {
  await p.addInitScript(() => { const s = CSS.supports.bind(CSS); CSS.supports = (...x) => /timeline/.test(x[0]) ? false : s(...x) })
  await p.goto(base + '/')
  const t = () => p.evaluate(() => document.querySelector('.delivery').getAnimations().find(a => !a.animationName).currentTime)
  await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(100)
  eq(await t(), 0, 'start')
  await p.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })); await p.waitForTimeout(150)
  eq(await t(), 1000, 'end')
})

test('Google tag loads on every page and gets its start event', {}, async p => {
  await p.route('https://www.googletagmanager.com/**', r => r.fulfill({ contentType: 'text/javascript', body: 'window.gtmLoaded = true' }))
  for (const path of pages) {
    await p.goto(base + path); await p.waitForFunction(() => window.gtmLoaded)
    eq(await p.evaluate(() => [dataLayer[0][0], dataLayer.filter(x => x.event === 'gtm.js').length]), ['js', 1], path)
  }
})
test('IndexNow key file', {}, async p => {
  const { indexNowKey: k } = JSON.parse(fs.readFileSync(new URL('../src/data/site.json', import.meta.url), 'utf8'))
  const r = await p.request.get(`${base}/${k}.txt`); eq([r.status(), await r.text()], [200, k], 'key')
})
test('reduced motion', { reducedMotion: 'reduce' }, async p => {
  await p.goto(base + '/'); await p.locator('[data-practice=rummy] .step.on [data-ok]').click()
  eq(await p.evaluate(() => document.getAnimations().length), 0, 'animation')
})
test('mobile menu', { viewport: { width: 390, height: 800 } }, async p => {
  await p.goto(base + '/about/'); await p.click('.menu summary'); yes(await p.locator('.menu nav').isVisible(), 'opens')
  await p.keyboard.press('Escape'); yes(!(await p.locator('.menu nav').isVisible()), 'closes')
})
test('header stays on one line at 320px', { viewport: { width: 320, height: 700 } }, async p => {
  await p.goto(base + '/'); await p.locator('.save').first().click()
  yes((await p.locator('.top').boundingBox()).height < 62, 'header wraps')
})
for (const w of [1100, 1440]) test(`hero artwork stays clear of search at ${w}px`, { viewport: { width: w, height: 900 } }, async p => {
  await p.goto(base + '/')
  const clear = () => p.evaluate(() => { const f = document.querySelector('.field').getBoundingClientRect().bottom; return [...document.querySelectorAll('.props svg')].every(e => !e.checkVisibility() || e.getBoundingClientRect().top >= f) })
  for (const k of ['all', 'slots', 'spin', 'arcade', 'yono']) { await p.click(`[data-cat=${k}]`); yes(await clear(), `overlap with ${k}`) }
  await p.fill('#q', 'yono'); await p.waitForTimeout(160); yes(!(await p.locator('.props').isVisible()), 'hidden for results')
  await p.fill('#q', ''); await p.waitForTimeout(160); await p.click('[data-skip]:visible'); yes(!(await p.locator('.props').isVisible()), 'hidden after skip')
})
test('404 status', {}, async p => { eq((await p.goto(base + '/nope/')).status(), 404, 'status'); await p.goto(base + '/about/index.html'); eq(new URL(p.url()).pathname, '/about/', 'one address per page') })
test('mobile budget', { viewport: { width: 390, height: 844 } }, async (p) => {
  const cdp = await p.context().newCDPSession(p); await cdp.send('Network.enable'); let total = 0; let js = 0; const kind = {}
  cdp.on('Network.responseReceived', e => { kind[e.requestId] = e.type }); cdp.on('Network.loadingFinished', e => { total += e.encodedDataLength; if (kind[e.requestId] === 'Script') js += e.encodedDataLength })
  await p.addInitScript(() => { window.cls = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.cls += e.value })).observe({ type: 'layout-shift', buffered: true }); new PerformanceObserver(l => { window.lcp = l.getEntries().at(-1).startTime }).observe({ type: 'largest-contentful-paint', buffered: true }) })
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 94000 }); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  await p.goto(base + '/', { waitUntil: 'networkidle' })
  const v = await p.evaluate(() => ({ cls: +window.cls.toFixed(4), lcp: Math.round(window.lcp) }))
  yes(total < 550000 && js < 45000 && v.cls <= 0.1 && v.lcp <= 2500, `budget missed: ${total} bytes, ${JSON.stringify(v)}`)
  return `${Math.round(total / 1000)} KB total, ${Math.round(js / 1000)} KB JS, LCP ${v.lcp} ms, CLS ${v.cls} (lab, throttled)`
})

const only = process.argv[2]
const run = tests.filter(t => !only || t.name.includes(only))
let failed = 0
const work = async t => {
  const c = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...t.opt }); 
  // Test visits must never reach the real analytics account.
  await c.route(/googletagmanager|google-analytics|analytics\.google/, r => r.abort())
  const p = await c.newPage(); p.setDefaultTimeout(8000)
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/404|ERR_FAILED/.test(m.text())) errs.push(m.text()) })
  try { const note = await t.fn(p, c); if (errs.length) throw new Error('console: ' + errs.join(' | ')); console.log(`pass  ${t.name}${note ? ': ' + note : ''}`) } catch (e) { failed++; console.log(`FAIL  ${t.name}: ${e.message.split('\n')[0]}`) } finally { await c.close() }
}
// Timing is measured alone so parallel tests cannot distort it.
const timed = run.filter(t => t.name === 'mobile budget'); const queue = run.filter(t => !timed.includes(t))
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await work(queue.shift()) }))
for (const t of timed) await work(t)
await browser.close(); server.close()
console.log(failed ? `\n${failed} of ${run.length} failed` : `\nAll ${run.length} browser tests passed`)
process.exit(failed ? 1 : 0)
