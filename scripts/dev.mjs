// Rebuild on change and serve the result. Refresh the browser to see an edit.
import { spawn } from 'node:child_process'
import { watch } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { serve } from './serve.mjs'
const root = fileURLToPath(new URL('..', import.meta.url))
const build = () => new Promise(resolve => spawn(process.execPath, ['src/build.mjs'], { cwd: root, stdio: 'inherit' }).on('exit', resolve))
await build()
await serve('dist', 4173)
console.log('Development server at http://localhost:4173/')
let timer; let busy = Promise.resolve()
watch(root + 'src', { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(() => { busy = busy.then(build) }, 150) })
