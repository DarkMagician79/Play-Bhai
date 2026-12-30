/* Yono Bhai Play. No dependencies. */
// Google tag. It lives here because the security policy blocks inline scripts.
window.dataLayer = window.dataLayer || []
function gtag () { window.dataLayer.push(arguments) }
gtag('js', new Date())
// Tag Manager starts its "All Pages" and "Initialization" triggers on this event.
window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

(() => {
  'use strict'
  const d = document
  const $ = (s, r = d) => r.querySelector(s)
  const $$ = (s, r = d) => [...r.querySelectorAll(s)]
  const STEP = 12

  // Measurement hook. These events stay on the page unless a script listens for "ybp:track".
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const track = (event, data = {}) => d.dispatchEvent(new CustomEvent('ybp:track', { detail: { event, ...data } }))

  // Storage that falls back to memory when the browser blocks it.
  const store = (name) => {
    const mem = {}
    let area = null
    try { area = window[name]; area.setItem('ybp:t', '1'); area.removeItem('ybp:t') } catch { area = null }
    return {
      ok: Boolean(area),
      get: k => { try { return area ? area.getItem(k) : mem[k] ?? null } catch { return mem[k] ?? null } },
      set: (k, v) => { mem[k] = v; try { area && area.setItem(k, v) } catch { /* quota: memory copy remains */ } }
    }
  }
  const local = store('localStorage')
  const session = store('sessionStorage')

  /* ---------- saved list ---------- */
  let saved
  try { saved = new Set(JSON.parse(local.get('ybp:saved') || '[]')) } catch { saved = new Set() }
  const badge = $('[data-count]')
  const paintBadge = () => { badge.textContent = saved.size; badge.hidden = !saved.size }
  paintBadge()

  /* ---------- menu ---------- */
  const menu = $('.menu')
  d.addEventListener('click', e => { if (menu.open && (!menu.contains(e.target) || e.target.closest('.menu a'))) menu.open = false })
  d.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus() } })

  /* ---------- motion ---------- */
  // Bowl the hero ball again. With reduced motion there are no animations to restart.
  const playShot = () => $$('.bat, .cherry, .roller, .roller svg').forEach(x => x.getAnimations().forEach(a => { a.currentTime = 0; a.play() }))
  const pop = x => { if (!calm.matches) x.animate([{ scale: 1 }, { scale: 1.4 }, { scale: 1 }], { duration: 280, easing: 'ease-out' }) }

  // Browsers without scroll-driven animation get the same delivery from a scroll listener.
  const ground = $('#ground')
  if (ground && !calm.matches && !CSS.supports('animation-timeline: view()')) {
    const run = (x, frames) => { const a = x.animate(frames, { duration: 1000, fill: 'both' }); a.pause(); return a }
    const all = [
      run($('.delivery', ground), [{ transform: 'none' }, { transform: 'translateY(100%)' }]),
      run($('.delivery svg', ground), [{ rotate: '0deg' }, { rotate: '1800deg' }]),
      ...$$('.stumps.z .bail', ground).map((x, i) => run(x, [{ transform: 'none' }, { transform: 'none', offset: 0.97 }, { transform: i ? 'translate(16px,-15px) rotate(70deg)' : 'translate(-16px,-19px) rotate(-60deg)' }]))
    ]
    let queued = false
    const bowl = () => {
      queued = false
      const r = ground.getBoundingClientRect()
      const t = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))) * 1000
      all.forEach(a => { a.currentTime = t })
    }
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(bowl) } }, { passive: true })
    bowl()
  }

  /* ---------- practice rounds ---------- */
  let finished
  try { finished = new Set(JSON.parse(local.get('ybp:rounds') || '[]')) } catch { finished = new Set() }
  const paintDone = () => $$('[data-done]').forEach(x => { x.hidden = !finished.has(x.dataset.done) })
  paintDone()

  for (const felt of $$('[data-practice]')) {
    const steps = $$('.step', felt)
    const dots = $$('.prog i', felt)
    const now = $('[data-now]', felt)
    const key = felt.dataset.practice
    let at = 0
    let clean = 0 // moves answered correctly on the first try

    const go = n => {
      at = n
      steps.forEach((s, i) => s.classList.toggle('on', i === n))
      now.textContent = `Ball ${n + 1} of ${steps.length}`
      $('.ask', steps[n]).focus({ preventScroll: true })
    }

    felt.addEventListener('click', e => {
      if (e.target.closest('[data-next]')) return go(at + 1)
      if (e.target.closest('[data-again]')) {
        clean = 0
        dots.forEach(x => { x.className = '' })
        for (const s of steps) {
          s.classList.remove('solved')
          $('.say', s).textContent = ''
          $$('.opt', s).forEach(o => { o.classList.remove('right', 'wrong', 'moved'); o.removeAttribute('aria-disabled') })
        }
        return go(0)
      }
      const b = e.target.closest('.opt')
      const step = steps[at]
      if (!b || step.classList.contains('solved')) return
      const ok = 'ok' in b.dataset
      const say = $('.say', step)
      say.textContent = b.dataset.say
      track('practice_answer', { guide: key, move: at + 1, result: ok ? 'correct' : 'retry' })
      if (ok) {
        const first = !$('.wrong', step)
        const from = b.getBoundingClientRect()
        if (first) clean++
        dots[at].className = first ? 'got' : 'late'
        if (first) playShot()
        b.classList.add('right')
        step.classList.add('solved')
        $$('.opt', step).forEach(o => o.setAttribute('aria-disabled', 'true'))
        // The chosen card travels from the hand to the empty space.
        const to = $('.fill', step)
        if (to) {
          b.classList.add('moved')
          const r = to.getBoundingClientRect()
          if (!calm.matches) to.animate([{ transformOrigin: '0 0', transform: `translate(${from.left - r.left}px,${from.top - r.top}px) scale(${from.width / r.width}) rotate(-5deg)` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.25,1)' })
        }
        if (at === steps.length - 1) {
          // Shown in the progress line, and read out with the feedback.
          now.textContent = `Finished: ${clean} of ${steps.length} first try`
          const heard = d.createElement('span')
          heard.className = 'vh'
          heard.textContent = ` Round finished: ${clean} of ${steps.length} on the first try.`
          say.append(heard)
          finished.add(key)
          local.set('ybp:rounds', JSON.stringify([...finished]))
          paintDone()
          track('practice_complete', { guide: key, firstTry: clean })
        }
      } else b.classList.add('wrong')
    })
  }

  /* ---------- tambola number caller ---------- */
  const callerBox = $('[data-caller]')
  if (callerBox) {
    const cells = $$('.board90 li', callerBox)
    const big = $('[data-big]', callerBox)
    const nick = $('[data-nick]', callerBox)
    const drawBtn = $('[data-draw]', callerBox)
    const clearBtn = $('[data-clear]', callerBox)
    let sure = 0
    let drawn = []
    try { drawn = JSON.parse(session.get('ybp:caller') || '[]') } catch { drawn = [] }
    // Only a list of different whole numbers from 1 to 90 is accepted.
    if (!Array.isArray(drawn) || new Set(drawn).size !== drawn.length || drawn.some(n => !Number.isInteger(n) || n < 1 || n > 90)) drawn = []
    // Every number still left has the same chance: values that would favour some numbers are thrown away.
    const pick = n => {
      const box = new Uint32Array(1)
      const top = 4294967296 - 4294967296 % n
      do crypto.getRandomValues(box); while (box[0] >= top)
      return box[0] % n
    }
    const settle = () => { clearTimeout(sure); sure = 0; clearBtn.textContent = 'Start again' }
    const paintCall = () => {
      const now = drawn.at(-1)
      cells.forEach((c, i) => { c.className = i + 1 === now ? 'hit now' : drawn.includes(i + 1) ? 'hit' : '' })
      big.textContent = now ?? 'Ready'
      nick.textContent = now ? cells[now - 1].dataset.say : 'Press Next number to start'
      const left = 90 - drawn.length
      $('[data-left]', callerBox).textContent = left ? `${left} number${left === 1 ? '' : 's'} left` : 'All 90 called'
      const last = $('[data-last]', callerBox)
      const before = drawn.slice(-6, -1).reverse()
      last.hidden = !before.length
      last.textContent = `Before that: ${before.join(', ')}`
      drawBtn.disabled = !left
      clearBtn.hidden = !drawn.length
    }
    drawBtn.addEventListener('click', () => {
      settle()
      const left = cells.map((_, i) => i + 1).filter(n => !drawn.includes(n))
      if (!left.length) return
      drawn.push(left[pick(left.length)])
      session.set('ybp:caller', JSON.stringify(drawn))
      paintCall()
      track('caller_draw', { count: drawn.length })
    })
    // Two presses, so a slip of the thumb does not end a game.
    clearBtn.addEventListener('click', () => {
      if (!sure) { clearBtn.textContent = 'Press again to clear'; sure = setTimeout(settle, 4000); return }
      settle(); drawn = []; session.set('ybp:caller', '[]'); paintCall(); drawBtn.focus()
    })
    paintCall()
  }

  const grid = $('#grid')
  if (!grid) return

  /* ---------- directory ---------- */
  const cards = $$('.card', grid)
  const input = $('#q')
  const chips = $$('.chip')
  const more = $('#more')
  const count = $('#count')
  const reset = $('#reset')
  const empty = $('#empty')
  const sort = $('#sort')
  const quick = $('#quick')
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '')
  const nameOf = c => $('h3', c).textContent
  const catOf = k => chips.find(c => c.dataset.cat === k)
  const state = { q: '', cat: 'all', saved: false, sort: '', shown: STEP }

  const query = raw => norm(raw.trim().replace(/^[a-z]+:\/\//i, '').replace(/^www\./i, '').replace(/[/?#].*$/, ''))
  const hit = (c, q) => !q || c.dataset.n.includes(q) || (q.length > 3 && (c.dataset.d || '').includes(q))
  const matching = () => {
    const q = query(state.q)
    return $$('.card', grid).filter(c => hit(c, q) && (state.cat === 'all' || c.dataset.c.split(' ').includes(state.cat)) && (!state.saved || saved.has(c.id)))
  }

  // Only the number plates that change turn over.
  const setPlates = (id, n) => {
    const box = $(id)
    const old = box.textContent.padStart(2)
    const next = String(n).padStart(old.length)
    if (next === old) return
    box.replaceChildren(...[...next].flatMap((x, k) => {
      if (x === ' ') return []
      const i = d.createElement('i')
      i.textContent = x
      if (x !== old[k]) i.className = 'flip'
      return i
    }))
  }

  // After a filter or sort, the platforms run out from the pitch to their places.
  const takeField = () => {
    if (calm.matches) return
    $$('.card:not([hidden])', grid).slice(0, STEP).forEach((c, i) => c.animate([{ translate: 'var(--in)' }, { translate: '0px' }], { duration: 320, delay: i * 22, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' }))
  }

  function render ({ push = true } = {}) {
    const list = matching()
    const show = new Set(list.slice(0, state.shown))
    for (const c of cards) c.hidden = !show.has(c)
    ;[...show].forEach((c, i) => c.classList.toggle('leg', i % 2 === 1))
    const n = list.length
    const bits = []
    if (state.saved) bits.push('saved')
    if (state.cat !== 'all') bits.push(`in ${catOf(state.cat).textContent}`)
    if (state.q.trim()) bits.push(`matching “${state.q.trim()}”`)
    count.textContent = `Showing ${show.size} of ${n} platform${n === 1 ? '' : 's'}${bits.length ? ' ' + bits.join(' ') : ''}`
    const filtered = bits.length > 0
    reset.hidden = !filtered || !n
    more.hidden = n <= state.shown
    more.textContent = `Show ${Math.min(STEP, n - state.shown)} more`
    empty.hidden = n > 0
    $('#ground').hidden = !n
    setPlates('#p-show', show.size); setPlates('#p-all', n)
    if (!n) {
      $('p', empty).textContent = state.saved && !saved.size
        ? 'You have not saved anything yet. Use the bookmark on a listing to keep it here.'
        : state.q.trim() ? `No platform matches “${state.q.trim()}”. Check the spelling or try part of the name.` : 'No platform matches these filters.'
    }
    chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.cat === state.cat)))
    if (push) remember()
    return n
  }

  function remember () {
    const p = new URLSearchParams()
    if (state.cat !== 'all') p.set('category', state.cat)
    if (state.q.trim()) p.set('q', state.q.trim())
    if (state.saved) p.set('saved', '1')
    if (state.sort) p.set('sort', state.sort)
    const qs = p.toString()
    try { history.replaceState(history.state, '', (qs ? '/?' + qs : '/') + (qs ? '#platforms' : '')) } catch { /* sandboxed page */ }
  }

  function applySort () {
    const order = state.sort === 'az' ? [...cards].sort((a, b) => nameOf(a).localeCompare(nameOf(b), 'en', { numeric: true })) : cards
    grid.append(...order)
    sort.value = state.sort
  }

  function clearAll () {
    Object.assign(state, { q: '', cat: 'all', saved: false, shown: STEP })
    input.value = ''
    quick.hidden = true
    setPractice()
    render()
  }

  // A link to one listing must work even if that listing sits beyond the first batch or outside the filter.
  function reveal (id, { focus = false } = {}) {
    const c = cards.find(x => x.id === id)
    if (!c) return false
    let i = matching().indexOf(c)
    if (i < 0) { clearAll(); i = matching().indexOf(c) }
    state.shown = Math.max(state.shown, Math.ceil((i + 1) / STEP) * STEP)
    render({ push: false })
    cards.forEach(x => x.classList.toggle('found', x === c))
    c.scrollIntoView({ block: 'center' })
    if (focus) $('.actions .btn', c).focus({ preventScroll: true })
    return true
  }

  /* ---------- practice on home ---------- */
  const table = $('#practice')
  const felts = $$('[data-practice]', table)
  const unskip = $('.unskip', table)
  const toPractice = $('#to-practice')
  const words = { rummy: 'rummy', slots: 'slots', spin: 'spin', arcade: 'arcade', mixed: 'first-visit' }
  let skipped = session.get('ybp:skip') === '1'
  function setPractice () {
    const key = { all: 'rummy', yono: 'mixed', jaiho: 'mixed', others: 'mixed' }[state.cat] || state.cat
    const before = chips[0].getBoundingClientRect().top
    felts.forEach(f => { f.hidden = skipped || f.dataset.practice !== key })
    unskip.hidden = !skipped
    toPractice.hidden = state.cat === 'all' || skipped
    toPractice.textContent = `Try a ${words[key]} practice round`
    // The practice table sits above the list. Hold the list still when its height changes.
    const shift = chips[0].getBoundingClientRect().top - before
    if (shift && before < innerHeight) scrollBy({ top: shift, behavior: 'instant' })
  }
  table.addEventListener('click', e => {
    if (e.target.closest('[data-skip]')) { skipped = true; session.set('ybp:skip', '1'); setPractice(); input.focus() }
    if (e.target === unskip) { skipped = false; session.set('ybp:skip', '0'); setPractice(); $('.step.on .ask', felts.find(f => !f.hidden)).focus() }
  })

  /* ---------- search ---------- */
  let timer
  const qStatus = $('#quick-status')
  function paintQuick () {
    const has = Boolean(query(state.q))
    quick.replaceChildren()
    quick.hidden = !has
    if (!has) { qStatus.textContent = ''; return }
    const list = matching()
    for (const c of list.slice(0, 4)) {
      const a = d.createElement('a')
      a.href = '#' + c.id
      const img = $('.logo', c).cloneNode()
      img.loading = 'eager'; img.sizes = '36px'
      a.append(img, nameOf(c))
      quick.append(a)
    }
    if (list.length > 4) {
      const a = d.createElement('a')
      a.href = '#platforms'; a.className = 'all'; a.textContent = `See all ${list.length} matches`
      quick.append(a)
    } else if (!list.length) {
      const p = d.createElement('p')
      p.textContent = 'No match. Check the spelling or try part of the name.'
      quick.append(p)
    }
    qStatus.textContent = `${list.length} platform${list.length === 1 ? '' : 's'} found`
  }
  input.addEventListener('input', () => {
    state.q = input.value
    // Searching always covers the whole directory.
    if (state.cat !== 'all' || state.saved) { state.cat = 'all'; state.saved = false; setPractice() }
    state.shown = STEP
    clearTimeout(timer)
    timer = setTimeout(() => { render(); paintQuick() }, 90)
  })
  $('.search').addEventListener('submit', e => {
    e.preventDefault()
    clearTimeout(timer)
    render(); paintQuick()
    $('#platforms').scrollIntoView()
    input.blur()
  })
  quick.addEventListener('click', e => {
    const a = e.target.closest('a')
    if (!a) return
    e.preventDefault()
    if (a.classList.contains('all')) { $('#platforms').scrollIntoView(); return }
    reveal(a.hash.slice(1), { focus: true })
  })

  /* ---------- controls ---------- */
  for (const c of chips) {
    c.addEventListener('click', () => {
      Object.assign(state, { cat: c.dataset.cat, shown: STEP })
      setPractice()
      const n = render()
      takeField()
      c.scrollIntoView({ block: 'nearest', inline: 'center' })
      track('filter_select', { category: state.cat, results: n })
    })
  }
  sort.addEventListener('change', () => { state.sort = sort.value; applySort(); render(); takeField() })
  reset.addEventListener('click', () => { clearAll(); chips[0].focus({ preventScroll: true }) })
  $('#empty-reset').addEventListener('click', () => { clearAll(); chips[0].focus() })
  more.addEventListener('click', () => {
    const first = state.shown
    state.shown += STEP
    render({ push: false })
    if (more.hidden) $('.actions .btn', matching()[first]).focus({ preventScroll: true })
  })
  $('[data-saved]').addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    Object.assign(state, { saved: true, cat: 'all', q: '', shown: STEP })
    input.value = ''; quick.hidden = true
    setPractice(); render()
    $('#platforms').scrollIntoView()
  })

  /* ---------- cards ---------- */
  const paintSave = c => {
    const on = saved.has(c.id)
    $('.save', c).setAttribute('aria-pressed', String(on))
  }
  cards.forEach(c => {
    paintSave(c)
    // Swap the no-script disclosure for a button that opens the same details in a dialog.
    const box = $('.dl', c)
    if (box) {
      const s = $('summary', box)
      const b = d.createElement('button')
      b.type = 'button'; b.className = s.className + ' dl-open'; b.setAttribute('aria-haspopup', 'dialog')
      b.append(...s.childNodes)
      b._href = $('.go', box).getAttribute('href')
      b._host = $('.host', box).textContent
      b._shared = $('.shared', box)?.textContent || ''
      box.replaceWith(b)
    }
    $('.guide', c).setAttribute('aria-haspopup', 'dialog')
  })

  const dl = $('#dl-dialog')
  const gd = $('#guide-dialog')
  let opener = null
  let current = null
  const headFrom = (dlg, c, title) => {
    const from = $('.logo', c); const to = $('.logo', dlg)
    to.src = from.src; to.srcset = from.srcset; to.sizes = '72px'; to.className = from.className
    $('h2', dlg).textContent = title
  }
  const open = (dlg, btn, c) => { opener = btn; current = c; dlg.showModal(); dlg.scrollTop = 0 }
  for (const dlg of [dl, gd]) {
    dlg.addEventListener('close', () => { opener?.focus({ preventScroll: true }) })
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close() })
  }

  grid.addEventListener('click', e => {
    const c = e.target.closest('.card')
    if (!c) return
    const s = e.target.closest('.save')
    if (s) {
      const on = !saved.has(c.id)
      saved[on ? 'add' : 'delete'](c.id)
      local.set('ybp:saved', JSON.stringify([...saved]))
      paintSave(c); paintBadge()
      if (on) { pop($('.i', s)); pop(badge) }
      if (state.saved && !on) {
        const at = matching().length ? matching()[0] : null
        render()
        at ? $('.save', at).focus({ preventScroll: true }) : $('#empty-reset').focus()
      } else count.textContent = `${nameOf(c)} ${on ? 'saved' : 'removed from Saved'}.${on && !local.ok ? ' This browser blocks storage, so it lasts for this visit only.' : ''}`
      return
    }
    const b = e.target.closest('.dl-open')
    if (b) {
      headFrom(dl, c, `Download ${nameOf(c)}`)
      $('[data-host]', dl).textContent = b._host
      const sh = $('[data-shared]', dl)
      sh.textContent = b._shared; sh.hidden = !b._shared
      $('[data-go]', dl).setAttribute('href', b._href)
      $('[data-copied]', dl).textContent = ''
      open(dl, b, c)
      track('download_preview', { platform: c.id, sharedDomain: Boolean(b._shared) })
      return
    }
    const g = e.target.closest('.guide')
    if (g && !(e.metaKey || e.ctrlKey || e.shiftKey)) {
      e.preventDefault()
      headFrom(gd, c, `${nameOf(c)} guide`)
      $('[data-short]', gd).textContent = $('#short-' + c.dataset.g).textContent
      $('[data-full]', gd).setAttribute('href', g.getAttribute('href'))
      open(gd, g, c)
      track('guide_open', { platform: c.id, guide: c.dataset.g })
    }
  })

  $('[data-copy]', dl).addEventListener('click', async () => {
    const href = $('[data-go]', dl).getAttribute('href')
    const msg = $('[data-copied]', dl)
    try { await navigator.clipboard.writeText(href); msg.textContent = 'Link copied.' } catch {
      const f = d.createElement('input')
      f.readOnly = true; f.value = href; f.setAttribute('aria-label', 'Link to copy')
      msg.replaceChildren('Your browser blocked copying. Select the link below instead.', f)
      f.focus(); f.select()
    }
  })
  $('[data-go]', dl).addEventListener('click', () => track('referral_click', { platform: current.id, page: 'home', placement: 'download-dialog' }))

  /* ---------- start and return ---------- */
  const params = new URLSearchParams(location.search)
  const cat = params.get('category')
  if (cat && catOf(cat)) state.cat = cat
  state.q = (params.get('q') || '').slice(0, 80)
  state.saved = params.get('saved') === '1'
  state.sort = params.get('sort') === 'az' ? 'az' : ''
  input.value = state.q
  if (state.sort) applySort()

  const nav = performance.getEntriesByType('navigation')[0]?.type
  let back = null
  if (nav === 'back_forward' || nav === 'reload') { try { back = JSON.parse(session.get('ybp:view')) } catch { back = null } }
  if (back && back.search !== location.search) back = null
  if (back) state.shown = Math.max(STEP, back.shown | 0)
  setPractice()
  render({ push: false })
  d.documentElement.classList.add('ready')

  const hash = decodeURIComponent(location.hash.slice(1))
  if (back) {
    history.scrollRestoration = 'manual'
    const go = () => scrollTo({ top: back.y, behavior: 'instant' })
    go(); addEventListener('load', go, { once: true })
  } else if (hash && !reveal(hash) && hash === 'platforms') $('#platforms').scrollIntoView({ behavior: 'instant' })
  addEventListener('hashchange', () => reveal(decodeURIComponent(location.hash.slice(1))))
  addEventListener('pagehide', () => session.set('ybp:view', JSON.stringify({ shown: state.shown, y: scrollY, search: location.search })))
  track('directory_view', { results: matching().length, category: state.cat })
})()
