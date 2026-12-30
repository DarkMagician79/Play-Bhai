import fs from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { prepareLogos } from '../import-logos.mjs'
import { guides } from './content/guides.mjs'
import { answers } from './content/answers.mjs'
import { tambola, calls, published } from './content/tambola.mjs'
import { esc, icon, sprite, mark, practice, figures, glyph, gameBall, caller, ball, bat, stumps, plates } from './ui.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const preview = process.argv.includes('--preview')
const out = path.join(root, preview ? 'dist-preview' : 'dist')
const site = JSON.parse(await fs.readFile(path.join(root, 'src/data/site.json'), 'utf8'))
const platforms = JSON.parse(await fs.readFile(path.join(root, 'src/data/platforms.json'), 'utf8')).sort((a, b) => a.order - b.order)
const url = p => site.origin + p
const N = platforms.length
const longDate = day => new Date(day + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
// A page can carry its own date, so one new guide does not make every page look changed.
const updatedOn = r => r.updated || site.contentUpdated

/* ---------- register rules ---------- */
const host = p => new URL(p.referralUrl).hostname
const bare = p => host(p).replace(/^www\./, '')
for (const p of platforms) {
  const u = new URL(p.referralUrl)
  if (u.protocol !== 'https:' || !u.searchParams.get('code')) throw new Error(`Bad referral URL for ${p.name}`)
  // The owner's address is published character for character. A rewritten URL must stop the build.
  if (u.href !== p.referralUrl) throw new Error(`Referral URL for ${p.name} is not in canonical form`)
  p.live = site.referralsEnabled && (preview || !site.holdUnresolved || p.review.state !== 'hold')
  p.sharedWith = platforms.filter(o => o !== p && bare(o) === bare(p)).map(o => o.name)
}
const held = platforms.filter(p => !p.live)

/* ---------- output folder and assets ---------- */
await fs.rm(out, { recursive: true, force: true })
await fs.mkdir(path.join(out, 'assets/fonts'), { recursive: true })
const logos = await prepareLogos(path.join(root, 'WEBP YONO LOGO'), platforms, path.join(out, 'assets/logos'))
const mod = p => path.join(root, 'node_modules', p)
await fs.copyFile(mod('@fontsource/saira-condensed/files/saira-condensed-latin-700-normal.woff2'), path.join(out, 'assets/fonts/display.woff2'))
await fs.copyFile(mod('@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2'), path.join(out, 'assets/fonts/body.woff2'))
await fs.copyFile(mod('@fontsource/saira-condensed/LICENSE'), path.join(out, 'assets/fonts/LICENSE-saira-condensed.txt'))
await fs.copyFile(mod('@fontsource-variable/dm-sans/LICENSE'), path.join(out, 'assets/fonts/LICENSE-dm-sans.txt'))
await fs.cp(path.join(root, 'src/assets/share'), path.join(out, 'assets/share'), { recursive: true })
await fs.cp(path.join(root, 'src/assets/downloads'), path.join(out, 'assets/downloads'), { recursive: true })
// Artwork: full-size originals live in src/assets/images; the site serves small WebP copies.
await fs.mkdir(path.join(out, 'assets/images'), { recursive: true })
const art = async (name, widths, prep = x => x) => {
  const sizes = await Promise.all(widths.map(async w => {
    const { data, info } = await prep(sharp(path.join(root, 'src/assets/images', `${name}.png`))).resize({ width: w }).webp({ quality: 72, effort: 6 }).toBuffer({ resolveWithObject: true })
    const hash = createHash('sha256').update(data).digest('hex').slice(0, 10)
    await fs.writeFile(path.join(out, `assets/images/${name}-${w}.webp`), data)
    return { src: `/assets/images/${name}-${w}.webp?v=${hash}`, w: info.width, h: info.height }
  }))
  return { set: sizes.map(s => `${s.src} ${s.w}w`).join(', '), ...sizes.at(-1) }
}
const [wide, tall, still] = await Promise.all([
  art('stadium-wide', [960, 1672]),
  art('stadium-tall', [480, 941]),
  // Lift the painted background to pure white so it can be multiplied onto the page colour without an edge.
  art('bat-stumps-scorebook', [360, 720], x => x.extract({ left: 170, top: 130, width: 930, height: 1020 }).linear([1.045, 1.07, 1.15], [0, 0, 0]))
])
const logoSvg = await fs.readFile(path.join(root, 'src/assets/logo.svg'), 'utf8')
await fs.writeFile(path.join(out, 'assets/logo.svg'), logoSvg)
const logoPng = (svg, size, file) => sharp(Buffer.from(svg)).resize(size, size).png().toFile(path.join(out, 'assets', file))
await Promise.all([
  logoPng(logoSvg, 48, 'favicon-48.png'),
  logoPng(logoSvg, 512, 'logo-512.png'),
  // iOS rounds the corners itself, so this one is a full square.
  logoPng(logoSvg.replaceAll('rx="272"', 'rx="0"'), 180, 'apple-touch-icon.png')
])
const versioned = async (file, name) => {
  const text = (await fs.readFile(path.join(root, 'src/client', file), 'utf8'))
  await fs.writeFile(path.join(out, 'assets', name), text)
  return `/assets/${name}?v=${createHash('sha256').update(text).digest('hex').slice(0, 10)}`
}
const css = await versioned('style.css', 'style.css')
const js = await versioned('main.js', 'main.js')

// Google Tag Manager is left out of preview builds so test visits are not counted.
const gtm = !preview && site.gtmId
if (gtm && !/^GTM-[A-Z0-9]+$/.test(gtm)) throw new Error('site.json: gtmId should look like GTM-XXXXXXX')

/* ---------- routes ---------- */
const home = { key: 'home', path: '/', title: `${site.name} | Game Guides & Platform Downloads`, description: `Browse ${N} gaming platforms on ${site.name}. Try a practice move, learn how a game works and review the provider’s link before downloading.`, shareAlt: 'A cricket bat and ball above the Yono Bhai Play wordmark.' }
const hub = { key: 'guides', updated: published, path: '/how-to-play/', name: 'How to play', title: `How to Play | Six Game Guides from ${site.name}`, description: 'Choose a guide to rummy, slots, spin games, bingo, arcade games or multi-game platforms. Learn what ends a round and try an example.', shareAlt: 'Six cricket balls, each with a game symbol, around the Yono Bhai logo.' }
const ans = { key: 'answers', path: '/answers/', name: 'Answers', title: `Download & Referral Questions | ${site.name}`, description: 'Find out where Download takes you, why two names may share a destination, how referrals work and where your bookmarks are saved.', shareAlt: 'A sample external destination preview with a domain and Cancel button.' }
const about = { key: 'about', updated: published, path: '/about/', name: 'About', title: `About, Referrals & Privacy | ${site.name}`, description: `Learn how ${site.name} selects listings, explains common rules, handles bookmarks and may earn commissions from referral links.`, shareAlt: 'The Yono Bhai logo on a green cricket field.' }

/* ---------- schema ---------- */
const siteNode = { '@type': 'WebSite', '@id': url('/#website'), name: site.name, url: url('/'), inLanguage: site.lang }
const publisher = site.publisher ? { '@type': 'Organization', '@id': url('/#publisher'), name: site.publisher.name, url: site.publisher.url || url('/'), logo: url('/assets/logo-512.png'), ...(site.contactEmail ? { email: site.contactEmail } : {}) } : null
if (publisher) siteNode.publisher = { '@id': publisher['@id'] }
const pageNode = (r, type, extra = {}) => ({ '@type': type, '@id': url(r.path + '#webpage'), url: url(r.path), name: r.title, description: r.description, inLanguage: site.lang, isPartOf: { '@id': url('/#website') }, ...extra })
const crumbNode = (r, trail) => ({ '@type': 'BreadcrumbList', '@id': url(r.path + '#breadcrumb'), itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: url(t.path) })) })
const graph = nodes => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [siteNode, ...(publisher ? [publisher] : []), ...nodes] }).replace(/</g, '\\u003c')}</script>`
const list = (id, name, items) => ({ '@type': 'ItemList', '@id': id, name, numberOfItems: items.length, itemListOrder: 'https://schema.org/ItemListUnordered', itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: x.url })) })

/* ---------- layout ---------- */
const nav = [['/', 'Home'], ['/#platforms', 'Platforms'], ['/how-to-play/', 'How to play'], ['/answers/', 'Answers']]
const navLinks = r => nav.map(([href, t]) => `<a href="${href}"${href === r.path ? ' aria-current="page"' : ''}>${t}</a>`).join('')
const done = key => `<p class="done" data-done="${key}" hidden>${icon('check')}Round finished</p>`
const trailHome = { name: 'Home', path: '/' }

function layout (r, { main, schema, article = false, dialogs = '' }) {
  const e = esc
  const robots = preview || r.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'
  const img = url(`/assets/share/${r.key}.jpg`)
  const social = r.noindex ? '' : `
<link rel="canonical" href="${url(r.path)}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:type" content="${article ? 'article' : 'website'}">
<meta property="og:locale" content="${site.ogLocale}">
<meta property="og:url" content="${url(r.path)}">
<meta property="og:title" content="${e(r.title)}">
<meta property="og:description" content="${e(r.description)}">
<meta property="og:image" content="${img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${e(r.shareAlt)}">${article ? `\n<meta property="article:modified_time" content="${updatedOn(r)}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${e(r.title)}">
<meta name="twitter:description" content="${e(r.description)}">
<meta name="twitter:image" content="${img}">
<meta name="twitter:image:alt" content="${e(r.shareAlt)}">`
  return `<!doctype html>
<html lang="${site.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(r.title)}</title>
<meta name="description" content="${e(r.description)}">
<meta name="application-name" content="${site.name}">
<meta name="theme-color" content="#0B1F16">
<meta name="color-scheme" content="${r.key === 'home' ? 'dark' : 'light'}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="robots" content="${robots}">
<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" sizes="180x180">
<link rel="preload" href="/assets/fonts/display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/body.woff2" as="font" type="font/woff2" crossorigin>${social}
<link rel="stylesheet" href="${css}">
<script defer src="${js}"></script>${gtm ? `
<script async src="https://www.googletagmanager.com/gtm.js?id=${gtm}"></script>` : ''}
${schema || ''}
</head>
<body class="p-${r.key}">
${sprite}
<a class="skip-link" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="brand" href="/">${mark()}<span>Yono Bhai Play</span></a>
<nav class="wide" aria-label="Main">${navLinks(r)}</nav>
<a class="saved" href="/?saved=1#platforms" data-saved>${icon('save')}Saved<span class="n" data-count hidden></span></a>
<details class="menu"><summary>Menu</summary><nav aria-label="Menu">${navLinks(r)}<a href="/about/"${r.path === '/about/' ? ' aria-current="page"' : ''}>About</a></nav></details>
</div></header>
<main id="main">
${main}
</main>
<footer class="foot"><div class="wrap">
<div class="foot-lead"><p class="brand">${mark()}<span>Yono Bhai Play</span></p>
<p>An independent directory of gaming platforms with free, plain guides to how the games work.</p></div>
<nav aria-label="Guides"><h2>Guides</h2>${[...guides, tambola[0]].map(g => `<a href="${g.path}">${g.name}</a>`).join('')}</nav>
<nav aria-label="Site"><h2>Site</h2><a href="/#platforms">Platforms</a><a href="/how-to-play/">How to play</a><a href="/answers/">Answers</a><a href="/about/">About</a><a href="/about/#privacy">Privacy</a></nav>
<div class="foot-care"><h2>Adults 18+ only</h2>
<p>Real-money games carry a risk of loss. Never stake money you need. <a href="/about/#responsible-play">Get help with gambling</a>.</p>
<p>In India, online money games and their advertising are prohibited. <a href="/answers/#india-law">Read the note</a>.</p>
<p>Download links are referral links. We may earn a commission. <a href="/about/#referrals">Disclosure</a>.</p></div>
</div></footer>
${dialogs}
</body>
</html>
`
}
const breadcrumb = trail => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${trail.map((t, i) => `<li>${i === trail.length - 1 ? `<span aria-current="page">${t.name}</span>` : `<a href="${t.path}">${t.name}</a>`}</li>`).join('')}</ol></nav>`

/* ---------- home ---------- */
const cats = [['all', 'All'], ['yono', 'Yono'], ['rummy', 'Rummy'], ['slots', 'Slots'], ['spin', 'Spin'], ['jaiho', 'Jaiho'], ['arcade', 'Arcade'], ['others', 'Others']]
const catName = Object.fromEntries(cats)
const guideOf = k => guides.find(g => g.key === k)
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '')
const goLink = p => `<a class="btn gold go" href="${esc(p.referralUrl)}" rel="sponsored nofollow noopener noreferrer" target="_blank">Continue to site</a>`

function card (p, i) {
  const l = logos[p.slug]
  const g = guideOf(p.guide)
  const tag = p.categories.map(c => catName[c]).join(', ')
  const dl = p.live
    ? `<details class="dl"><summary class="btn gold">Download<span class="vh"> ${esc(p.name)}</span></summary><div class="dl-body"><p class="host">${host(p)}</p>${p.sharedWith.length ? `<p class="shared">This address was also supplied for ${p.sharedWith.map(esc).join(' and ')}. Check the provider’s name when the page opens.</p>` : ''}<p>Third-party referral link. 18+.</p>${goLink(p)}</div></details>`
    : `<a class="btn held" href="/answers/#links-under-review">Link in review<span class="vh"> for ${esc(p.name)}</span></a>`
  return `<li class="card" id="${p.slug}" data-n="${norm(p.name)}"${p.live ? ` data-d="${norm(host(p))}"` : ''} data-c="${p.categories.join(' ')}" data-g="${p.guide}"${i >= 12 ? ' data-late' : ''}>
<div class="who"><img class="logo${l.flat ? ' flat' : ''}" src="${l.src}" srcset="${l.srcset}" sizes="72px" width="72" height="72" alt="" loading="lazy" decoding="async"><div><h3>${esc(p.name)}</h3><p class="cat">${glyph(p.guide)}${tag}</p></div></div>
<button class="save" type="button" aria-pressed="false" aria-label="Save ${esc(p.name)}">${icon('save')}</button>
<p class="q">${g.cardQuestions[p.id % g.cardQuestions.length]}</p>
<div class="actions">${dl}<a class="btn line guide" href="${g.path}">Guide<span class="vh"> for ${esc(p.name)}</span></a></div>
</li>`
}

const homeMain = `<picture class="scene"><source media="(min-width:680px)" srcset="${wide.set}" sizes="100vw" width="${wide.w}" height="${wide.h}"><img src="${tall.src}" srcset="${tall.set}" sizes="100vw" width="${tall.w}" height="${tall.h}" alt="" fetchpriority="high"></picture>
<section class="hero wrap">
<div class="hero-copy">
<h1><span>Find your game.</span> <span class="gold-t">Learn to play.</span></h1>
<p class="lede">Search ${N} platforms or try a practice move.</p>
<form class="search" role="search" action="/" method="get">
<label for="q">Search platforms</label>
<div class="field">${icon('search')}<input id="q" name="q" type="search" placeholder="Search Yono, Jaiho, Rummy…" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></div>
</form>
<noscript><p class="note">Search and filters need JavaScript. The full list is below.</p></noscript>
<div class="quick" id="quick" hidden></div>
<p class="vh" role="status" id="quick-status"></p>
</div>
<div class="table" id="practice">
<div class="props" aria-hidden="true">${bat()}${ball('cherry')}</div><div class="roller" aria-hidden="true">${ball()}</div>
${guides.map(g => practice(g.key, { heading: `Three balls with Bhai<span class="vh">: ${g.name.toLowerCase()}</span>`, skip: true, href: g.path, hidden: g.key !== 'rummy' })).join('\n')}
<button class="btn line unskip" type="button" hidden>Show the practice round</button>
</div>
</section>

<section class="directory" id="platforms" aria-labelledby="dir-h">
<div class="scorebox">
<div class="dir-head"><h2 id="dir-h">Platforms</h2>
<div class="plates" aria-hidden="true"><span id="p-show">${plates(12)}</span>of<span id="p-all">${plates(N)}</span></div>
<label class="sort">Sort <select id="sort"><option value="">Our order</option><option value="az">A to Z</option></select></label></div>
<p class="notice"><strong>Adults 18+.</strong> Download links are referral links and may earn us a commission. We have not tested these apps. <a href="/answers/#download-destination">What Download does</a>. <a href="/answers/#india-law">In India? Read this first</a>.</p>
<div class="chips" role="group" aria-label="Filter by category">${cats.map(([k, t]) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="${k === 'all'}">${icon('check')}${t}</button>`).join('')}</div>
<div class="state"><p id="count" role="status">${N} platforms</p><button type="button" class="text-btn" id="reset" hidden>Clear filters</button><a class="text-btn" id="to-practice" href="#practice" hidden></a></div>
</div>
<div class="ground" id="ground">
<div class="strip"></div>${stumps('a')}<div class="delivery">${ball()}</div>
<ul class="grid" id="grid">
${platforms.map(card).join('\n')}
</ul>
${stumps('z')}
</div>
<div class="empty" id="empty" hidden><p></p><button type="button" class="btn gold" id="empty-reset">Show all platforms</button></div>
<button type="button" class="btn line more" id="more" hidden>Show 12 more</button>
</section>

<section class="wrap start" aria-labelledby="start-h">
<h2 id="start-h">Learn a game before you pick an app</h2>
<p class="lede">Each guide has a three-move practice round. They are free and need no account.</p>
<ul class="guide-list">${guides.map(g => `<li>${gameBall(g.key)}<div><h3><a href="${g.path}">${g.name}</a></h3><p id="short-${g.key}">${g.short}</p>${done(g.key)}</div></li>`).join('')}</ul>
</section>

<section class="wrap split" aria-labelledby="what-h">
<div><h2 id="what-h">What is Yono Bhai Play?</h2>
<p>Yono Bhai Play is an independent directory of gaming platforms. You can learn how a game works, save a listing and check where the provider’s download link leads.</p>
<p>We do not run any of the listed platforms or host their files. <a href="/about/">More about this site</a></p></div>
<div class="paper"><h2>Before you download</h2>
<ol class="moves">
<li><strong>Play the practice round.</strong> See whether you enjoy that type of game.</li>
<li><strong>Read the address.</strong> Download shows the provider’s domain before anything opens.</li>
<li><strong>Check that you are allowed to play.</strong> Look for the age limit, location rules and the cost of a turn.</li>
</ol>
<p>Something unclear? <a href="/answers/">Read the common questions</a>.</p></div>
</section>`

const dialogs = `<dialog id="dl-dialog" aria-labelledby="dl-title">
<div class="dlg-head"><img class="logo" width="72" height="72" alt=""><h2 id="dl-title"></h2></div>
<p class="dlg-label">This link opens</p>
<p class="host big" data-host></p>
<p class="shared" data-shared hidden></p>
<p>This link opens a third-party provider. We may earn a commission if you sign up. Check the publisher, device requirements and local eligibility before continuing. Adults 18+.</p>
<p>Money games carry a risk of loss. In India, online money games are prohibited. <a href="/answers/#india-law">Read the note</a>.</p>
<p class="copied" role="status" data-copied></p>
<div class="dlg-actions"><button type="button" class="btn line" data-copy>Copy link</button><button type="button" class="btn line" data-close>Cancel</button><a class="btn gold" data-go rel="sponsored nofollow noopener noreferrer" target="_blank">Continue to site</a></div>
</dialog>
<dialog id="guide-dialog" aria-labelledby="g-title">
<div class="dlg-head"><img class="logo" width="72" height="72" alt=""><h2 id="g-title"></h2></div>
<p data-short></p>
<p class="small">General rules for this type of game. The listing’s own rules may differ.</p>
<div class="dlg-actions two"><button type="button" class="btn line" data-close>Close</button><a class="btn gold" data-full>Read the full guide</a></div>
</dialog>`

const pages = [[home, layout(home, {
  main: homeMain, dialogs,
  schema: graph([
    pageNode(home, 'CollectionPage', { mainEntity: { '@id': url('/#directory') } }),
    list(url('/#directory'), 'Gaming platforms', platforms.map(p => ({ name: p.name, url: url('/#' + p.slug) })))
  ])
})]]

/* ---------- guide hub ---------- */
// Direct links to the sections people look for most.
const deep = {'rummy': [['indian-rummy', 'What makes a sequence pure?'], ['points', 'How are rummy points counted?'], ['declare', 'When can you declare?']], 'slots': [['paytable', 'How do you read a paytable?'], ['rtp', 'What does RTP mean?']], 'spin': [['probability', 'What is the chance of each segment?'], ['streaks', 'Do streaks mean anything?']], 'arcade': [['controls', 'Which touch control does what?'], ['combos', 'Is a combo worth protecting?']], 'bingo': [['which', 'Bingo or tambola: what is the difference?'], ['chances', 'What are your chances?']], 'mixed': [['check-app', 'How do you check an app before installing it?'], ['cost', 'What does a round really cost?']]}
{
  const trail = [trailHome, hub]
  pages.push([hub, layout(hub, {
    main: `<div class="wrap page">${breadcrumb(trail)}
<h1>How to play</h1>
<div class="answer"><h2>How do I start?</h2><p>Choose a game type and try its sample move. Read the rules for that version, then check the provider’s device and eligibility requirements if you want to continue.</p></div>
<ul class="formats">${guides.map(g => `<li><div class="fmt-head">${gameBall(g.key)}<div><h2><a href="${g.path}">${g.name}</a></h2>${done(g.key)}</div></div>
<dl><div><dt>Goal</dt><dd>${g.goal}</dd></div><div><dt>One turn</dt><dd>${g.turn}</dd></div><div><dt>It ends when</dt><dd>${g.end}</dd></div><div class="ex"><dt>For example</dt><dd>${g.example}</dd></div></dl><ul class="deep">${deep[g.key].map(([id, t]) => `<li><a href="${g.path}#${id}">${t}</a></li>`).join('')}</ul></li>`).join('')}</ul>
<section class="prose" id="tambola"><h2>Tambola at home</h2>
<p>Free family and party games, with nothing to install.</p>
<ul>${tambola.map(g => `<li><a href="${g.path}">${g.name}</a>: ${g.blurb}${g.practice ? done(g.key) : ''}</li>`).join('')}</ul></section>
<section class="prose"><h2>Which guide should I read first?</h2>
<p>Read the guide for the game you already have in mind. If a platform offers several kinds of game, start with the <a href="/how-to-play/mixed/">multi-game guide</a>, which explains how to find the rules and the cost of a turn.</p>
<p>These guides cover general rules. An app can change the hand size, the scoring or the winning pattern, so its own rules page has the final word. When you are ready, <a href="/#platforms">browse the ${N} platforms</a>.</p></section></div>`,
    schema: graph([
      pageNode(hub, 'CollectionPage', { mainEntity: { '@id': url(hub.path + '#guides') }, breadcrumb: { '@id': url(hub.path + '#breadcrumb') } }),
      list(url(hub.path + '#guides'), 'Game guides', [...guides, ...tambola].map(g => ({ name: g.h1, url: url(g.path) }))),
      crumbNode(hub, trail)])
  })])
}

/* ---------- guides ---------- */
const filterFor = { rummy: ['rummy', 'rummy'], slots: ['slots', 'slots'], spin: ['spin', 'spin'], arcade: ['arcade', 'arcade'], bingo: ['others', 'other'], mixed: ['others', 'other'] }
for (const g of guides) {
  const trail = [trailHome, hub, g]
  const rel = guideOf(g.related)
  const [cat, catWord] = filterFor[g.key]
  const catCount = platforms.filter(p => p.categories.includes(cat)).length
  const dirText = g.key === 'bingo' ? `<a href="/#bingo-101">Go to the Bingo 101 listing</a>` : `<a href="/?category=${cat}#platforms">See ${catCount} ${catWord} listings</a>`
  const body = g.sections.map(s => {
    let html = s.html
    for (const [k, v] of Object.entries(figures)) html = html.replace(k, v)
    return `<section id="${s.id}"><h2>${s.h}</h2>${html}</section>`
  }).join('\n')
  pages.push([g, layout(g, {
    article: true,
    main: `<article class="wrap page">${breadcrumb(trail)}
<header class="art-head"><h1>${g.h1}</h1></header>
<div class="answer"><h2>${g.questionHeading}</h2><p>${g.answer}</p></div>
<div class="practice-in">${practice(g.key, { heading: 'Play a practice round', href: rel.path, cta: `Next guide: ${rel.name}` })}</div>
<div class="prose">
<dl class="facts"><div><dt>Goal</dt><dd>${g.goal}</dd></div><div><dt>One turn</dt><dd>${g.turn}</dd></div><div><dt>It ends when</dt><dd>${g.end}</dd></div></dl>
<nav class="on-page" aria-labelledby="toc-h"><h2 id="toc-h">On this page</h2><ul>${g.sections.map(s => `<li><a href="#${s.id}">${s.h}</a></li>`).join('')}</ul></nav>
${body}
<section class="source" id="sources"><h2>Scope and sources</h2>
<p>This page explains general rules with examples written for this site. It is not a walkthrough of any listed app, and no app was tested for it. We checked the general rules against the pages below. The examples and the arithmetic are our own.</p>
${`<ul>${g.sources.map(([t, u]) => `<li><a href="${esc(u)}" rel="noopener">${t}</a></li>`).join('')}</ul>`}
<p class="small">${site.publisher ? `Published by <a href="/about/">${esc(site.publisher.name)}</a>. ` : ''}Text last updated <time datetime="${updatedOn(g)}">${longDate(updatedOn(g))}</time>.</p></section>
<nav class="onward" aria-label="Continue"><p>${dirText}</p><p><a href="${rel.path}">Next guide: ${rel.h1}</a></p><p><a href="/answers/#who-can-use">Check who can use these platforms</a></p></nav>
</div></article>`,
    schema: graph([
      pageNode(g, 'WebPage', { breadcrumb: { '@id': url(g.path + '#breadcrumb') }, mainEntity: { '@id': url(g.path + '#article') } }),
      { '@type': 'Article', '@id': url(g.path + '#article'), mainEntityOfPage: { '@id': url(g.path + '#webpage') }, headline: g.h1, description: g.description, inLanguage: site.lang, image: [url(`/assets/share/${g.key}.jpg`)], isAccessibleForFree: true, citation: g.sources.map(([name, u]) => ({ '@type': 'WebPage', name, url: u })), dateModified: updatedOn(g), about: { '@type': 'Thing', ...g.topic }, ...(publisher ? { publisher: { '@id': publisher['@id'] } } : {}) },
      crumbNode(g, trail)])
  })])
}

/* ---------- tambola at home ---------- */
for (const g of tambola) {
  g.updated ??= published
  const trail = [trailHome, hub, g]
  const more = tambola.filter(o => o !== g)
  const body = g.sections.map(s => `<section id="${s.id}"><h2>${s.h}</h2>${Object.entries(figures).reduce((h, [k, v]) => h.replace(k, v), s.html)}</section>`).join('\n')
  const side = g.practice ? practice(g.key, { heading: 'Play a practice round', href: more[0].path, cta: `Next: ${more[0].name}` }) : g.caller ? caller(calls) : ''
  const credit = publisher ? { author: { '@id': publisher['@id'] }, publisher: { '@id': publisher['@id'] } } : {}
  pages.push([g, layout(g, {
    article: true,
    main: `<article class="wrap page${side ? '' : ' solo'}">${breadcrumb(trail)}
<header class="art-head"><h1>${g.h1}</h1></header>
<div class="answer"><h2>${g.questionHeading}</h2><p>${g.answer}</p>${g.lead || ''}</div>
${side ? `<div class="practice-in">${side}</div>` : ''}
<div class="prose">
${g.facts ? `<dl class="facts">${g.facts.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>` : ''}
<nav class="on-page" aria-labelledby="toc-h"><h2 id="toc-h">On this page</h2><ul>${g.sections.map(s => `<li><a href="#${s.id}">${s.h}</a></li>`).join('')}</ul></nav>
${body}
<section class="source" id="sources"><h2>Scope and sources</h2>
<p>${g.scope}</p>
<ul>${g.sources.map(([t, u]) => `<li><a href="${esc(u)}" rel="noopener">${t}</a></li>`).join('')}</ul>
<p class="small">${site.publisher ? `Published by <a href="/about/">${esc(site.publisher.name)}</a>. ` : ''}Text last updated <time datetime="${g.updated}">${longDate(g.updated)}</time>.</p></section>
<nav class="onward" aria-labelledby="more-h"><h2 id="more-h">More tambola guides</h2>${more.map(o => `<p><a href="${o.path}">${o.name}</a></p>`).join('')}</nav>
</div></article>`,
    schema: graph([
      pageNode(g, 'WebPage', { breadcrumb: { '@id': url(g.path + '#breadcrumb') }, mainEntity: { '@id': url(g.path + '#article') } }),
      { '@type': 'Article', '@id': url(g.path + '#article'), mainEntityOfPage: { '@id': url(g.path + '#webpage') }, headline: g.h1, description: g.description, inLanguage: site.lang, image: [url(`/assets/share/${g.key}.jpg`)], isAccessibleForFree: true, datePublished: published, dateModified: g.updated, ...credit, about: { '@type': 'Thing', name: 'Tambola', alternateName: ['Housie', '90-ball bingo'], sameAs: 'https://en.wikipedia.org/wiki/Bingo_(British_version)' }, citation: g.sources.map(([name, u]) => ({ '@type': 'WebPage', name, url: u })) },
      ...(g.list ? [list(url(g.path + '#list'), g.h1, g.list.map(x => ({ name: x.name, url: url(`${g.path}#${x.id}`) })))] : []),
      crumbNode(g, trail)])
  })])
}

/* ---------- answers ---------- */
{
  const trail = [trailHome, ans]
  const heldText = held.length
    ? `<p>These listings are guide-only for now: ${held.map(p => `<a href="/#${p.slug}">${esc(p.name)}</a>`).join(', ')}.</p>`
    : '<p>No listing is on hold at the moment.</p>'
  const groups = [...new Set(answers.map(a => a.group))]
  pages.push([ans, layout(ans, {
    main: `<div class="wrap page">${breadcrumb(trail)}
<h1>Yono Bhai Play questions and answers</h1>
<p class="lede">Short answers about downloads, saved platforms, referrals and who can play. For the rules of a game, go to <a href="/how-to-play/">How to play</a>.</p>
<div class="qa"><nav class="toc" aria-label="Questions">${groups.map(gr => `<p class="toc-l">${gr}</p><ul>${answers.filter(a => a.group === gr).map(a => `<li><a href="#${a.id}">${a.q}</a></li>`).join('')}</ul>`).join('')}</nav>
<div class="prose">${answers.map(a => `<section id="${a.id}"><h2>${a.q}</h2><p class="first">${a.a}</p>${a.more.replace('%HELD%', heldText)}<p><a href="${a.link[0]}">${a.link[1]}</a></p></section>`).join('\n')}</div></div></div>`,
    schema: graph([
      pageNode(ans, 'WebPage', { breadcrumb: { '@id': url(ans.path + '#breadcrumb') }, mainEntity: { '@id': url(ans.path + '#faq') } }),
      { '@type': 'FAQPage', '@id': url(ans.path + '#faq'), mainEntity: answers.map(a => ({ '@type': 'Question', '@id': url(`${ans.path}#${a.id}`), name: a.q, acceptedAnswer: { '@type': 'Answer', text: a.a } })) },
      crumbNode(ans, trail)])
  })])
}

/* ---------- about ---------- */
{
  const trail = [trailHome, about]
  pages.push([about, layout(about, {
    main: `<div class="wrap page">${breadcrumb(trail)}
<img class="still" src="${still.src}" srcset="${still.set}" sizes="(min-width:1000px) 360px, (min-width:680px) 240px, 180px" width="${still.w}" height="${still.h}" alt="A cricket bat resting on three stumps beside a red ball and a green scorebook.">
<h1>About Yono Bhai Play</h1>
<p class="lede">An independent directory of ${N} gaming platforms, with plain guides to how the games work.</p>
<div class="prose">
<section id="ownership"><h2>Who runs this site?</h2>
${site.publisher ? `<p>${site.publisher.name === site.name ? `${esc(site.name)} publishes this site under its own name and runs separately from every platform it lists.` : `${esc(site.name)} is published by ${esc(site.publisher.name)}.`}${site.contactEmail ? ' You can reach us at <a href="mailto:' + esc(site.contactEmail) + '">' + esc(site.contactEmail) + '</a>.' : ''}</p>` : '<p>Yono Bhai Play runs separately from every platform it lists. The publisher’s legal name has not been added to this page yet.</p>'}
<p>We do not own, operate or represent any listed platform. We are also not connected to State Bank of India’s YONO app. Platform names and logos belong to their owners and are used to identify the listings.</p></section>
<section id="selection"><h2>How are listings chosen?</h2>
<p>A platform is listed when we have its name, its logo and a web address supplied for it. A listing is not a recommendation, a rating or a safety check.</p>
<ul><li>Categories come from the platform’s name. “Spin Rummy” appears under both Spin and Rummy.</li>
<li>“Our order” is an editorial order. It is not a ranking, and providers cannot see or change it here.</li>
<li>If an address does not clearly match a name, we hold the link and leave the guide open. <a href="/answers/#links-under-review">See the held listings</a>.</li></ul></section>
<section id="referrals"><h2>How does this site make money?</h2>
<p>Download links are referral links. If you sign up with a provider after using one, we may earn a commission. The link shows its destination before it opens, so you can cancel or copy it first.</p>
<p>The guides and practice rounds are separate from these links. Nothing you do in a practice round opens a provider’s site or earns us money.</p></section>
<section id="privacy"><h2>What does this site store?</h2>
<p>Your saved platforms are kept in this browser’s local storage under <code>ybp:saved</code>, and the practice rounds you have finished under <code>ybp:rounds</code>. Whether you skipped the practice round and where you were in the list are kept for the current session only. The <a href="/how-to-play/tambola-numbers/">tambola number caller</a> also keeps the numbers drawn for the current session, so a refresh does not end your game.</p>
${site.gtmId ? `<p>We use Google Analytics, loaded through Google Tag Manager, to see how the site is used. It sets cookies and sends Google details such as the pages you open, the links you follow, your browser and device type, and your approximate location. Words you type in the platform search become part of the page address, so Google can receive those too. Google explains <a href="https://policies.google.com/technologies/partner-sites">how it uses this information</a> and offers a <a href="https://tools.google.com/dlpage/gaoptout">browser add-on to opt out</a>. Blocking cookies does not stop any part of this site from working.</p>` : '<p>There are no analytics scripts or advertising cookies. Searches run on your device and are never sent to a third party.</p>'}
<p>There are no accounts. The web host may keep standard access logs, which can include your IP address and the page you asked for.</p>
<p>To remove everything, clear this site’s data in your browser settings.</p></section>
<section id="corrections"><h2>How do I report a mistake?</h2>
${site.contactEmail ? `<p>Email <a href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a> with the page address and what looks wrong. We check the claim against its source and change the page if it is wrong.</p>` : '<p>A contact address has not been added to this page yet. Until then, treat the provider’s own terms as the final word on its platform.</p>'}
<p>When a guide changes in a way that affects its meaning, we change the date shown on it. Spelling fixes do not change the date.</p></section>
<section id="responsible-play"><h2>Playing responsibly</h2>
<p>This site is for adults aged 18 or over. Games that take real money can cost you more than you planned, and no method of play removes that risk.</p>
<ul><li>Decide on a limit for time and money before you start, and stop when you reach it.</li>
<li>Do not play to win back a loss, and never borrow to play.</li>
<li>Take a break if you are hiding how much you play or it is affecting sleep, work or family.</li></ul>
<p>Help is available:</p>
<ul><li><a href="https://www.gamblingtherapy.org/" rel="noopener">Gambling Therapy</a> offers online advice and support to anyone affected by gambling, in any country.</li>
<li><a href="https://www.gamblersanonymous.org/ga/" rel="noopener">Gamblers Anonymous</a> lists peer-support meetings.</li>
<li>In India, <a href="tel:14416">Tele MANAS on 14416</a> is the government’s free mental health helpline, open 24 hours a day.</li></ul>
<p>Online money games are prohibited in India. <a href="/answers/#india-law">Read what the law covers</a>.</p></section>
<p class="small">Text last updated <time datetime="${updatedOn(about)}">${longDate(updatedOn(about))}</time>.</p>
</div></div>`,
    schema: graph([pageNode(about, 'AboutPage', { breadcrumb: { '@id': url(about.path + '#breadcrumb') }, dateModified: updatedOn(about) }), crumbNode(about, trail)])
  })])
}

/* ---------- write ---------- */
for (const [r, html] of pages) {
  const dir = path.join(out, r.path)
  await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(path.join(dir, 'index.html'), html)
}
const nf = { key: '404', path: '/404.html', title: `Page not found | ${site.name}`, description: 'This page does not exist.', noindex: true }
await fs.writeFile(path.join(out, '404.html'), layout(nf, { main: `<div class="wrap page lost">${ball('six')}<h1>That one’s gone over the boundary.</h1><p class="lede">The page you asked for does not exist. It may have moved, or the address may have a typing mistake.</p><p class="row"><a class="btn gold" href="/#platforms">Browse platforms</a><a class="btn line" href="/how-to-play/">Learn a game</a></p></div>` }))
await fs.writeFile(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([r]) => `  <url><loc>${url(r.path)}</loc><lastmod>${updatedOn(r)}</lastmod></url>`).join('\n')}\n</urlset>\n`)
// IndexNow checks that this file is on the site before it accepts addresses.
if (!preview && site.indexNowKey) await fs.writeFile(path.join(out, `${site.indexNowKey}.txt`), site.indexNowKey)
await fs.writeFile(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`)
console.log(`Built ${pages.length} pages + 404 into ${path.basename(out)}: ${N} listings, ${N - held.length} with live links, ${held.length} guide-only.`)
if (!site.publisher) console.log('Reminder: publisher is not set in src/data/site.json.')
if (!site.contactEmail) console.log('Reminder: contactEmail is not set in src/data/site.json.')
