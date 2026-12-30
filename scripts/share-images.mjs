// Draws the 1200 x 630 share images from the same components the site uses. Run after changing the artwork.
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { sprite, mark, hand, grid, bingoGrid, wheelArt, ballArt, batArt, gameBall, rounds, ticketArt, sampleRows } from '../src/ui.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const font = async f => (await fs.readFile(`${root}node_modules/${f}`)).toString('base64')
const css = (await fs.readFile(`${root}src/client/style.css`, 'utf8'))
  .replace('/assets/fonts/display.woff2', `data:font/woff2;base64,${await font('@fontsource/saira-condensed/files/saira-condensed-latin-700-normal.woff2')}`)
  .replace('/assets/fonts/body.woff2', `data:font/woff2;base64,${await font('@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2')}`)
const kit = `<div class="kit"><svg viewBox="0 0 90 358" class="b1">${batArt}</svg><svg viewBox="0 0 100 100" class="b2">${ballArt}</svg></div>`
const wheelBig = `<svg viewBox="0 0 200 204" width="330">${wheelArt()}</svg>`
const S = 'star'; const B = 'bell'; const L = 'leaf'
const art = {
  home: ['Find your game. Learn to play.', kit],
  guides: ['Six game guides', `<div class="ring">${mark('huge')}${['rummy', 'slots', 'spin', 'arcade', 'bingo', 'mixed'].map(gameBall).join('')}</div>`],
  rummy: ['How to play rummy', hand([['5', 'heart'], ['6', 'heart'], ['7', 'heart']], 'fan')],
  slots: ['How to read a slot game', grid([[B, L, B], [S, S, S], [L, B, L]], { line: 1, label: '' })],
  spin: ['How spin games work', wheelBig],
  arcade: ['How to start an arcade game', rounds.arcade.moves[0].board],
  bingo: ['How to play bingo', bingoGrid([[3, 7, 12, 15]], [3, 7, 12], '', { big: true, want: 15 })],
  tambola: ['How to play tambola', ticketArt(sampleRows, [6, 21, 43, 64, 82])],
  'tambola-tickets': ['Printable tambola tickets', ticketArt(sampleRows)],
  'tambola-numbers': ['Tambola numbers 1 to 90', '<div class="coins"><span>7</span><span>26</span><span>90</span></div>'],
  'tambola-games-for-kitty': ['Tambola games for a kitty party', ticketArt(sampleRows, [6, 12, 21, 39, 51, 67, 90])],
  'tambola-themes': ['Tambola themes', `<div class="tri">${ticketArt(sampleRows)}</div>`],
  mixed: ['How to start on a platform', `<div class="solved">${rounds.mixed.moves[0].board}</div>`],
  answers: ['Check the address first', '<div class="mock"><p>This link opens</p><p class="h">provider.example</p><div><span class="btn line">Cancel</span><span class="btn gold">Continue to site</span></div></div>'],
  about: ['', mark('giant')]
}
const logoData = 'data:image/svg+xml;base64,' + (await fs.readFile(`${root}src/assets/logo.svg`)).toString('base64')
const extra = `
body{width:1200px;height:630px;overflow:hidden}
.s{--text:#fff;--soft:#D0E0D4;color:#fff;position:absolute;inset:0;display:grid;grid-template-rows:auto 1fr auto;justify-items:center;align-items:center;padding:44px 60px 40px;text-align:center;background:repeating-linear-gradient(90deg,var(--grass) 0 100px,var(--grass-2) 100px 200px)}
.s::before{content:"";position:absolute;inset:-60px 24px;border:5px dashed #fff;opacity:.28;border-radius:50%}
.s>*{position:relative}
.s h1{font-size:88px;line-height:1;color:#fff;max-width:1080px}
.w{display:flex;align-items:center;gap:14px;font:700 44px/1 var(--display)}.w .mark{width:72px;height:72px}
.kit{position:relative;width:760px;height:300px}.b1{position:absolute;width:150px;left:270px;top:-150px;rotate:72deg}.b2{position:absolute;width:150px;right:20px;top:6px}
.pc{width:134px;height:190px;border-radius:14px;padding:12px 16px}.pc .rank{font-size:80px}.pc .i{font-size:76px}
.hand{gap:26px;flex-wrap:nowrap}.fan .pc{width:172px;height:244px;padding:16px 20px}.fan .rank{font-size:104px}.fan .i{font-size:100px}.fan .pc:first-child{rotate:-6deg;translate:0 10px}.fan .pc:last-child{rotate:6deg;translate:0 10px}
.reels{grid-template-columns:repeat(3,128px);gap:10px;padding:16px;border-radius:18px}.cell{height:96px;font-size:54px;border-radius:8px}.cell.line{box-shadow:0 0 0 4px var(--willow)}
.level{width:620px;padding:30px 40px;border-radius:18px;text-align:left}.level dt{font-size:28px}.level dd{font-size:84px}progress{height:24px;margin:20px 0}.rings span{width:44px;height:44px;border-width:9px}
.bingo.one{padding:20px;gap:14px;border-radius:18px}.bingo.one.b4{grid-template-columns:repeat(4,160px)}.bingo.one span{height:170px;font-size:96px;border-radius:10px}
.bingo .hit{box-shadow:inset 0 0 0 7px var(--willow)}.bingo .want{box-shadow:inset 0 0 0 4px var(--paper-ink)}
.ticket{width:900px;max-width:none;gap:6px;padding:14px;border-radius:16px;margin:0}.ticket>*{min-height:92px;border-radius:7px}.ticket span{font-size:54px}.ticket .hit{box-shadow:inset 0 0 0 5px var(--willow)}
.coins{display:flex;gap:44px}.coins span{display:grid;place-items:center;width:230px;height:230px;border-radius:50%;background:var(--cream);color:var(--paper-ink);font:700 120px/1 var(--display);box-shadow:inset 0 0 0 12px var(--pitch),0 10px 0 rgb(0 0 0/.25)}
.tri{padding:0;border-top:20px solid #E8862E;border-bottom:20px solid #1C8A3C;border-radius:20px;background:#fff}.tri .ticket{background:#fff}.tri .ticket i{background:#EDEFEA}.tri .ticket span{box-shadow:inset 0 0 0 2px #C9D0C6}
.menu-demo{width:480px;font-size:30px;padding:14px;gap:8px;text-align:left}.menu-demo li{padding:9px 26px}
.mock{--text:var(--paper-ink);--soft:#4C5A50;color:var(--paper-ink);background:var(--cream);border-radius:18px;padding:32px 44px;width:720px;text-align:left;font-size:28px}.mock .h{font:700 58px/1.2 var(--body);color:var(--cherry)}.mock div{display:grid;grid-template-columns:1fr 1.6fr;gap:16px;margin-top:24px}.mock .btn{font-size:28px;min-height:84px}
.ring{position:relative;width:860px;height:350px;display:grid;place-items:center}.huge{width:200px;height:200px}.giant{width:380px;height:380px}
.ring .ball{position:absolute;width:130px;height:130px}.ring .ball .i{font-size:56px}
.ring .ball:nth-of-type(1){left:0;top:30px}.ring .ball:nth-of-type(2){left:180px;top:200px}.ring .ball:nth-of-type(3){left:180px;top:0}.ring .ball:nth-of-type(4){right:180px;top:0}.ring .ball:nth-of-type(5){right:180px;top:200px}.ring .ball:nth-of-type(6){right:0;top:30px}`
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await fs.mkdir(`${root}src/assets/share`, { recursive: true })
// Name one or more keys to draw only those: npm run share -- tambola
const only = process.argv.slice(2)
const jobs = Object.entries(art).filter(([k]) => !only.length || only.includes(k))
for (const [key, [title, visual]] of jobs) {
  await page.setContent((`<!doctype html><style>${css}${extra}</style>${sprite}<div class="s">${title ? `<h1>${title}</h1>` : '<span></span>'}<div>${visual}</div><p class="w">${key === 'about' ? '' : mark()}Yono Bhai Play</p></div>`).replaceAll('/assets/logo.svg', logoData))
  await page.evaluate(() => document.fonts.ready)
  await sharp(await page.screenshot()).jpeg({ quality: 84, mozjpeg: true }).toFile(`${root}src/assets/share/${key}.jpg`)
}
await browser.close()
console.log(`${jobs.length} share images written to src/assets/share`)
