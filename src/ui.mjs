// Shared visual pieces. Everything here is plain HTML/SVG with no inline styles, so the strict CSP holds.
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const icon = (id, cls = '') => `<svg class="i ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`

const shapes = {
  heart: 'M12 21C5 15 2 11.5 2 7.8 2 5 4.2 3 6.8 3 9 3 11 4.2 12 6c1-1.8 3-3 5.2-3C19.8 3 22 5 22 7.8 22 11.5 19 15 12 21z',
  spade: 'M12 2C6 8 3 10.5 3 14a4.5 4.5 0 0 0 7.8 3L9.5 22h5l-1.3-5A4.5 4.5 0 0 0 21 14c0-3.5-3-6-9-12z',
  club: 'M12 2a4.6 4.6 0 0 0-3.9 7A4.7 4.7 0 1 0 10.8 16.5L9.5 22h5l-1.3-5.5A4.7 4.7 0 1 0 15.9 9 4.6 4.6 0 0 0 12 2z',
  diamond: 'M12 2l7.5 10L12 22 4.5 12z',
  star: 'M12 2l3 6.6 7.2.8-5.4 4.8 1.5 7.1L12 17.7l-6.3 3.6 1.5-7.1L1.8 9.4 9 8.6z',
  bell: 'M12 2a2 2 0 0 0-2 2.3C7 5.2 5 8 5 11v4l-2 3h18l-2-3v-4c0-3-2-5.8-5-6.7A2 2 0 0 0 12 2zM9.5 19.5a2.5 2.5 0 0 0 5 0z',
  leaf: 'M20 3C10 3 4 8 4 15c0 1.4.3 2.7.7 3.8L3 21l1.5 1 2-2.6C15 21 21 15 20 3zM8 17c1.5-4 4-7 8-9-3 3-5 6-6.5 9.5z'
}
export const sprite = `<svg class="sprite" aria-hidden="true" focusable="false">${Object.entries(shapes).map(([k, d]) => `<symbol id="i-${k}" viewBox="0 0 24 24"><path d="${d}" fill="currentColor"/></symbol>`).join('')}<symbol id="i-save" viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4.5L6 21z" fill="var(--fill,none)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol><symbol id="i-search" viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5L21 21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol><symbol id="i-wheel" viewBox="0 0 24 24"><path d="M12 4.500a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 4.500v17M4.640 8.750l14.720 8.500M19.360 8.750l-14.720 8.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M8.5 0h7L12 6.500z" fill="currentColor"/></symbol><symbol id="i-ring" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="4.5"/></symbol><symbol id="i-ball" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8.2 8.200h2.300V16H8.600v-6H7.400zm4.5 0h4v1.700h-2.300v1.200c1.7-.2 2.9.8 2.9 2.4 0 1.7-1.3 2.7-3 2.7-1 0-1.9-.3-2.5-.9l.9-1.400c.4.4.9.6 1.4.6.7 0 1.2-.4 1.2-1s-.5-1-1.2-1c-.4 0-.7.1-1 .3l-.7-.4z" fill="currentColor" fill-rule="evenodd"/></symbol><symbol id="i-pad" viewBox="0 0 24 24"><path d="M7 6h10c3 0 4.5 3 5 7.5.4 3.3-.6 5-2.3 5-2 0-2.7-3-4.7-3H9c-2 0-2.7 3-4.7 3-1.7 0-2.7-1.7-2.3-5C2.5 9 4 6 7 6zm.2 2.800v1.500H5.700V12h1.500v1.500h1.700V12h1.500v-1.700H8.900V8.800zM16 9a1.2 1.2 0 1 0 0 2.400A1.2 1.2 0 0 0 16 9zm2.2 2.600a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.400z" fill="currentColor" fill-rule="evenodd"/></symbol><symbol id="i-check" viewBox="0 0 24 24"><path d="M4 12.5l5.5 5.5L20 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></symbol></svg>`

export const mark = (cls = '') => `<img class="mark ${cls}" src="/assets/logo.svg" width="44" height="44" alt="">`

// Each game type has one glyph, used on listings, the guide index and the home page.
const glyphs = { rummy: 'heart', slots: 'star', spin: 'wheel', arcade: 'ring', bingo: 'ball', mixed: 'pad', tambola: 'ball' }
export const glyph = key => icon(glyphs[key], `g-${key}`)
export const gameBall = key => `<span class="ball t-${key}" aria-hidden="true"><svg class="seam" viewBox="0 0 72 72"><path d="M14 9c9 16 9 38 0 54M58 9c-9 16-9 38 0 54" stroke-width="1.5"/><path d="M14 9c9 16 9 38 0 54M58 9c-9 16-9 38 0 54" stroke-width="7" stroke-dasharray="1.6 4.2"/></svg>${icon(glyphs[key])}</span>`

export const ballArt = '<circle cx="50" cy="50" r="48" fill="#B3202A"/><path d="M50 98A48 48 0 0 0 98 50c0-9-2.5-17.5-7-25 2 34-20 58-57 66a48 48 0 0 0 16 7z" fill="#86131C"/><path d="M24 24c10-9 22-11 30-9" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round" fill="none"/><g fill="none" stroke="#FBF6E6"><path d="M38 4c14 28 14 64 0 92M56 3c12 28 12 66 0 94" stroke-width="2"/><path d="M38 4c14 28 14 64 0 92" stroke-width="8" stroke-dasharray="2 5"/><path d="M56 3c12 28 12 66 0 94" stroke-width="8" stroke-dasharray="2 5"/></g>'
export const ball = (cls = '') => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${ballArt}</svg>`
export const batArt = `<path d="M37 6a8 8 0 0 1 16 0v112H37z" fill="#1B2B24"/><path d="M37 22h16M37 36h16M37 50h16M37 64h16M37 78h16M37 92h16" stroke="#5F7A6D" stroke-width="3"/><path d="M37 100h16l3 26c10 4 16 10 17 20l3 188c0 14-14 22-31 22s-31-8-31-22l3-188c1-10 7-16 17-20z" fill="#EBCB93"/><path d="M45 122v232" stroke="#C99E5C" stroke-width="3"/><path d="M27 158v170M34 146v196M56 146v196M63 158v170" stroke="#D9B478" stroke-width="1.5"/><path d="M37 100h16l3 26H34z" fill="#D9B478"/><image href="/assets/logo.svg" x="17" y="178" width="56" height="56"/>`
export const bat = () => `<svg class="bat" viewBox="0 0 90 358" aria-hidden="true">${batArt}</svg>`
export const stumps = cls => `<svg class="stumps ${cls}" viewBox="0 0 46 58" aria-hidden="true"><path d="M7 8h7v50H7zM19.5 8h7v50h-7zM32 8h7v50h-7z" fill="#F0D7A6"/><path d="M12 8h2v50h-2zM24.5 8h2v50h-2zM37 8h2v50h-2z" fill="#B98F4E"/><path class="bail" d="M8 2.500h14v4H8z" fill="#B3202A"/><path class="bail off" d="M24 2.500h14v4H24z" fill="#B3202A"/></svg>`
export const plates = n => [...String(n)].map(x => `<i>${x}</i>`).join('')

const rankName = { K: 'King', A: 'Ace', Q: 'Queen', J: 'Jack' }
export const cardName = (r, s) => `${rankName[r] || r} of ${s}s`
const redSuit = s => s === 'heart' || s === 'diamond'
export const cardFace = (r, s) => `<span class="rank">${r}</span>${icon(s)}`
export const playCard = (r, s, cls = '') => `<span class="pc ${redSuit(s) ? 'red' : ''} ${cls}" role="img" aria-label="${cardName(r, s)}">${cardFace(r, s)}</span>`
export const hand = (cards, cls = '') => `<div class="hand ${cls}">${cards.map(([r, s]) => playCard(r, s)).join('')}</div>`

export function grid (rows, { line = null, cluster = [], late = [], label }) {
  return `<div class="reels" role="img" aria-label="${esc(label)}">${rows.map((r, y) => r.map((s, x) => `<span class="cell ${s}${line === y ? ' line' : ''}${cluster.includes(`${x}${y}`) ? ' line' : ''}${late.includes(`${x}${y}`) ? ' late' : ''}">${icon(s)}</span>`).join('')).join('')}</div>`
}
export function bingoGrid (rows, marked, label, { big = false, want = null } = {}) {
  return `<div class="bingo b${rows[0].length}${big ? ' one' : ''}" role="img" aria-label="${esc(label)}">${rows.flat().map(n => `<span class="${marked.includes(n) ? 'hit' : n === want ? 'want' : ''}">${n}</span>`).join('')}</div>`
}
const seg = (a, b, r = 92) => { const p = d => { const t = (d - 90) * Math.PI / 180; return `${(100 + r * Math.cos(t)).toFixed(1)} ${(104 + r * Math.sin(t)).toFixed(1)}` }; return `M100 104L${p(a)}A${r} ${r} 0 0 1 ${p(b)}z` }
export const wheelArt = (top = 0) => {
  const base = ['#3B6FE8', '#FFCA36', '#D8433B', '#F5EBD3', '#D8433B', '#FFCA36']
  const cols = base.map((_, i) => base[(i + top) % 6])
  return `<circle cx="100" cy="104" r="97" fill="#F5EBD3"/>${cols.map((c, i) => `<path d="${seg(i * 60 - 30, i * 60 + 30)}" fill="${c}" stroke="#0C0D14" stroke-width="2"/>`).join('')}<circle cx="100" cy="104" r="16" fill="#0C0D14"/><circle cx="100" cy="104" r="6" fill="#FFCA36"/><path d="M87 0h26l-13 28z" fill="#F7F8FF" stroke="#0C0D14" stroke-width="2.5" stroke-linejoin="round"/>`
}
export const wheel = (top = 0) => `<svg class="wheel" viewBox="0 0 200 204" role="img" aria-label="A wheel with six segments. The pointer at the top rests on the ${['blue', 'gold', 'red', 'cream', 'red', 'gold'][top]} segment.">${wheelArt(top)}</svg>`

const S = 'star'; const B = 'bell'; const L = 'leaf'
const legend = '<ul class="legend"><li class="blue">Blue adds 10</li><li class="gold">Gold adds 20</li><li class="red">Red takes 10</li><li class="cream">Cream is blank</li></ul>'
const gap = '<span class="pc gap"><span class="vh">Empty space</span></span>'
const level = ({ score, clock = '', lives = 0 }) => `<div class="level"><dl><div><dt>Score</dt><dd>${score}</dd></div>${clock ? `<div><dt>Clock</dt><dd>${clock}</dd></div>` : ''}<div><dt>Target</dt><dd>200</dd></div></dl><progress max="200" value="${score}" aria-label="${score} of 200 points"></progress>${lives ? `<p class="lives" role="img" aria-label="${lives} lives left">${icon('heart').repeat(lives)}<span>${lives} lives left</span></p>` : `<p class="rings" aria-hidden="true">${Array.from({ length: 10 }, (_, n) => `<span${n < score / 20 ? ' class="got"' : ''}></span>`).join('')}</p>`}</div>`
const sheet = (title, lines) => `<div class="rule-sheet"><strong>${title}</strong>${lines.map(l => `<span>${l}</span>`).join('')}</div>`

// A tambola ticket: three rows of nine, 0 for a blank.
export const sampleRows = [[6, 0, 21, 0, 43, 0, 64, 0, 82], [0, 12, 0, 35, 0, 51, 67, 74, 0], [8, 19, 0, 39, 0, 56, 0, 0, 90]]
export const ticketArt = (rows, marked = [], cls = '') => {
  const line = r => r.filter(Boolean).join(', ')
  return `<div class="ticket ${cls}" role="img" aria-label="A tambola ticket. Top row: ${line(rows[0])}. Middle row: ${line(rows[1])}. Bottom row: ${line(rows[2])}.${marked.length ? ` Marked: ${marked.join(', ')}.` : ''}">${rows.flat().map(n => n ? `<span${marked.includes(n) ? ' class="hit"' : ''}>${n}</span>` : '<i></i>').join('')}</div>`
}

// Rounds of three moves. Later moves carry on from earlier ones. Answers are fixed; nothing is random or paid.
export const rounds = {
  rummy: { cta: 'Read the rummy guide', moves: [
    { q: 'Which card finishes this run?',
      board: `<div class="hand">${playCard('5', 'heart')}${playCard('6', 'heart')}${gap}<span class="fill">${playCard('7', 'heart')}</span></div>`,
      options: [
        { card: ['7', 'club'], say: 'Right number, different suit. Look for a heart.' },
        { card: ['7', 'heart'], ok: true, say: 'That’s a run. All three hearts are in order.' },
        { card: ['6', 'spade'], say: 'That repeats the six. Look for the next heart.' }] },
    { q: 'Your run is safe. Which card would turn the nines into a set?',
      board: `<div class="hand small dealt">${[['5', 'heart'], ['6', 'heart'], ['7', 'heart'], ['K', 'spade'], ['9', 'club'], ['9', 'diamond']].map(c => playCard(...c)).join('')}${gap}<span class="fill">${playCard('9', 'spade')}</span></div>`,
      options: [
        { card: ['10', 'diamond'], say: 'Nine and ten of diamonds are only two cards. A set needs a third nine.' },
        { card: ['4', 'club'], say: 'The four matches neither the nines nor your hearts. Look for the same rank.' },
        { card: ['9', 'spade'], ok: true, say: 'That’s a set. Three nines, three different suits.' }] },
    { q: 'You drew a card, so one must go. Which do you discard?',
      board: `<div class="hand small dealt">${[['5', 'heart'], ['6', 'heart'], ['7', 'heart'], ['K', 'spade'], ['9', 'club'], ['9', 'diamond'], ['9', 'spade']].map(c => playCard(...c)).join('')}</div>`,
      options: [
        { card: ['9', 'spade'], say: 'That nine has just completed your set. Keep it.' },
        { card: ['K', 'spade'], ok: true, say: 'Yes. The king fits neither group. You are left with one run and one set.' },
        { card: ['5', 'heart'], say: 'The five holds your run together. Six and seven alone are too short.' }] }] },
  slots: { cta: 'Read the slots guide', moves: [
    { q: 'Only the middle row is checked. Do the three stars on the left count?',
      board: grid([[S, B, L], [S, L, B], [S, B, B]], { line: 1, label: 'A three by three grid. Left column: star, star, star. Middle row, which is the active line: star, leaf, bell.' }),
      options: [
        { t: 'Yes, three match', say: 'They match, but they run down a column. This game checks across the middle row.' },
        { t: 'No, wrong path', ok: true, say: 'Correct. The middle row reads star, leaf, bell, so nothing on the active line matches.' },
        { t: 'Only the top star', say: 'The top row is not checked at all. Look at the marked row.' }] },
    { q: 'You have 90 practice points. A spin costs 10 and this line pays 30. What is your new total?',
      board: grid([[B, L, B], [S, S, S], [L, B, L]], { line: 1, label: 'A three by three grid with three stars across the active middle row.' }),
      options: [
        { t: '120', say: 'You added the 30 but left out the cost of the spin.' },
        { t: '80', say: 'You took off the cost. Now add the 30 for three stars.' },
        { t: '110', ok: true, say: 'Yes. 90 minus 10 is 80, and 80 plus 30 is 110.' }] },
    { q: 'New game: stars count if they touch side to side or up and down. How big is the group?',
      board: grid([[S, S, L], [B, S, S], [S, B, L]], { late: ['00', '10', '11', '21'], label: 'A three by three grid. Top row: star, star, leaf. Middle row: bell, star, star. Bottom row: star, bell, leaf.' }),
      options: [
        { t: '3 stars', say: 'Follow the group again. It steps down from the top row and then goes right.' },
        { t: '4 stars', ok: true, say: 'Right. The star at the bottom left touches no other star, so it is left out.' },
        { t: '5 stars', say: 'There are five on the grid, but the one at the bottom left touches no other star.' }] }] },
  spin: { cta: 'Read the spin guide', moves: [
    { q: 'You have 40 points and a free spin. What is your new total?',
      board: `<div class="wheel-set">${wheel(0)}${legend}</div>`,
      options: [
        { t: '30', say: 'That is the red result. Check which colour sits under the pointer.' },
        { t: '50', ok: true, say: 'Yes. The pointer is on blue, and 40 plus 10 is 50.' },
        { t: '60', say: 'That is the gold result. The pointer is on the segment at the very top.' }] },
    { q: 'You have 50 points and this spin costs 5. What is your new total?',
      board: `<div class="wheel-set">${wheel(1)}${legend}</div>`,
      options: [
        { t: '65', ok: true, say: 'Yes. 50 minus 5 is 45, and gold adds 20 to make 65.' },
        { t: '70', say: 'Gold does add 20, but the spin was not free this time.' },
        { t: '45', say: 'That is after paying for the spin. Now add the result.' }] },
    { q: 'Three reds in a row, and every spin is random. What comes next?',
      board: '<div class="history" role="img" aria-label="Last three results: red, red, red. Next result: unknown."><span></span><span></span><span></span><b>?</b></div>',
      options: [
        { t: 'Red again', say: 'It could be red, but the last three spins do not make it more likely.' },
        { t: 'Gold is due', say: 'Nothing is ever due. A random wheel does not remember its last result.' },
        { t: 'No way to tell', ok: true, say: 'Exactly. Each random spin is separate, whatever came before it.' }] }] },
  arcade: { cta: 'Read the arcade guide', moves: [
    { q: 'Each ring is worth 20 points. How many more do you need?',
      board: level({ score: 120 }),
      options: [
        { t: '3 rings', say: 'Three rings add 60, which takes you to 180. You are still 20 short.' },
        { t: '4 rings', ok: true, say: 'Right. You are 80 points short, and four rings add 80.' },
        { t: '10 rings', say: 'Ten rings would be the total from zero. You already have 120 points.' }] },
    { q: 'You need four rings and take one every 2 seconds. Do you make it?',
      board: level({ score: 120, clock: '0:10' }),
      options: [
        { t: 'Yes, with time left', ok: true, say: 'Yes. Four rings take 8 seconds, which leaves 2 on the clock.' },
        { t: 'No, too slow', say: 'Multiply it out. Four rings at 2 seconds each is less than 10.' },
        { t: 'Only just, at 0:00', say: 'That would be five rings. You need four.' }] },
    { q: 'On another try the clock runs out here. What happens?',
      board: level({ score: 180, clock: '0:00', lives: 2 }),
      options: [
        { t: 'Use a life, play on', say: 'Lives cover mistakes. In this level the clock ends the round.' },
        { t: 'You pass, it’s close', say: 'Close does not count. The target is 200 and you have 180.' },
        { t: 'The level fails', ok: true, say: 'Right. Time ran out 20 points short, so the spare lives do not help.' }] }] },
  bingo: { cta: 'Read the bingo guide', moves: [
    { q: 'You need the whole row. Which call completes it?',
      board: bingoGrid([[3, 7, 12, 15]], [3, 7, 12], 'A bingo row: 3 marked, 7 marked, 12 marked, 15 not marked.', { big: true, want: 15 }),
      options: [
        { t: '5', say: 'Close to 15 in sound, but 5 is not on this row. You need the exact number.' },
        { t: '12', say: 'You have already marked 12. Look for the space with no mark.' },
        { t: '15', ok: true, say: 'That’s the row. All four spaces are marked.' }] },
    { q: 'The next round needs the full card. How many spaces are left?',
      board: bingoGrid([[3, 7, 12, 15], [18, 21, 26, 29]], [3, 7, 12, 15, 26], 'A card with two rows. Top row all marked. Bottom row: 18 not marked, 21 not marked, 26 marked, 29 not marked.'),
      options: [
        { t: 'None', say: 'The top row is done, but this round needs every space on the card.' },
        { t: '3 spaces', ok: true, say: 'Yes. 18, 21 and 29 are still open.' },
        { t: '4 spaces', say: 'Check the bottom row again. 26 is already marked.' }] },
    { q: 'Now the pattern is four corners. Which number do you need?',
      board: bingoGrid([[3, 7, 12, 15], [18, 21, 26, 29], [33, 38, 41, 44]], [3, 15, 21, 38, 44], 'A card with three rows. Marked: 3, 15, 21, 38 and 44. The corners are 3, 15, 33 and 44.', { want: 33 }),
      options: [
        { t: '33', ok: true, say: 'That’s it. 3, 15, 44 and now 33 fill the four corners.' },
        { t: '18', say: '18 is on the edge of the card, but it is not a corner.' },
        { t: '7', say: 'That would help a row. This round only counts the corners.' }] }] },
  tambola: { cta: 'Read the tambola guide', moves: [
    { q: 'The caller says 64. Which row do you mark?',
      board: ticketArt(sampleRows),
      options: [
        { t: 'Top', ok: true, say: 'Yes. 64 is in the seventh column, which holds the sixties, on the top row.' },
        { t: 'Middle', say: 'The middle row has 67 in that column. Look one row up.' },
        { t: 'Bottom', say: 'The bottom row is blank in the sixties column.' }] },
    { q: 'You need four corners. Which number is missing?',
      board: ticketArt(sampleRows, [6, 82, 90]),
      options: [
        { t: '21', say: '21 is inside the top row. It would help a line, but it is not a corner.' },
        { t: '8', ok: true, say: 'That’s it. 6, 82, 8 and 90 are the four corners.' },
        { t: '19', say: 'Close. 19 is next to the corner. The first number in the bottom row is 8.' }] },
    { q: '21 finished your top line, but 8 has already been called. Is your claim in time?',
      board: ticketArt(sampleRows, [6, 21, 43, 64, 82, 8]),
      options: [
        { t: 'Yes, always', say: 'Not always. Most hosts want the claim before the next number.' },
        { t: 'Usually not', ok: true, say: 'Right. The line was won on 21, so the claim had to come before 8. Your host may be kinder.' }] }] },
  mixed: { cta: 'Read the platform guide', moves: [
    { q: 'This platform is new to you. What do you open first?',
      board: '<ul class="menu-demo" aria-label="Sample game menu"><li>Play now</li><li>Add money</li><li class="good">Rules</li><li class="good">Tutorial</li></ul>',
      options: [
        { t: 'Add money', say: 'Wait until you know what a turn costs and how a round ends.' },
        { t: 'Rules', ok: true, say: 'Good first step. Find what a turn costs, then try the tutorial if it is free.' },
        { t: 'Play now', say: 'A round could start before you know its cost. Look for the menu item that explains it.' }] },
    { q: 'You read the rules. What does a full round cost?',
      board: sheet('Rules', ['One turn costs 10 points.', 'A round has five turns.', 'You cannot leave early.']),
      options: [
        { t: '10 points', say: 'That is one turn. You cannot leave early, so count all five.' },
        { t: '15 points', say: 'Multiply the cost by the number of turns. Do not add them.' },
        { t: '50 points', ok: true, say: 'Yes. Five turns at 10 points each, and you are committed to all of them.' }] },
    { q: 'A card game asks for this before you can play. What do you do?',
      board: sheet('Permission request', ['Allow this app to read your text messages?']),
      options: [
        { t: 'Allow it', say: 'Text messages can hold bank codes. A card game does not need them.' },
        { t: 'Stop and find out why', ok: true, say: 'Good call. If there is no clear reason, do not install or use the app.' },
        { t: 'Allow, remove later', say: 'The app could read your messages before you change it back.' }] }] }
}

export function practice (id, { heading, level: h = 2, skip = false, href = null, cta = null, hidden = false } = {}) {
  const { moves, cta: ownCta } = rounds[id]
  const total = moves.length
  return `<section class="felt" data-practice="${id}" aria-labelledby="px-${id}"${hidden ? ' hidden' : ''}>
<div class="felt-head"><div><h${h} id="px-${id}">${heading}</h${h}><p class="prog" aria-hidden="true"><span data-now>Ball 1 of ${total}</span>${moves.map(() => '<i></i>').join('')}</p></div>${skip ? '<button class="skip" type="button" data-skip>Skip</button>' : ''}</div>
<div class="steps">${moves.map((x, n) => {
    const right = x.options.find(o => o.ok)
    const last = n === total - 1
    return `<div class="step${n ? '' : ' on'}">
<div class="board">${x.board}</div>
<p class="ask" id="ask-${id}-${n + 1}" tabindex="-1"><span class="vh">Ball ${n + 1} of ${total}. </span>${x.q}</p>
<div class="options ${right.card ? 'cards' : 'text'}" role="group" aria-labelledby="ask-${id}-${n + 1}">${x.options.map(o => `<button type="button" class="opt${o.card ? ` pc ${redSuit(o.card[1]) ? 'red' : ''}` : ''}" data-say="${esc(o.say)}"${o.ok ? ' data-ok' : ''}${o.card ? ` aria-label="${cardName(...o.card)}"` : ''}>${o.card ? cardFace(...o.card) : esc(o.t)}</button>`).join('')}</div>
<p class="say" role="status"></p>
<noscript><p class="say">Answer: ${esc(right.card ? cardName(...right.card) : right.t)}. ${esc(right.say)}</p></noscript>
<div class="after">${last ? `<button type="button" class="again" data-again>Play again</button>${href ? `<a class="next" href="${href}">${cta || ownCta}</a>` : ''}` : '<button type="button" class="next" data-next>Next ball</button>'}</div>
</div>`
  }).join('\n')}</div>
</section>`
}

const ticketRows = [[4, 0, 23, 0, 41, 0, 62, 0, 85], [0, 17, 0, 36, 48, 0, 0, 73, 88], [9, 0, 27, 0, 0, 55, 0, 78, 90]]
const ticket = `<div class="ticket" role="img" aria-label="A tambola ticket. Top row: 4, 23, 41, 62, 85. Middle row: 17, 36, 48, 73, 88. Bottom row: 9, 27, 55, 78, 90.">${ticketRows.flat().map(n => n ? `<span>${n}</span>` : '<i></i>').join('')}</div>`

export const figures = {
  '%SAMPLE%': ticketArt(sampleRows),
  '%TICKET%': ticket,
  '%TURN%': `<div class="hand small dealt lead">${[['5', 'heart'], ['6', 'heart'], ['7', 'heart'], ['9', 'club'], ['9', 'diamond'], ['9', 'spade'], ['K', 'spade']].map(c => playCard(...c)).join('')}</div>`,
  '%RUN%': hand([['5', 'heart'], ['6', 'heart'], ['7', 'heart']], 'small'),
  '%SET%': hand([['9', 'club'], ['9', 'diamond'], ['9', 'spade']], 'small'),
  '%LINE%': grid([[B, L, B], [S, S, S], [L, B, L]], { line: 1, label: 'A grid with three stars across the highlighted centre row.' }),
  '%CLUSTER%': grid([[S, S, L], [B, S, S], [L, B, B]], { cluster: ['00', '10', '11', '21'], label: 'A grid with four stars that touch each other across the top two rows.' }),
  '%ROW%': bingoGrid([[3, 7, 12, 15], [18, 21, 26, 29], [33, 38, 41, 44]], [3, 7, 12, 15], 'A twelve-space card with the whole top row marked.'),
  '%FULL%': bingoGrid([[3, 7, 12, 15], [18, 21, 26, 29], [33, 38, 41, 44]], [3, 7, 12, 15], 'The same card. Only four of its twelve spaces are marked.')
}

// The tambola number caller. The board is plain HTML; main.js draws the numbers.
export const caller = names => `<section class="felt caller" data-caller aria-labelledby="caller-h">
<div class="felt-head"><h2 id="caller-h">Number caller</h2><p class="left" data-left>90 numbers left</p></div>
<div class="call" role="status" aria-live="polite"><p class="big" data-big>Ready</p><p class="nick" data-nick>Press Next number to start</p></div>
<div class="call-btns"><button type="button" class="next" data-draw>Next number</button><button type="button" class="again" data-clear>Start again</button></div>
<noscript><p>The number caller needs JavaScript. You can still print the number slips and draw them from a bag.</p></noscript>
<p class="last" data-last hidden></p>
<ol class="board90" aria-label="Numbers called">${names.map((t, i) => `<li data-say="${esc(t)}">${i + 1}</li>`).join('')}</ol>
</section>`
