// Five guides for tambola at home. They are not tied to any listed platform and carry no download links.
// Timings come from a simulation with valid tickets; they are the middle result of each set of rounds.
import { table, steps } from './sections.mjs'

export const published = '2026-12-30'

const NZ = ['New Zealand Department of Internal Affairs: housie game rules, for wrong, late and shared claims', 'https://www.dia.govt.nz/diawebsite.nsf/wpg_URL/Services-Casino-and-Non-Casino-Gaming-Housie-Game-Rules']
const nz = why => [`New Zealand Department of Internal Affairs: housie game rules, ${why}`, NZ[1]]
const british = why => [`Wikipedia: British bingo, ${why}`, 'https://en.wikipedia.org/wiki/Bingo_(British_version)']
const wiki = (t, slug) => [`Wikipedia: ${t}`, `https://en.wikipedia.org/wiki/${slug}`]
const crownit = why => [`Crownit: tambola questions, ${why}`, 'https://crownit.in/tambola-faqs/']
const faq = list => list.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('\n')
const PDF = '/assets/downloads/printable-tambola-tickets.pdf'

// Calling names, 1 to 90. Written for this site.
export const calls = ['One sun in the sky', 'Two wheels on a cycle', 'Colours on a traffic light', 'Four wheels on a car', 'High five', 'Balls in an over', 'Days in a week', 'Legs on a spider', 'Nights of Navratri', 'Full marks',
  'A cricket team', 'Months in a year', 'Cards in a suit', 'Valentine’s Day', 'Independence Day', 'Solah shringar', 'One short of a vote', 'Chapters of the Gita', 'Last of the teens', 'Overs in a T20 innings',
  'Gun salute', 'Yards on a cricket pitch', 'Two, three, next door', 'Hours in a day', 'Christmas Day', 'Republic Day', 'Three times nine', 'Days in February', 'A leap year February', 'Days in June',
  'New Year’s Eve', 'A full set of teeth', 'Double three', 'Three, four, next door', 'Five weeks of days', 'Inches in a yard', 'Normal body temperature', 'Two short of forty', 'One short of forty', 'Ali Baba’s thieves',
  'Just past forty', 'Kilometres in a marathon', 'Four, three, counting down', 'Double four', 'Halfway to ninety', 'Four and six make ten', 'The year of freedom', 'Hours in two days', 'Seven sevens', 'Half century',
  'A shagun number', 'A pack of cards', 'One more than the pack', 'The pack with two jokers', 'Double five', 'Chhappan bhog', 'Three short of sixty', 'Two short of sixty', 'One second to go', 'Seconds in a minute',
  'One past the minute', 'Six and two make eight', 'Nine sevens', 'Squares on a chessboard', 'Thirteen fives', 'Double six', 'Six, seven, next door', 'Two short of seventy', 'One short of seventy', 'Ten weeks of days',
  'Just past seventy', 'Hours in three days', 'Seven and three make ten', 'One short of seventy-five', 'Three quarters of a hundred', 'Seven, six, counting down', 'Double seven', 'Seven, eight, next door', 'One short of eighty', 'Around the world in days',
  'Nine nines', 'Eight and two make ten', 'Kapil’s World Cup', 'Twelve weeks of days', 'Seventeen fives', 'Eight, six, skip one', 'Three short of ninety', 'Keys on a piano', 'One before the top', 'Top of the house']
if (calls.length !== 90) throw new Error(`Expected 90 calling names, found ${calls.length}`)
const callList = (a, b) => `<h3>${a} to ${b}</h3><dl class="calls">${calls.slice(a - 1, b).map((t, i) => `<div><dt>${a + i}</dt><dd>${t}</dd></div>`).join('')}</dl>`

const kitty = [
  ['lucky-sleeper', 'Lucky sleeper', 'Be the last to mark your first number', 'Call 15', 'Unlucky players win this one. As soon as you mark your first number, you are out. The last person with a clean ticket wins.'],
  ['early-seven', 'Early seven', 'Mark any seven numbers', 'Call 24', 'This is early five with two more numbers, so it builds a little more suspense.'],
  ['partner-housie', 'Partner housie', 'Both partners mark five', 'Call 24', 'Pair up with the person next to you, with one ticket each. You win when both of you have marked five. It works well as a couples’ game.'],
  ['last-one-standing', 'Last one standing', 'Be the last with nothing marked in your top row', 'Call 39', 'Everyone stands up. When a number in your top row is called, sit down. The last person standing wins.'],
  ['speed-round', 'Speed round', 'Finish any one line', 'Call 42', 'Call a number every five seconds. The first finished line wins and the round ends, usually in under four minutes.'],
  ['the-cross', 'The cross', 'Four corners and the middle number', 'Call 52', 'Mark the four corners and the third number in the middle row.'],
  ['three-meals', 'Breakfast, lunch and dinner', 'Finish one group of numbers', 'Call 52', 'Breakfast is every number on your ticket from 1 to 29. Lunch is 30 to 59 and dinner is 60 to 90. Give a small prize for each.'],
  ['odd-or-even', 'Odd or even', 'Mark all your odd, or all your even, numbers', 'Call 61', 'Before the first call, announce whether odd or even numbers count. Some tickets have fewer to find, and that is part of the luck.'],
  ['table-teams', 'Table teams', 'Three finished lines in a team of three', 'Call 63', 'Sit in threes with one ticket each. The first team to finish any three lines between them wins.'],
  ['hum-the-clue', 'Hum the clue', 'Normal prizes, funnier calls', 'As normal', 'The caller hums a song or acts out a clue before saying the number. Always say the number too, so nobody is left out.']
]
const themes = [
  ['bollywood', 'Bollywood', 'Give a film clue before each number', 'Interval: any seven numbers', 'Mixed ages'],
  ['holi', 'Holi', 'Players mark with different colours', 'Rang barse: one number in every column', 'Outdoor parties'],
  ['monsoon-chai', 'Monsoon chai', 'Serve snacks after each prize', 'Cutting chai: first and last of the top row', 'Small groups'],
]

export const tambola = [
  {
    key: 'tambola', updated: '2026-12-31', name: 'Tambola', path: '/how-to-play/tambola/', h1: 'How to play tambola (housie): rules, ticket and claims',
    title: 'Tambola Rules: How to Play Housie at Home | Yono Bhai Play',
    description: 'Tambola rules in plain words: read the ticket, mark numbers from 1 to 90, claim early five, lines, corners or full house, and settle wrong or late claims.',
    shareAlt: 'A tambola ticket with the top row 6, 21, 43, 64 and 82 marked.',
    blurb: 'Rules, the ticket, claims and a worked example.',
    questionHeading: 'How do you play tambola?',
    answer: 'To play tambola, give each player a ticket with 15 numbers. A caller draws numbers from 1 to 90, one at a time, and players mark the ones they have. The first to finish an agreed pattern, such as early five, a line or a full house, claims it before the next call.',
    practice: true,
    facts: [['Goal', 'Complete a winning pattern first.'], ['One turn', 'Listen to the number and mark it if you have it.'], ['It ends when', 'The last full house prize is won.']],
    sections: [
      { id: 'what-is-tambola', h: 'What is tambola?', html: `
<p>Tambola is the Indian name for 90-number bingo. Many people also call it housie, and the two words mean the same game. There is nothing to work out and no card to play. You listen, mark and speak up in time.</p>
<p>If your card is a square with the letters B-I-N-G-O, you are playing the 75-number version. Our <a href="/how-to-play/bingo/">bingo guide</a> covers that one.</p>` },
      { id: 'housie', h: 'How do you play housie?', html: `
<p>Housie and tambola are the same game, so the rules on this page work for both. If you’re hosting, read this out before the first number:</p>
<ol><li>“Your housie ticket has 15 numbers. I’ll call numbers from 1 to 90, and each one comes up only once.”</li><li>“If a number is on your ticket, cross it out.”</li><li>“There are three prizes: early five, any line and full house. Full house means all 15 numbers.”</li><li>“Call out as soon as you finish one, before I read the next number.”</li><li>“I’ll check your ticket. If you’re wrong, you get one warning.”</li></ol>` },
      { id: 'what-you-need', h: 'What do you need?', html: `
<ul><li>One ticket for each player. You can <a href="/how-to-play/tambola-tickets/">print free tickets</a>.</li><li>Numbers 1 to 90 on slips or coins, in a bag.</li><li>A pencil for each player.</li><li>A sheet with 1 to 90 on it, so the caller can cross off each number.</li><li>A few small prizes.</li><li>One person to call, who does not play that round.</li></ul>` },
      { id: 'ticket', h: 'How to read a tambola ticket', html: `
%SAMPLE%
<p>A ticket has three rows and nine columns. Each row holds five numbers and four blanks, which makes 15 numbers in all.</p>
<p>The columns help you search. The first holds 1 to 9, the second 10 to 19, the third 20 to 29, and so on. The last holds 80 to 90. When the caller says 56, look only at the sixth column. Some printed tickets put 10 in the first column and shift the others by one.</p>
<p>Tickets are often printed in sheets of six. Together, those six tickets hold every number from 1 to 90.</p>` },
      { id: 'steps', h: 'How to play tambola step by step', html: steps([
        ['Agree the prizes.', 'Say which patterns count and read the list aloud.'], ['Hand out the tickets.', 'Everyone needs one before the first number. Two each is fine if the group is small.'],
        ['Draw a number.', 'Take one from the bag and don’t put it back.'], ['Call it twice.', '“Five and one, fifty-one” is hard to confuse with fifteen.'],
        ['Mark your ticket.', 'Cross the number out if you have it.'], ['Claim straight away.', 'Say the name of the pattern loudly, before the next number.'],
        ['Check the claim.', 'The caller compares the ticket with the crossed-off sheet.'], ['Carry on.', 'Keep calling until the last full house prize is won.']]) + `
<p>Calling for the first time? See the <a href="/how-to-play/tambola-numbers/">calling names and number caller</a>.</p>` },
      { id: 'claims', h: 'Which patterns win in tambola?', html: `<p>These are the usual claims, shown on the ticket above.</p>` + table('Tambola claims', ['Claim', 'What you need', 'On this ticket'], [
        ['Early five (Jaldi 5)', 'Any five numbers', 'The first five you mark'], ['Top line', 'All five in the first row', '6, 21, 43, 64, 82'], ['Middle line', 'All five in the second row', '12, 35, 51, 67, 74'], ['Bottom line', 'All five in the third row', '8, 19, 39, 56, 90'],
        ['Four corners', 'First and last numbers of the top and bottom rows', '6, 82, 8, 90'], ['Full house', 'All 15 numbers', 'Every number'], ['Second full house', 'All 15, after someone else has won the first', 'Every number']]) + `
<p>You don’t need all seven. For a short game, early five, one line and a full house are enough.</p>` },
      { id: 'example', h: 'Example: one ticket, eleven calls', html: `<p>This is a lucky ticket, so that you can see several claims in one short round.</p>` + table('What each call changes', ['Call', 'On the ticket?', 'What happens'], [
        ['43', 'Yes', '1 marked'], ['12', 'Yes', '2 marked'], ['77', 'No', 'Nothing to mark'], ['90', 'Yes', '3 marked, and one corner'], ['6', 'Yes', '4 marked, and a second corner'], ['35', 'Yes', '5 marked. <strong>Claim early five</strong>'],
        ['29', 'No', 'Nothing to mark'], ['64', 'Yes', '6 marked'], ['82', 'Yes', '7 marked. You need 21 for the top line and 8 for the corners'], ['21', 'Yes', '8 marked. <strong>Claim top line</strong>'], ['8', 'Yes', '9 marked. <strong>Claim four corners</strong>']]) + `
<p>Suppose you notice the top line only after 8 is called. Under the usual rule you are too late, because 21 was the number that finished it.</p>` },
      { id: 'house-rules', h: 'Housie game rules to agree before you start', html: `
<p>Most arguments come from three questions. No single rulebook covers every home game in India, so settle these first. New Zealand publishes official housie rules, and they make a sensible starting point.</p>` + table('Three rules to settle first', ['Question', 'What the New Zealand rules say', 'An easier option for a family game'], [
        ['Someone claims by mistake', 'That card is out and the game goes on', 'One warning, then the ticket is out'], ['Someone claims late', 'The pattern must be won on the last number called', 'Allow it until the next number is read out'], ['Two people claim on the same number', 'Check both, then share the prize equally', 'Keep a spare small prize']]) + `
<p>The same rules say the caller cannot play, and that everyone must be able to see the numbers already called.</p>` },
      { id: 'how-long', h: 'How long does a game of tambola take?', html: `
<p>With 20 tickets, someone usually completes a full house by about the 74th number. At one call every ten seconds, that is a little over 12 minutes of calling. Allow about 20 minutes with claim checks and laughter.</p>
<p>We simulated 6,000 rounds for each group size to see when each prize is usually won. These are the middle results.</p>` + table('When each prize is usually won', ['Tickets in play', 'Early five', 'Four corners', 'Top line', 'Full house'], [['10', 'Call 15', 'Call 48', 'Call 54', 'Call 77'], ['20', 'Call 13', 'Call 40', 'Call 47', 'Call 74'], ['30', 'Call 12', 'Call 37', 'Call 44', 'Call 72']]) + `
<p>Two things help a host here. Early five goes quickly, so make sure latecomers have their tickets first. There is also a quiet stretch between early five and the corners, so add an extra prize there if your guests are children.</p>
<p>Shared wins are common too. In a separate run of 5,000 rounds with 20 tickets, two or more tickets finished the full house on the same call about once in every 10 games.</p>` },
      { id: 'mistakes', h: 'Common mistakes', html: `
<ul><li><strong>Waiting to be sure.</strong> Claim first, then check. A late claim may not count.</li><li><strong>Marking a number you misheard.</strong> Ask the caller to repeat it.</li><li><strong>Mixing up rows.</strong> A line runs across the ticket, never down a column.</li><li><strong>Taking too many tickets.</strong> More tickets give you more chances, but you are also more likely to miss a number.</li><li><strong>Losing the called numbers.</strong> Without that list, nobody can check a claim.</li></ul>` },
      { id: 'prizes', h: 'What prizes work at home?', html: `
<p>Tambola is just as much fun without money. Try chocolates, a small plant, first choice of dessert or the right to pick the next song. Give the full house the best prize, because it takes the longest to win.</p>
<p>This guide covers free games at home. It does not cover games with an entry fee or cash prizes.</p>` },
      { id: 'questions', h: 'Questions people ask', html: faq([
        ['Is tambola the same as housie?', 'Yes. Both names are used for the 90-number game played with a ticket of three rows and nine columns.'],
        ['How many numbers are on a tambola ticket?', 'Fifteen. Each of the three rows has five numbers and four blank spaces.'],
        ['What is early five in tambola?', 'It is the prize for the first player to mark any five numbers on one ticket. They can be in any row.'],
        ['Can the caller also play?', 'It is better if they don’t. The caller checks every claim, and New Zealand’s official rules do not allow it.'],
        ['Is tambola luck or skill?', 'The numbers are luck. Paying attention matters because a missed or late claim can cost you a prize.'],
        ['How many people can play?', 'You need a caller and at least two players. The limit is really how many people can hear the caller.']]) }
    ],
    scope: 'This page explains general rules for home games. House rules differ, so the host has the final word. The ticket, the example and the simulation are our own.',
    sources: [NZ, british('for the ticket, sheets of six, lines and corners'), crownit('for early five and line claims'), ['Tambola / Indian Housie rules, for the second full house', 'https://mandeepkoursardarni.github.io/Tambola']]
  },
  {
    key: 'tambola-tickets', name: 'Tambola tickets', path: '/how-to-play/tambola-tickets/', h1: 'Tambola tickets: free printable sheets and how to make your own',
    title: 'Printable Tambola Tickets: Free Housie PDF | Yono Bhai Play',
    description: 'Print 24 free tambola tickets with number slips and a caller’s sheet. See how a housie ticket is built, then make your own at home with pen and paper.',
    shareAlt: 'A tambola ticket with 15 numbers in three rows.',
    blurb: 'A free PDF with 24 tickets, and how to make your own.',
    questionHeading: 'Where can I get printable tambola tickets?',
    answer: 'You can download 24 free tambola tickets here as a PDF. It has four A4 sheets of six tickets, a page of number slips from 1 to 90 and a caller’s sheet. Every ticket is different, and each sheet of six uses every number from 1 to 90 once.',
    lead: `<p class="row"><a class="btn gold" href="${PDF}">Download the tambola tickets (PDF, 6 pages)</a></p>
<p>Print at actual size on plain A4 paper, then cut along the dotted lines. The tickets still work in black and white.</p>`,
    sections: [
      { id: 'how-a-ticket-works', h: 'How does a tambola ticket work?', html: `
%SAMPLE%
<p>A tambola ticket, also called a housie ticket, has three rows and nine columns. That makes 27 boxes: 15 with numbers and 12 blank. Every row has exactly five numbers.</p>` + table('Numbers in each column', ['Column', 'Numbers it can hold'], [['1', '1 to 9'], ['2', '10 to 19'], ['3', '20 to 29'], ['4', '30 to 39'], ['5', '40 to 49'], ['6', '50 to 59'], ['7', '60 to 69'], ['8', '70 to 79'], ['9', '80 to 90']]) + `
<p>In our tickets, every column has at least one number, and the numbers get bigger as you go down. Some printed books shift the columns by one, so the first holds 1 to 10 and the last 81 to 90.</p>` },
      { id: 'how-many', h: 'How many tickets do you need?', html: table('Sheets of six tickets to print', ['Players', 'One ticket each', 'Two tickets each'], [['6', '1 sheet', '2 sheets'], ['12', '2 sheets', '4 sheets'], ['24', '4 sheets', '8 sheets']]) + `
<p>The PDF has 24 different tickets. If you print it twice, two people could hold the same ticket and finish together. For a bigger group, make extra tickets by hand or agree to share the prize.</p>` },
      { id: 'make-your-own', h: 'How to make a tambola game at home', html: `<p>You need paper, a ruler, a pen and about five minutes for each ticket.</p>` + steps([
        ['Draw the grid.', 'Make three rows and nine columns.'], ['Choose the number boxes.', 'Mark five boxes in each row. Make sure every column has at least one mark.'], ['Fill the columns.', 'Use the table above. A mark in column 4 needs a number from 30 to 39.'],
        ['Put them in order.', 'In each column, the smaller number goes higher up.'], ['Shade the blanks.', 'It makes the numbers easier to find.'], ['Count.', 'You should have five numbers in each row and 15 in all.'],
        ['Make the slips.', 'Write 1 to 90 on small pieces of paper. Draw a line under each number so that 6 and 9 don’t get mixed up.']]) },
      { id: 'paper-games', h: 'Paper tambola games for a small group', html: `<p>These need no printed tickets.</p>
<h3>Pick five</h3><p>Everyone writes any five numbers from 1 to 30. Call only 1 to 30. The first to cross out all five wins.</p>
<h3>Fill your own</h3><p>Hand out blank grids and let players write their own numbers, following the column table. Check them before you start.</p>
<h3>Last number left</h3><p>Play as normal, but the prize goes to the player with the most numbers still uncrossed when someone gets a full house.</p>` },
      { id: 'questions', h: 'Questions people ask', html: faq([
        ['How many numbers are on a housie ticket?', 'Fifteen numbers and 12 blank boxes, which makes 27.'],
        ['Can two tambola tickets be the same?', 'They shouldn’t be. Our PDF was checked by script, and all 24 tickets are different.'],
        ['Why are there six tickets on a sheet?', 'Six tickets of 15 numbers make 90, so one sheet can hold every number once.']]) }
    ],
    scope: 'The tickets are our own and are free for home use.',
    sources: [british('for the ticket layout and sheets of six')]
  },
  {
    key: 'tambola-numbers', name: 'Tambola numbers', path: '/how-to-play/tambola-numbers/', h1: 'Tambola numbers 1 to 90: calling names and caller’s guide',
    title: 'Tambola Numbers 1 to 90: Calling Names | Yono Bhai Play',
    description: 'A clean, family-friendly call for every tambola number from 1 to 90, plus how to call housie numbers clearly and avoid mix-ups such as 15 and 50.',
    shareAlt: 'Tambola number coins showing 7, 26 and 90.',
    blurb: 'A free number caller and a nickname for every number.',
    questionHeading: 'What are the tambola numbers?',
    answer: 'Tambola uses the numbers 1 to 90. Each is drawn once and never put back. The caller reads the number, often with a short nickname, and players mark it if it is on their ticket. The nickname is just for fun, so always say the number clearly as well.',
    caller: true,
    sections: [
      { id: 'using-the-caller', h: 'How to use the number caller', html: `
<p>Press <strong>Next number</strong> to draw at random from 1 to 90. No number comes up twice in a game. The board shows everything already called, so you can check claims.</p>` },
      { id: 'calling-names', h: 'Tambola calling names from 1 to 90', html: `<p>We wrote these to be clean and easy to follow at a family party. Swap in your own jokes where you like.</p>` + callList(1, 30) + callList(31, 60) + callList(61, 90) },
      { id: 'call-clearly', h: 'How do you call housie numbers clearly?', html: `
<p>Say the number, then its digits, then the number again: “Fifty-six. Five, six. Fifty-six.” It takes three seconds and saves arguments.</p>
<p>These pairs sound alike in a noisy room, so always add the digits:</p>
<ul><li>13 and 30</li><li>14 and 40</li><li>15 and 50</li><li>16 and 60</li><li>17 and 70</li><li>18 and 80</li><li>19 and 90</li></ul>` },
      { id: 'checklist', h: 'A caller’s checklist', html: `<ol class="moves">${['Mix the slips well before you start.', 'Draw one at a time and keep the used slips apart.', 'Cross off each number on a sheet that everyone can see.', 'Wait about ten seconds between calls, or longer with children.', 'Stop as soon as someone claims.', 'Read the claimed numbers aloud and check each one.', 'If you misread a number, correct it straight away. The wrong call does not count.'].map(x => `<li>${x}</li>`).join('')}</ol>` },
      { id: 'questions', h: 'Questions people ask', html: faq([
        ['How does a tambola number generator work?', 'It picks one of the numbers still left, at random, and removes it. That does the same job as drawing slips from a bag.'],
        ['Can the same number be called twice?', 'No. Each number comes up only once in a game.'],
        ['Does the caller have to use nicknames?', 'No. Many callers just read the numbers.']]) }
    ],
    scope: 'The calling names and the number caller are our own.',
    sources: [nz('for random draws, visible numbers and corrected calls'), british('for the 1 to 90 range')]
  },
  {
    key: 'tambola-games-for-kitty', name: 'Tambola games for kitty', path: '/how-to-play/tambola-games-for-kitty/', h1: '10 tambola games for a kitty party, with rules and timing',
    title: 'Tambola Games for Kitty Party: 10 Twists | Yono Bhai Play',
    description: 'Ten tambola games for a kitty party, from early seven to team housie. Each has one clear rule, the group size it suits and when it is usually won.',
    shareAlt: 'A tambola ticket with seven numbers marked.',
    blurb: 'Ten twists with one rule each, and a 45-minute plan.',
    questionHeading: 'What are the best tambola games for a kitty party?',
    answer: 'For a group of about 12, try early seven, partner housie and last one standing. All three are easy to explain and finish well before a full house. Add one longer game, such as table teams, if you have half an hour. Every game here uses normal tambola tickets.',
    list: kitty.map(([id, name]) => ({ id, name })),
    sections: [
      { id: 'at-a-glance', h: 'Ten games at a glance', html: `<p>We simulated 4,000 rounds with 12 tickets. “Usually won by” is the middle result.</p>` + table('Ten tambola games for 12 tickets', ['Game', 'How to win', 'Usually won by'], kitty.map(([id, n, w, c]) => [`<a href="#${id}">${n}</a>`, w, c])) },
      { id: 'how-to-play-each', h: 'How to play each one', html: kitty.map(([id, n, , , t], i) => `<h3 id="${id}">${i + 1}. ${n}</h3><p>${t}</p>`).join('\n') },
      { id: 'twist', h: 'What is tambola with a twist?', html: `
<p>It is normal tambola with one rule changed. Keep it to one change per round. Two or three at once confuses people, and you spend the evening settling claims.</p>` },
      { id: 'schemes', h: 'What are tambola schemes?', html: `
<p>A tambola scheme is the host’s prize plan: which patterns win and what each one gets. Here is an example for a host who buys ₹1,000 of gifts for a free game.</p>` + table('Example prize plan', ['Prize', 'Gift value'], [['Early five', '₹100'], ['Four corners', '₹100'], ['Top line', '₹150'], ['Middle line', '₹150'], ['Bottom line', '₹150'], ['Full house', '₹350']], ['Total', '₹1,000']) + `
<p>The full house gets the most because it takes the longest. This guide covers free games with gifts from the host. It does not cover games with an entry fee or cash prizes.</p>` },
      { id: 'plan', h: 'A 45-minute plan for 12 guests', html: table('Party plan', ['Time', 'What to play'], [['0 to 5 minutes', 'Hand out tickets and explain the first game'], ['5 to 12 minutes', 'Early seven'], ['12 to 22 minutes', 'Last one standing'], ['22 to 27 minutes', 'Speed round'], ['27 to 45 minutes', 'Normal tambola up to full house']]) + `
<p>Use a fresh ticket for each round. The <a href="/how-to-play/tambola-tickets/">printable sheets</a> have 24.</p>` },
      { id: 'questions', h: 'Questions people ask', html: faq([
        ['How many types of tambola games are there?', 'There is no official number. Most are normal tambola with a different winning pattern.'],
        ['Which tambola game is best for a big group?', 'Table teams. People help each other, and fewer claims come at once.'],
        ['What is a funny tambola game for ladies’ kitty parties?', 'Last one standing and hum the clue get people moving and joining in.']]) }
    ],
    scope: 'The timings are from our own simulation. House rules differ, so the host has the final word.',
    sources: [crownit('for number-range claims'), nz('for checking claims')]
  },
  {
    key: 'tambola-themes', name: 'Tambola themes', path: '/how-to-play/tambola-themes/', h1: 'Tambola theme games: Republic Day, weddings and more',
    title: 'Tambola Themes: Republic Day & Wedding | Yono Bhai Play',
    description: 'Host a themed tambola with ready-made claims. Includes a Republic Day round, wedding dividends with fun names, and simple housie ideas for any party.',
    shareAlt: 'A tambola ticket with a saffron, white and green border.',
    blurb: 'Republic Day, weddings and low-cost ideas.',
    questionHeading: 'How do you host a themed tambola?',
    answer: 'Keep the normal tambola rules and change three things: the names of the prizes, the way you call numbers and the look of the tickets. Pick six or seven prizes, write them on a board and explain each before the first call.',
    list: [{ id: 'republic-day', name: 'Republic Day tambola' }, { id: 'wedding', name: 'Wedding tambola' }, ...themes.map(([id, n]) => ({ id, name: `${n} tambola` }))],
    sections: [
      { id: 'republic-day', h: 'Republic Day tambola', html: `
<h3>Open with a quiz</h3><p>The answers to these five questions are your first five numbers. Take those slips out of the bag before you start.</p>` + table('Republic Day quiz', ['Question', 'Answer to mark'], [['On which date in January is Republic Day?', '26'], ['The Constitution came into force in 19-what?', '50'], ['How many spokes are in the Ashoka Chakra on the flag?', '24'], ['On which date in July 1947 was the flag adopted?', '22'], ['About how many seconds does the full national anthem take?', '52']]) + `
<p>It stays fair because nobody knows which tickets hold those numbers.</p>
<h3>Then play for these prizes</h3><p>The timings are for 20 tickets in a normal draw.</p>` + table('Republic Day prizes', ['Prize', 'What you need', 'Usually won by'], [['Tiranga', 'One number in each of the three rows', 'Call 8'], ['Jaldi five', 'Any five numbers', 'Call 13'], ['Parade line', 'The whole top row', 'Call 47'], ['Unity', 'One number in every column', 'Call 51'], ['Republic house', 'All 15 numbers', 'Call 74']]) + `
<h3>Decorate with care</h3><p>Use saffron, white and green borders, but don’t print ticket numbers over the national flag. India’s flag rules do not allow lettering on it. If you hand out paper flags, collect them afterwards so none are left on the ground.</p>` },
      { id: 'wedding', h: 'Wedding tambola dividends', html: `
<p>A dividend is another word for a winning claim. These suit a sangeet or mehndi with about 50 tickets.</p>` + table('Wedding dividends for 50 tickets', ['Dividend', 'What you need', 'Usually won by'], [['Mehndi', 'Any five numbers', 'Call 11'], ['Varmala', 'First and last numbers of the top row', 'Call 13'], ['Saat phere', 'Any seven numbers', 'Call 19'], ['Sangeet', 'Four corners', 'Call 33'], ['Haldi', 'All your numbers from 1 to 29', 'Call 40'], ['Baraat', 'The whole top row', 'Call 40'], ['Ladkewale', 'All your numbers from 46 to 90', 'Call 51'], ['Ladkiwale', 'All your numbers from 1 to 45', 'Call 53'], ['Vidaai', 'First full house', 'Call 70'], ['Reception', 'Second full house', 'Call 74']]) + `
<p>Ten prizes suit a long evening. For a short one, keep Mehndi, Saat phere, Baraat and Vidaai.</p>` },
      { id: 'more-themes', h: 'More tambola themes', html: themes.map(([id, n, call, prize, best]) => `<h3 id="${id}">${n}</h3><dl class="terms"><div><dt>How to call</dt><dd>${call}</dd></div><div><dt>One special prize</dt><dd>${prize}</dd></div><div><dt>Best for</dt><dd>${best}</dd></div></dl>`).join('') },
      { id: 'ideas', h: 'Low-cost housie ideas', html: `
<ul><li>Write each prize name on a folded card and reveal it only when that prize is open.</li><li>Let each winner call the next three numbers.</li><li>Use rajma beans or buttons as markers, so tickets can be used again.</li><li>Ask guests to bring one small wrapped gift each, and use those as prizes.</li><li>Take a photo of each winner with their ticket.</li><li>Play one round in teams of grandparents and grandchildren.</li></ul>` },
      { id: 'questions', h: 'Questions people ask', html: faq([
        ['What are dividends in tambola?', 'They are the winning claims, such as early five, top line and full house.'],
        ['How many dividends should a game have?', 'Five to seven suit most parties. Each one needs explaining and checking.'],
        ['Do themed games need special tickets?', 'No. Normal tickets work, because only the prize names change.']]) }
    ],
    scope: 'The prize names and ideas are for free home games. The timings are from our own simulations of at least 3,000 rounds for 20 tickets and 1,500 for 50.',
    sources: [wiki('Republic Day (India)', 'Republic_Day_(India)'), wiki('Flag of India', 'Flag_of_India'), wiki('Jana Gana Mana, for the length of the anthem', 'Jana_Gana_Mana'), ['Press Information Bureau: Flag Code of India', 'https://pib.gov.in/PressReleasePage.aspx?PRID=1845264']]
  }
]
