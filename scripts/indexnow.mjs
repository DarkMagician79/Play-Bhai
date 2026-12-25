// Tells IndexNow search engines (Bing and others) that the pages in the sitemap are new or changed.
// Run after uploading dist. Add --check to test the live site without sending anything.
import fs from 'node:fs/promises'

const read = p => fs.readFile(new URL(`../${p}`, import.meta.url), 'utf8')
const site = JSON.parse(await read('src/data/site.json'))
const key = site.indexNowKey
const stop = m => { console.error(m); process.exit(1) }
if (!key) stop('No indexNowKey in src/data/site.json.')

const urlList = [...(await read('dist/sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])
const keyLocation = `${site.origin}/${key}.txt`
const get = async u => { try { const r = await fetch(u, { signal: AbortSignal.timeout(15000), cache: 'no-store' }); return { status: r.status, text: await r.text() } } catch (e) { return { status: 0, text: e.message } } }

const [file, ...live] = await Promise.all([keyLocation, ...urlList].map(get))
if (file.status !== 200 || file.text.trim() !== key) stop(`Not sent. The key file is not live at ${keyLocation} (status ${file.status}). Upload dist first.`)
const missing = urlList.filter((u, i) => live[i].status !== 200 || !live[i].text.includes(`<link rel="canonical" href="${u}">`))
if (missing.length) stop(`Not sent. These pages are not live yet:\n${missing.join('\n')}`)
console.log(`Key file and ${urlList.length} pages are live.`)
if (process.argv.includes('--check')) process.exit()

const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: new URL(site.origin).host, key, keyLocation, urlList }), signal: AbortSignal.timeout(20000) })
if (r.status === 200 || r.status === 202) console.log(`Sent ${urlList.length} addresses to IndexNow (status ${r.status}${r.status === 202 ? ', key check pending' : ''}).`)
else stop(`IndexNow refused the request: ${r.status} ${(await r.text()).slice(0, 300)}`)
