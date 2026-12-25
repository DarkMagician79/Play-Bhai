// Matches each register row to a file in the source folder and writes small WebP copies.
// The source folder is only ever read. Run alone to check matches: node import-logos.mjs "WEBP YONO LOGO"
import fs from 'node:fs/promises'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import sharp from 'sharp'

const EXT = ['.webp', '.png', '.jpg', '.jpeg']
const loose = s => s.toLowerCase().replace(/[^a-z0-9]/g, '')

export async function matchLogos (dir, platforms) {
  const files = (await fs.readdir(dir)).filter(f => EXT.includes(path.extname(f).toLowerCase()))
    .sort((a, b) => EXT.indexOf(path.extname(a).toLowerCase()) - EXT.indexOf(path.extname(b).toLowerCase()))
  const base = f => path.basename(f, path.extname(f))
  const used = new Set()
  const matches = platforms.map(p => {
    const exact = files.find(f => base(f) === p.source)
    const file = exact || files.find(f => loose(base(f)) === loose(p.source))
    if (!file) throw new Error(`No logo file for ${p.name} (looked for "${p.source}")`)
    used.add(file)
    return { platform: p, file, exact: Boolean(exact) }
  })
  return { matches, unused: files.filter(f => !used.has(f)) }
}

export async function prepareLogos (dir, platforms, outDir) {
  await fs.mkdir(outDir, { recursive: true })
  const { matches } = await matchLogos(dir, platforms)
  const result = {}
  await Promise.all(matches.map(async ({ platform: p, file }) => {
    const src = path.join(dir, file)
    const meta = await sharp(src).metadata()
    const side = Math.max(meta.width, meta.height)
    // Files saved without transparency carry white corners. CSS rounds those on screen; pixels stay as supplied.
    const { data } = await sharp(src).ensureAlpha().extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true })
    const flat = data[3] > 250
    const widths = [...new Set([Math.min(144, side), Math.min(216, side)])]
    for (const w of widths) {
      await sharp(src).resize(w, w, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(path.join(outDir, `${p.slug}-${w}.webp`))
    }
    result[p.slug] = { flat, src: `/assets/logos/${p.slug}-${widths[0]}.webp`, srcset: widths.map(w => `/assets/logos/${p.slug}-${w}.webp ${w}w`).join(', ') }
  }))
  return result
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = process.argv[2] || 'WEBP YONO LOGO'
  const platforms = JSON.parse(await fs.readFile(new URL('./src/data/platforms.json', import.meta.url), 'utf8'))
  const { matches, unused } = await matchLogos(dir, platforms)
  for (const m of matches) console.log(`${String(m.platform.id).padStart(2)}  ${m.platform.name.padEnd(15)} ${m.file}${m.exact ? '' : '  (loose match)'}`)
  console.log(`\n${matches.length} matched, ${matches.filter(m => m.exact).length} by exact name.\nNot used: ${unused.join(', ')}`)
  console.log('Rebuilding dist…')
  spawnSync(process.execPath, [fileURLToPath(new URL('./src/build.mjs', import.meta.url))], { stdio: 'inherit' })
}
