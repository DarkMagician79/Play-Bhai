// Static checks on a finished build. Reads files only; exits 1 on any problem.
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { matchLogos } from '../import-logos.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const target = process.argv[2] || 'dist'
const dir = path.join(root, target)
const isPreview = target.includes('preview')
const site = JSON.parse(await fs.readFile(root + 'src/data/site.json', 'utf8'))
const reg = JSON.parse(await fs.readFile(root + 'src/data/platforms.json', 'utf8'))
const errors = []
const ok = (c, m) => { if (!c) errors.push(m) }
const un = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const exists = f => fs.stat(f).then(() => true, () => false)

/* 1. Register against the plan, character for character. */
const plan = await fs.readFile(root + 'Yono_Bhai_Play_Website_Plan.md', 'utf8').catch(() => null)
if (plan) {
  const rows = [...plan.matchAll(/^\| (\d+) \| ([^|]+) \| `([^`]+)` \| [^|]+ \| <([^>]+)> \|/gm)]
  ok(rows.length === 61 && reg.length === 61, `Expected 61 rows, plan has ${rows.length}, register has ${reg.length}`)
  for (const [, id, name, source, href] of rows) {
    const p = reg.find(x => x.id === +id)
    ok(p && p.name === name && p.source === source && p.referralUrl === href, `Register row ${id} differs from the plan`)
  }
} else console.log('Plan file not found: skipped the register comparison.')
ok(new Set(reg.map(p => p.slug)).size === reg.length, 'Duplicate slug')

/* 2. Logos: exact source match, output exists, decodes and is square. */
const { matches } = await matchLogos(root + 'WEBP YONO LOGO', reg)
matches.forEach(m => ok(m.exact, `Logo for ${m.platform.name} is only a loose match`))
const logoFiles = await fs.readdir(dir + '/assets/logos')
await Promise.all(logoFiles.map(async f => { const m = await sharp(`${dir}/assets/logos/${f}`).metadata(); ok(m.width === m.height && m.format === 'webp', `Bad logo ${f}`) }))

/* 3. Pages. */
const routes = ['/', '/how-to-play/', ...['rummy', 'slots', 'spin', 'arcade', 'bingo', 'mixed'].map(k => `/how-to-play/${k}/`), ...['tambola', 'tambola-tickets', 'tambola-numbers', 'tambola-games-for-kitty', 'tambola-themes'].map(k => `/how-to-play/${k}/`), '/answers/', '/about/']
const html = {}
for (const r of routes) html[r] = await fs.readFile(`${dir}${r}index.html`, 'utf8')
html['/404.html'] = await fs.readFile(`${dir}/404.html`, 'utf8')
const one = (h, re) => { const m = [...h.matchAll(re)]; return m.length === 1 ? un(m[0][1]) : null }
const meta = (h, k) => one(h, new RegExp(`<meta (?:name|property)="${k}" content="([^"]*)"`, 'g'))
const ids = h => new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))
const seen = { title: new Set(), description: new Set() }
const planRows = plan ? Object.fromEntries([...plan.matchAll(/^\| `(\/[^`]*)` \| (.+?) \| ([^|]+) \| `(\w+)` \|$/gm)].map(m => [m[1], { title: m[2].replace(/\\\|/g, '|'), description: m[3], key: m[4] }])) : {}
if (plan) ok(Object.keys(planRows).length === 10, 'Could not read ten metadata rows from the plan')
// Agreed after the plan was written: tambola has its own guides, so this page is about bingo.
if (planRows['/how-to-play/bingo/']) Object.assign(planRows['/how-to-play/bingo/'], { title: 'How to Play Bingo | Card, Calls & Patterns | Yono Bhai Play', description: 'Learn how a 75-number bingo card works, follow number calls and spot a winning row or full card. Includes a short comparison with 90-number tambola.' })
const referral = new Set(reg.map(p => p.referralUrl))

for (const r of routes) {
  const h = html[r]; const abs = site.origin + r
  const title = one(h, /<title>([^<]*)<\/title>/g); const desc = meta(h, 'description')
  ok(title && desc, `${r}: title or description missing`)
  ok(!seen.title.has(title) && !seen.description.has(desc), `${r}: duplicate title or description`)
  seen.title.add(title); seen.description.add(desc)
  if (planRows[r]) { ok(title === planRows[r].title, `${r}: title differs from plan: ${title}`); ok(desc === planRows[r].description, `${r}: description differs from plan`) }
  ok(one(h, /<link rel="canonical" href="([^"]*)"/g) === abs, `${r}: canonical`)
  ok(meta(h, 'og:url') === abs, `${r}: og:url`)
  for (const k of ['og:title', 'twitter:title']) ok(meta(h, k) === title, `${r}: ${k}`)
  for (const k of ['og:description', 'twitter:description']) ok(meta(h, k) === desc, `${r}: ${k}`)
  for (const k of ['og:image:alt', 'twitter:image:alt', 'og:site_name', 'og:locale', 'og:type', 'twitter:card']) ok(meta(h, k), `${r}: ${k} missing`)
  const img = meta(h, 'og:image')
  ok(img === `${site.origin}/assets/share/${planRows[r]?.key || path.basename(img, '.jpg')}.jpg` && meta(h, 'twitter:image') === img, `${r}: share image`)
  const im = await sharp(dir + new URL(img).pathname).metadata().catch(() => ({}))
  ok(im.width === 1200 && im.height === 630 && im.format === 'jpeg', `${r}: share image file`)
  ok(meta(h, 'robots')?.startsWith(isPreview ? 'noindex' : 'index'), `${r}: robots`)
  ok((h.match(/<h1[\s>]/g) || []).length === 1, `${r}: needs exactly one h1`)
  const levels = [...h.replace(/<dialog[\s\S]*?<\/dialog>/g, '').matchAll(/<h([1-6])[\s>]/g)].map(m => +m[1])
  levels.forEach((l, i) => ok(i === 0 || l - levels[i - 1] <= 1, `${r}: heading level skips at heading ${i + 1}`))
  const idList = [...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])
  ok(new Set(idList).size === idList.length, `${r}: duplicate id`)
  ok(!/\sstyle="|<style|<script(?! defer src="\/| async src="https:\/\/www\.googletagmanager\.com\/gtm\.js\?id=GTM-[A-Z0-9]+"| type="application\/ld\+json")/.test(h), `${r}: inline style or script would break the CSP`)

  /* 4. Structured data. */
  const raw = one(h, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)
  let g = []
  try { g = JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'] } catch { errors.push(`${r}: JSON-LD does not parse`) }
  ok(raw, `${r}: needs exactly one JSON-LD block`)
  const defined = new Set(g.map(n => n['@id']))
  const walk = (n, top) => { if (n && typeof n === 'object') { if (!top && n['@id'] && Object.keys(n).length === 1) ok(defined.has(n['@id']), `${r}: schema reference ${n['@id']} is not defined`); Object.values(n).forEach(v => walk(v)) } }
  g.forEach(n => walk(n, true))
  const text = JSON.stringify(g)
  ok(!/SoftwareApplication|VideoGame|AggregateRating|"Review"|"Offer"|downloadUrl/.test(text), `${r}: excluded schema type`)
  ok(!reg.some(p => text.includes(new URL(p.referralUrl).hostname)), `${r}: referral address in schema`)
  const page = g.find(n => n['@id'] === abs + '#webpage')
  ok(page?.name === title && page?.description === desc && page?.url === abs, `${r}: page node does not match the head`)
  for (const n of g.filter(n => n['@type'] === 'ItemList')) {
    ok(n.numberOfItems === n.itemListElement.length && n.itemListElement.every((x, i) => x.position === i + 1), `${r}: ItemList count`)
    n.itemListElement.forEach(x => { const u = new URL(x.url); if (u.hash) ok(ids(h).has(u.hash.slice(1)), `${r}: ItemList points to missing ${u.hash}`); else ok(routes.includes(u.pathname), `${r}: ItemList points to ${u.pathname}`) })
  }
  const bc = g.find(n => n['@type'] === 'BreadcrumbList')
  if (r !== '/') {
    const visible = [...(h.match(/<nav class="crumbs"[\s\S]*?<\/nav>/)?.[0] || '').matchAll(/<(?:a href="[^"]*"|span aria-current="page")>([^<]+)</g)].map(m => m[1])
    ok(bc && JSON.stringify(visible) === JSON.stringify(bc.itemListElement.map(x => x.name)), `${r}: breadcrumb and schema differ`)
  }
  const faq = g.find(n => n['@type'] === 'FAQPage')
  if (faq) { const plain = un(h.replace(/<script[\s\S]*?<\/script>/g, '')); faq.mainEntity.forEach(q => ok(plain.includes(q.name) && plain.includes(q.acceptedAnswer.text), `${r}: FAQ text not visible: ${q.name}`)) }
}

/* 5. Links and files on every page, including 404. */
let internal = 0
for (const [r, h] of Object.entries(html)) {
  for (const m of h.matchAll(/<(a|link|img|script|form)\b[^>]*>/g)) {
    for (const a of m[0].matchAll(/\s(href|src|action|srcset)="([^"]*)"/g)) {
      const vals = a[1] === 'srcset' ? a[2].split(',').map(x => x.trim().split(' ')[0]) : [un(a[2])]
      for (const v of vals) {
        if (referral.has(v)) { ok(/rel="sponsored nofollow noopener noreferrer"/.test(m[0]), `${r}: referral link without rel`); continue }
        if (/^(mailto|tel):/.test(v)) continue
        if (/^https?:/.test(v) && !v.startsWith(site.origin)) { ok(v.startsWith('https://') && !reg.some(p => new URL(p.referralUrl).hostname === new URL(v).hostname), `${r}: unexpected outside link ${v}`); continue }
        const u = new URL(v, site.origin + r); internal++
        if (u.pathname.includes('.')) ok(await exists(dir + decodeURIComponent(u.pathname)), `${r}: missing file ${u.pathname}`)
        else {
          ok(routes.includes(u.pathname), `${r}: broken link ${v}`)
          if (u.hash && html[u.pathname]) ok(ids(html[u.pathname]).has(u.hash.slice(1)), `${r}: broken anchor ${v}`)
        }
      }
    }
  }
}

/* Text placeholders must all be filled, and every guide lists its sources. */
for (const [r, h] of Object.entries(html)) ok(!/%[A-Z]+%|undefined|\[object/.test(h.replace(/<script[\s\S]*?<\/script>/g, '')), `${r}: unfilled placeholder`)

/* Tambola guides: for home games, so they carry no platform listing or download link of their own. */
const main = h => h.slice(h.indexOf('<main'), h.indexOf('</main>'))
for (const r of routes.filter(r => r.includes('/tambola'))) {
  ok(!/href="\/(#|\?category)|rel="sponsored/.test(main(html[r])), `${r}: links to a listing`)
  ok(html[r].includes('"datePublished"') && html[r].includes('id="sources"'), `${r}: date or sources missing`)
}
const pdf = await fs.readFile(dir + '/assets/downloads/printable-tambola-tickets.pdf').catch(() => null)
ok(pdf?.subarray(0, 5).toString() === '%PDF-', 'Ticket PDF is missing')

/* 6. Cards and referral links on the home page. */
const cards = html['/'].split('<li class="card"').slice(1)
ok(cards.length === 61, `Home has ${cards.length} cards`)
let live = 0
for (const c of cards) {
  const slug = c.match(/id="([^"]+)"/)[1]; const p = reg.find(x => x.slug === slug)
  ok(p && c.includes(`<h3>${p.name}</h3>`) && c.includes(`/assets/logos/${slug}-`) && c.includes('class="btn line guide"'), `Card ${slug} is incomplete`)
  const go = c.match(/class="btn gold go" href="([^"]+)"/)
  const shouldBeLive = site.referralsEnabled && (isPreview || !site.holdUnresolved || p.review.state !== 'hold')
  ok(Boolean(go) === shouldBeLive, `Card ${slug}: link should be ${shouldBeLive ? 'live' : 'held'}`)
  if (go) { live++; ok(un(go[1]) === p.referralUrl, `Card ${slug}: referral URL altered`) } else ok(!c.includes(new URL(p.referralUrl).hostname), `Card ${slug}: held address leaked`)
}

/* 7. Sitemap and robots. */
const locs = [...(await fs.readFile(dir + '/sitemap.xml', 'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
ok(JSON.stringify([...locs].sort()) === JSON.stringify(routes.map(r => site.origin + r).sort()), 'Sitemap does not list exactly the expected pages')
ok((await fs.readFile(dir + '/robots.txt', 'utf8')).includes(`Sitemap: ${site.origin}/sitemap.xml`), 'robots.txt')

if (errors.length) { console.error(`\n${errors.length} problem(s) in ${target}:\n- ` + errors.join('\n- ')); process.exit(1) }
console.log(`${target} is valid: ${routes.length} pages, ${cards.length} listings, ${live} live referral links, ${logoFiles.length} logo files, ${internal} internal references, ${locs.length} sitemap entries.`)
