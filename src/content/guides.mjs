// Copy for the six guides. Titles and descriptions are the exact strings from section 4 of the plan.

import { sections } from './sections.mjs'

export const guides = [
  {
    key: 'rummy', name: 'Rummy', path: '/how-to-play/rummy/', h1: 'How to play rummy',
    title: 'How to Play Rummy | Sets & Sequences | Yono Bhai Play',
    description: 'Learn the difference between a set and a sequence. Complete a run of hearts and see how drawing and discarding work in a sample rummy turn.',
    shareAlt: 'The five, six and seven of hearts arranged as a run.',
    goal: 'Sort your whole hand into sets and runs.',
    turn: 'Draw one card, then discard one card.',
    end: 'A player has no unmatched cards left.',
    example: '5, 6 and 7 of hearts is a run. 9, 9 and 9 in three suits is a set.',
    short: 'Collect groups of cards. A run is three or more cards in order in one suit. A set is three or four cards of the same rank. Each turn you draw one card and discard one.',
    cardQuestions: ['Can a club finish a run of hearts?', 'Which card would you throw away first?', 'Is 9, 9, 9 a run or a set?'],
    questionHeading: 'What is a run in rummy?',
    answer: 'A run is a sequence of at least three consecutive cards in one suit. The five, six and seven of hearts form a run. Replacing the seven with a club breaks it.',
    related: 'bingo'
  },
  {
    key: 'slots', name: 'Slots', path: '/how-to-play/slots/', h1: 'How to read a slot game',
    title: 'How to Read Slot Symbols & Paylines | Yono Bhai Play',
    description: 'Compare a payline with a cluster, find the symbol rules in a paytable and check which matches count in a sample grid.',
    shareAlt: 'A sample grid with the centre row highlighted.',
    goal: 'Land matching symbols on a path the game checks.',
    turn: 'Set the cost, then start one spin.',
    end: 'The reels stop and the active paths are checked.',
    example: 'If only the middle row is active, three stars down the left column do not count.',
    short: 'A slot game checks certain paths across a grid of symbols. Those paths are listed in the paytable. Matching symbols outside an active path usually count for nothing.',
    cardQuestions: ['Does a match down one column count?', 'Where would you find the active paths?', 'What does the paytable tell you?'],
    questionHeading: 'Why don’t three matching symbols count?',
    answer: 'Some games check only specified paths. If the only active line is the middle row, three stars down the left column do not meet that rule. Check the game’s paytable.',
    related: 'spin'
  },
  {
    key: 'spin', name: 'Spin', path: '/how-to-play/spin/', h1: 'How spin games work',
    title: 'How Spin Games Work | Wheel Guide | Yono Bhai Play',
    description: 'Find the pointer, read a wheel’s legend and work out a sample score. Learn what to check before starting a turn.',
    shareAlt: 'A fixed pointer above the blue section of a practice wheel.',
    goal: 'See which segment stops at the pointer.',
    turn: 'Check the cost, then start one spin.',
    end: 'The wheel stops and the legend gives the result.',
    example: 'You have 40 points and a free spin. Blue adds 10. The pointer stops on blue, so you have 50.',
    short: 'A wheel turns and a fixed pointer picks one segment. The legend says what each segment does. Read the legend before the spin, since colours mean different things in different games.',
    cardQuestions: ['Which part of the wheel gives the result?', 'What does a blue segment mean here?', 'What does one spin cost?'],
    questionHeading: 'How do I read a spin wheel?',
    answer: 'Find the fixed pointer and read the segment underneath it when the wheel stops. Match the segment to that game’s legend.',
    related: 'slots'
  },
  {
    key: 'arcade', name: 'Arcade', path: '/how-to-play/arcade/', h1: 'How to start an arcade game',
    title: 'How to Play Arcade Games | First Level | Yono Bhai Play',
    description: 'Learn the controls, identify a level’s goal and use a score example to see how many rings you need to reach the target.',
    shareAlt: 'A practice level showing rings and a target score of 200.',
    goal: 'Reach the level’s target.',
    turn: 'Move, jump or aim in real time.',
    end: 'You hit the target, run out of time or lose your lives.',
    example: 'You have 120 of 200 points. Rings are worth 20, so you need four more.',
    short: 'Arcade games run in real time. Find out what the level wants, test one control and keep an eye on the timer and lives as well as your score.',
    cardQuestions: ['What ends the level: score, time or lives?', 'How many rings reach the target?', 'Which control would you test first?'],
    questionHeading: 'How do I know when an arcade level ends?',
    answer: 'Check the stated goal, timer and lives before moving. In a timed level, the round can end before you reach the score target.',
    related: 'mixed'
  },
  {
    key: 'bingo', name: 'Bingo', path: '/how-to-play/bingo/', h1: 'How to play bingo', updated: '2026-12-30',
    title: 'How to Play Bingo | Card, Calls & Patterns | Yono Bhai Play',
    description: 'Learn how a 75-number bingo card works, follow number calls and spot a winning row or full card. Includes a short comparison with 90-number tambola.',
    shareAlt: 'A bingo row with three marked spaces and an unmarked 15.',
    goal: 'Mark every space in the required pattern.',
    turn: 'Listen to the call and mark a match.',
    end: 'Someone completes the pattern and claims it.',
    example: '3, 7 and 12 are marked. The row ends in 15, so it still needs 15.',
    short: 'Numbers are called one at a time. Mark a number if it is on your card. Complete the pattern that round asks for, which could be one row or the whole card.',
    cardQuestions: ['Which number finishes the row?', 'Is one row enough, or the full card?', 'Do you mark numbers yourself?'],
    questionHeading: 'What counts as a complete bingo row?',
    answer: 'Every required space in that row has to be marked. If 3, 7 and 12 are marked in a four-space row ending in 15, the row still needs 15.',
    related: 'rummy'
  },
  {
    key: 'mixed', name: 'Multi-game', path: '/how-to-play/mixed/', h1: 'How to start on a gaming platform',
    title: 'How to Start on a Gaming Platform | Yono Bhai Play',
    description: 'Choose a game type, check what a turn costs and find the rules or free tutorial before starting on a multi-game platform.',
    shareAlt: 'A game menu with Rules and Tutorial highlighted.',
    goal: 'Pick one game and learn what it asks for.',
    turn: 'It depends on the game you pick.',
    end: 'Each game has its own ending. Read it first.',
    example: 'Open Rules, find the cost of a turn, then try a free tutorial if there is one.',
    short: 'Some platforms put many games behind one menu. Pick a single game, open its rules and find out what a turn costs. Use a free tutorial if the platform has one.',
    cardQuestions: ['Which menu item would you open first?', 'What does one turn cost?', 'Is there a free tutorial?'],
    questionHeading: 'How do I start on a platform with many games?',
    answer: 'Pick one game, open its rules and find the cost of a turn before you play. If the platform offers a free tutorial, use it first. Rules in one game do not carry over to the next.',
    related: 'arcade'
  }
]

const wiki = (t, slug) => [`Wikipedia: ${t}`, `https://en.wikipedia.org/wiki/${slug}`]
const google = (t, id) => [`Google Help: ${t}`, `https://support.google.com/${id}`]
const UKGC = ['Gambling Commission (Great Britain): return to player', 'https://www.gamblingcommission.gov.uk/public-and-players/guide/return-to-player-how-much-gaming-machines-payout']
const RTS7 = ['Gambling Commission (Great Britain): rules for random outcomes in online games', 'https://www.gamblingcommission.gov.uk/standards/remote-gambling-and-software-technical-standards/rts-7-generation-of-random-outcomes']

// Every page below was opened and compared with the guide text.
const sources = {
  rummy: [['Pagat: Indian rummy, for sequences, jokers, card values and traditional drop points', 'https://www.pagat.com/rummy/indian.html'], ['Bicycle Cards: basic rummy', 'https://bicyclecards.com/how-to-play/rummy-rum/'], ['Official Game Rules: Indian rummy, for modern penalties and formats', 'https://officialgamerules.org/game-rules/indian-rummy-rules/'], wiki('Indian rummy, for the 80-point limit', 'Indian_rummy')],
  slots: [UKGC, RTS7, wiki('slot machine, for paylines, ways, wilds, scatters and volatility', 'Slot_machine'), wiki('near-miss effect', 'Near-miss_effect')],
  spin: [UKGC, RTS7, ['Albert: probability from the angle of a sector', 'https://www.albert.io/blog/geometric-probability-geometry-review/'], wiki('gambler’s fallacy', 'Gambler%27s_fallacy')],
  arcade: [wiki('arcade game', 'Arcade_game'), wiki('lives in video games', 'Life_(video_games)'), wiki('levels in video games', 'Level_(video_games)'), wiki('combos in video games', 'Combo_(video_games)')],
  bingo: [wiki('bingo card, for the 75-number layout', 'Bingo_card'), wiki('British bingo, for the 90-number ticket and claims', 'Bingo_(British_version)'), ['Crownit: tambola questions, for early five and line claims', 'https://crownit.in/tambola-faqs/']],
  mixed: [google('apps from unknown sources', 'android/answer/9457058?hl=en'), google('Play Protect', 'googleplay/answer/2812853?hl=en'), google('app permissions', 'android/answer/9431959?hl=en'), google('accessibility access', 'android/answer/12623953?hl=en'), ['Press Information Bureau: the 1930 helpline', 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290377']]
}
// What each guide is about, for structured data.
const topics = {
  rummy: { name: 'Rummy', sameAs: 'https://en.wikipedia.org/wiki/Rummy' }, slots: { name: 'Slot machine', sameAs: 'https://en.wikipedia.org/wiki/Slot_machine' }, spin: { name: 'Spin wheel game' },
  arcade: { name: 'Arcade game', sameAs: 'https://en.wikipedia.org/wiki/Arcade_game' }, bingo: { name: 'Bingo', sameAs: 'https://en.wikipedia.org/wiki/Bingo_(British_version)' }, mixed: { name: 'Gaming platforms' }
}
for (const g of guides) Object.assign(g, { topic: topics[g.key], sections: sections[g.key], sources: sources[g.key] })
