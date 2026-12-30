// Long-form sections for the six guides. Each fact is tied to a page listed in the guide's sources.
const row = r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`
export const table = (caption, head, rows, foot) => `<div class="scroll"><table class="data"><caption>${caption}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => row(r)).join('')}</tbody>${foot ? `<tfoot>${row(foot)}</tfoot>` : ''}</table></div>`
const terms = list => `<dl class="terms">${list.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`
export const steps = list => `<ol class="moves">${list.map(([t, d]) => `<li><strong>${t}</strong> ${d}</li>`).join('')}</ol>`

export const sections = {
  rummy: [
    { id: 'run-or-set', h: 'Run or set?', html: `
<p>Every group you build in rummy is one of two shapes. Learn to tell them apart and most of the game follows.</p>
<div class="compare">
  <div><h3>A run</h3>%RUN%<p>Same suit, ranks in order, three cards or more. It is also called a sequence.</p></div>
  <div><h3>A set</h3>%SET%<p>Same rank, different suits. Basic rummy allows three or four cards. Some 13-card rules count only three.</p></div>
</div>
<p>A card can only work in one group at a time. If your seven of hearts is finishing a run, it cannot also be the third seven in a set.</p>
<p>The ace is flexible, up to a point. In the 13-card game it can sit below the two (A, 2, 3) or above the king (Q, K, A). It cannot do both at once, so K, A, 2 is not a run.</p>` },
    { id: 'a-turn', h: 'How a turn works', html: steps([
      ['Draw.', 'Take the top card of the face-down stock, or the top card of the face-up discard pile.'],
      ['Check your hand.', 'See whether the new card starts, extends or finishes a group. In basic rummy you may place a finished group on the table. In the 13-card game you keep everything hidden until you declare.'],
      ['Discard.', 'Put one card face up on the discard pile. In basic rummy and traditional 13-card rules, a card you just took from the discard pile cannot go straight back.']]) + `
<p>Everyone can see what you take from the discard pile. Picking up the six of hearts tells the table that you are probably collecting hearts or sixes.</p>` },
    { id: 'example-turn', h: 'Example: draw and discard', html: `
<p>You hold the five, six and seven of hearts, two nines and the king of spades. You draw a third nine, so you now have seven cards.</p>
%TURN%
<p>The hearts are a run and the nines are a set. The king helps neither. In basic rummy you could lay down both groups, then discard the king to go out.</p>` },
    { id: 'indian-rummy', h: 'How is 13-card Indian rummy different?', html: `
<p>Indian rummy deals 13 cards to each player, normally from two decks shuffled together. You win a deal by arranging all 13 cards into runs and sets, then declaring. At least two of the groups must be runs, and at least one of those runs must be made without a joker.</p>
<h3>Pure and impure sequences</h3>
<p>A pure sequence uses no joker as a substitute. The five, six and seven of hearts is pure. The five of hearts, a joker and the seven of hearts is impure, because the joker stands in for the six.</p>
<h3>Printed and wild jokers</h3>
<p>Printed jokers come with the deck. At the start of a deal one card is also turned up, and every card of that rank becomes a wild joker. If the turned card is an eight, all eights are wild.</p>
<p>A wild card can still be used as itself. With eights wild, the seven, eight and nine of clubs is a pure sequence, since the eight is doing its own job.</p>
<h3>What does “life” mean?</h3>
<p>Players often call the pure sequence the first life and the next run the second life. The rules we checked accept three cards for either one.</p>` },
    { id: 'declare', h: 'Is this hand ready to declare?', html: `
<p>Check four things in this order. If any answer is no, keep playing.</p>` + steps([
      ['Is there a pure sequence?', 'Without one, nothing else in the hand protects you.'],
      ['Is there a second run?', 'This one may use a joker.'],
      ['Does every other card belong to a run or a set?', 'One loose card is enough to make the hand invalid.'],
      ['Does each set use different suits?', 'With two decks you can hold two nines of clubs, but they cannot share a set.']]) + `
<p>You draw a 14th card on your turn. That card, or another one you can spare, goes away as you declare.</p>` },
    { id: 'points', h: 'How are rummy points counted?', html: `
<p>In Indian rummy points count against you. The player who declares correctly scores zero. Everyone else adds up the cards that are not protected, so a low total is good.</p>` +
      table('What each card is worth', ['Card', 'Points'], [['A, K, Q, J, 10', '10 each'], ['2 to 9', 'The number on the card'], ['Jokers', '0']]) + `
<h3>One hand, scored three ways</h3>
<p>Another player declares. You hold a run of hearts (5, 6, 7), a run of spades (9, 10, J), three queens of different suits and four loose cards: the eight and three of clubs, the four of diamonds and the two of spades. None of your cards is a joker. Here is how much changes when one card is different.</p>` +
      table('The same hand with one or two cards changed', ['What you hold', 'What counts', 'Points'], [
        ['Both runs', 'Only the loose cards: 8 + 4 + 3 + 2', '17'],
        ['The jack is a diamond', 'No second run, so the queens are not safe either: 17 + 29 + 30', '76'],
        ['The seven is also a club', 'No pure sequence, so all 13 cards: 76 + 18', '94, or 80 where a cap applies']]) + `
<p>The queens did not change, yet they went from 0 points to 30. That is why experienced players build the pure sequence first and collect sets later.</p>` },
    { id: 'drops', h: 'What do dropping and a wrong declaration cost?', html: `
<p>Dropping means leaving the deal early for a fixed number of points. The figures are set by the table, and sources disagree.</p>` +
      table('Penalty points you may see', ['Event', 'Traditional rules', 'Common in modern versions'], [
        ['Drop before your first turn', '10', '20'], ['Drop later', '40', '40'], ['Wrong declaration', 'Not stated', '80'], ['Highest score for one deal', 'No limit stated', '80']]) + `
<p>Some 201 pool tables use 25 and 50 for the two drops. Look for the numbers on the rules page before the first deal, not after.</p>` },
    { id: 'formats', h: 'Points, pool and deals rummy', html: table('Three ways to run the same game', ['Format', 'How it ends'], [
      ['Points', 'After a single deal.'], ['Pool', 'Scores add up over many deals. A player goes out at the limit, usually 101 or 201. The last one left wins.'], ['Deals', 'After an agreed number of deals. The lowest total wins.']]) + `
<p>The cards and groups are the same in all three. What changes is how much one bad deal matters. In 101 pool, a hand of 76 almost ends your game.</p>` },
    { id: 'mistakes', h: 'Four mistakes beginners make', html: `
<ul>
  <li><strong>Counting order but not suit.</strong> The five of hearts, six of clubs and seven of hearts are in order, but the club breaks the group.</li>
  <li><strong>Spending a joker on the only run.</strong> The run becomes impure and you still need a pure one. Save jokers for the second run or a set.</li>
  <li><strong>Holding face cards too long.</strong> A king, queen and jack of different suits cost 30 points if someone else declares.</li>
  <li><strong>Declaring in a hurry.</strong> Move the cards into groups and read each one before you press the button.</li>
</ul>` },
    { id: 'words', h: 'Rummy words in one line each', html: terms([
      ['Stock', 'The face-down pile you draw from.'], ['Discard pile', 'The face-up pile. Only the top card can be taken.'], ['Meld', 'A finished run or set.'],
      ['Declare or show', 'To claim that all your cards are in valid groups.'], ['Drop or pack', 'To leave the deal and take a fixed penalty.'], ['Deadwood', 'Cards that belong to no group.']]) }
  ],
  slots: [
    { id: 'how-it-works', h: 'What happens in one spin?', html: steps([
      ['You set the cost.', 'Some games charge one price per spin. Others charge for each active line.'],
      ['The game picks the result.', 'In a random game, software chooses where the reels will stop. How long the reels turn does not matter.'],
      ['The paths are checked.', 'The game compares the symbols with the rules in its paytable and adds up any matches.']]) + `
<p>You decide whether to spin and, where the game allows it, what a spin costs. In a random game, nothing you do after that changes the result.</p>` },
    { id: 'payline-ways-cluster', h: 'Payline, ways or cluster?', html: `
<p>Slot games decide what counts as a match in different ways. The same grid can win under one and lose under another.</p>
<div class="compare">
  <div><h3>Payline</h3>%LINE%<p>A payline crosses one symbol on each reel. Here only the centre row is active, and it matches.</p></div>
  <div><h3>Cluster</h3>%CLUSTER%<p>Symbols must touch along their sides. The position on the grid matters less.</p></div>
</div>
<p>A third type is called ways. A symbol counts if it appears anywhere on three or more reels in a row, starting from the left. With five reels showing three symbols each, there are 3 × 3 × 3 × 3 × 3 = 243 ways.</p>
<p>Paylines do not have to be straight. Many games use V shapes and zigzags, which is why the paytable draws each one.</p>` },
    { id: 'paytable', h: 'How to read a paytable', html: `
<p>The paytable is the game’s rule sheet. Look for an “i”, a question mark or a menu icon. This small one is made up for practice.</p>` +
      table('Practice paytable: points for matches on one line, from the left', ['Symbol', '3 in a row', '4 in a row', '5 in a row'], [['Star', '30', '80', '200'], ['Bell', '15', '40', '100'], ['Leaf', '5', '10', '25']]) + `
<p>Say the active line reads star, star, star, bell, star. Start at the left and count until the symbol changes. That is three stars, worth 30. The fifth star is on the line but does not count, because the bell broke the chain.</p>
<h3>Wild and scatter symbols</h3>
<p>A wild stands in for most other symbols. If the bell in that line were a wild, you would have five stars and 200 points. A scatter can count wherever it lands, even off the active lines. The paytable says which symbols a wild cannot replace.</p>` },
    { id: 'example-round', h: 'Example: two spins, step by step', html: `
<p>A practice game costs 10 points a spin and pays 30 points for three stars on the centre row. You begin with 100 points.</p>
<p>On spin one, three stars land down the left column. The centre row reads star, bell, leaf. Nothing on the active path matches, so you have 90 points. On spin two, the centre row reads star, star, star. You pay 10, receive 30 and finish on 110.</p>` },
    { id: 'rtp', h: 'What does RTP mean?', html: `
<p>RTP stands for return to player. It is the share of all stakes that a game pays back on average over a very large number of plays. It does not say what you will get back in one session.</p>
<p>Take a game with an RTP of 85%. Over a huge number of plays, about 85 of every 100 points staked come back as wins and about 15 do not. A single player on a single evening could see far more or nothing at all. The longer you play, the closer your loss tends to get to 15% of everything you have staked, so the amount lost usually grows.</p>` },
    { id: 'volatility', h: 'What does volatility mean?', html: `
<p>Volatility describes how the returns are spread out. Low volatility means smaller wins more often. High volatility means larger wins less often. Two games can have the same average and feel completely different.</p>` +
      table('100 spins at 1 point each in two made-up games', ['Game', 'Wins', 'Total returned'], [['Low volatility', '45 wins of 2 points', '90 points'], ['High volatility', '2 wins of 45 points', '90 points']]) + `
<p>Both return 90%. In the second game, most groups of ten spins would show no win at all.</p>` },
    { id: 'due', h: 'Is a win ever due?', html: `
<p>No, not in a random game. The chance on the next spin is the same as it was on the last one, whatever happened before. Losing spins do not build up credit. The <a href="/how-to-play/spin/#streaks">spin guide</a> shows the same idea with a wheel.</p>
<p>Some British gaming machines are “compensated”, which means earlier results do affect the chance of a prize. British rules do not allow that in online games. Rules elsewhere may differ.</p>
<h3>Why a near miss feels close</h3>
<p>Two stars and a third just above the line look like almost winning. Under the rules it is the same result as three symbols that have nothing in common. Some studies find that these results make people want to continue, though others find no effect. Either way, it helps to name one when you see it.</p>` }
  ],
  spin: [
    { id: 'parts', h: 'The three parts of a wheel', html: terms([
      ['Pointer', 'The marker that stays still. It is usually at the top, but some games put it at the side.'], ['Segments', 'The coloured slices. A wide slice covers more of the wheel than a narrow one.'], ['Legend', 'The list that explains each slice. It may be printed on the wheel or kept on a rules page.']]) },
    { id: 'points', h: 'Work out the change in points', html: `
<p>Write down three numbers: what you had, what the spin cost and what the segment gives. Then add and subtract in that order.</p>
<table class="sum"><caption>A practice spin that costs 5 points</caption><tbody>
<tr><th scope="row">Points before</th><td>40</td></tr><tr><th scope="row">Cost of the spin</th><td>−5</td></tr><tr><th scope="row">Blue segment</th><td>+10</td></tr><tr><th scope="row">Points after</th><td>45</td></tr></tbody></table>
<p>The segment says plus 10, but your total only rose by 5. Leaving out the cost is the usual reason a total looks wrong.</p>` },
    { id: 'probability', h: 'What is the chance of each segment?', html: `
<p>On a fair wheel with equal slices, divide the number of matching slices by the total number of slices. The practice wheel on this page has six equal slices.</p>` +
      table('The practice wheel', ['Colour', 'Slices', 'Chance', 'Points'], [['Gold', '2 of 6', '1 in 3', '+20'], ['Red', '2 of 6', '1 in 3', '−10'], ['Blue', '1 of 6', '1 in 6', '+10'], ['Cream', '1 of 6', '1 in 6', '0']]) + `
<p>If the slices are different sizes, use the angle. A full turn is 360 degrees, so a 72-degree slice has a chance of 72 ÷ 360, which is 1 in 5.</p>
<p>For two results in a row, multiply. Blue twice in a row is 1/6 × 1/6, or 1 in 36.</p>` },
    { id: 'average', h: 'Is a spin worth its cost?', html: `
<p>You can answer this for any wheel that publishes its chances. Add up the points on all six slices of the practice wheel: 20 + 20 − 10 − 10 + 10 + 0 = 30. Divide by six slices and the average spin gives 5 points.</p>
<p>So a free spin gains 5 points on average. A spin that costs 5 points gains nothing on average, and one that costs 10 loses 5. Any single spin can land well above or below that figure. A game that takes money is normally priced so that the average is a loss for the player.</p>` },
    { id: 'digital', h: 'Does a digital wheel match its drawing?', html: `
<p>Not always. On a real wheel, a wider slice is easier to hit. On a screen, the software can choose the result first and then play the animation. It can give two equal-looking slices different chances. British rules forbid this when a game copies a real device, but other places may not.</p>
<p>You cannot find this out by looking. Search the rules page for the odds of each segment. If the odds are not published, the honest answer is that you do not know them.</p>` },
    { id: 'streaks', h: 'Do streaks mean anything?', html: `
<p>If each spin is random and separate, no. Five reds in a row say nothing about the sixth spin. Expecting the other colour to “catch up” is so common that it has a name, the gambler’s fallacy.</p>
<p>Streaks are also more ordinary than they feel. On the practice wheel the chance of missing gold five times in a row is 4/6 multiplied by itself five times. That is about 13%, or roughly one time in eight.</p>
<p>There is one exception. A name-picker wheel that removes each winner does change after every spin, because there are fewer slices left.</p>` },
    { id: 'before', h: 'Check before you start a turn', html: `
<ul>
  <li>What one spin costs, and whether it uses practice points or money.</li>
  <li>Whether the odds of each segment are published.</li>
  <li>Whether automatic spins are switched on.</li>
  <li>What happens on a blank or “spin again” segment.</li>
</ul>` }
  ],
  arcade: [
    { id: 'what', h: 'What counts as an arcade game?', html: `
<p>The name comes from coin-operated machines in amusement arcades. On phones it is used more loosely, for games with simple controls, short rounds and a score to beat. Catching, jumping, shooting and racing games are often filed under it.</p>
<p>They share one thing that matters to a beginner. The game does not wait for you, so knowing the controls and the goal before you start is worth more than a clever plan.</p>` },
    { id: 'controls', h: 'Which touch control does what?', html: table('Common phone controls and how to test them', ['Control', 'Usually does', 'Quick test'], [
      ['Tap', 'Jump, shoot or select', 'Tap once and see what reacts.'], ['Hold', 'Charge up, or keep moving', 'Hold for two seconds, then let go.'], ['Swipe', 'Change lane or direction', 'Swipe a short way, then a long way.'],
      ['Drag', 'Steer something under your finger', 'Move slowly and look for a delay.'], ['Tilt', 'Steer by turning the phone', 'Sit still first, then tilt a little.'], ['On-screen stick', 'Walk in any direction', 'Push it halfway, then all the way.']]) + `
<p>If your thumb hides the action, look in the settings for a way to move or resize the buttons. Turn on “do not disturb” as well, since a notification can cover the screen in the middle of a round.</p>` },
    { id: 'screen', h: 'How to read the screen', html: terms([
      ['Score and target', 'What you have and what you need. The gap between them is the number to watch.'], ['Clock', 'The time left. In a timed level it can end the round before anything else does.'],
      ['Lives', 'How many tries you have before the game is over.'], ['Level', 'One stage with its own goal. Later levels are usually harder.'], ['Combo', 'Several good actions in a row with little time between them, often rewarded with extra points.']]) },
    { id: 'pace', h: 'Example: turn a target into a pace', html: `
<p>A practice level has a target of 200 points, a 30-second clock and rings worth 20 points each. Starting from zero, you need 10 rings, which is one every three seconds.</p>
<p>That gives you something to check as you play. If you have six rings after 20 seconds, you hold 120 points and need four more in 10 seconds. That is one every two and a half seconds, so you have to speed up.</p>` },
    { id: 'combos', h: 'Is a combo worth protecting?', html: `
<p>Work it out for the game in front of you. Suppose rings are worth 20 points and count double after five in a row.</p>` +
      table('Ten rings, with and without a break', ['How you collect them', 'Points'], [['Ten in a row', '5 × 20 + 5 × 40 = 300'], ['Five, a miss, then five', '5 × 20 + 5 × 20 = 200']]) + `
<p>One miss costs 100 points here. In that level a slow, safe ring that keeps the chain going beats a quick, risky one. If there is no bonus for a chain, speed matters more.</p>` },
    { id: 'failed', h: 'A failed round, explained', html: `
<p>Suppose the clock runs out when you have nine rings. You have 180 points, 20 short of the target, and the level fails even though you still have two lives. The clock ended the round.</p>
<p>Next time, change the thing that stopped you. Here that means a quicker route to the rings. Playing more carefully would protect lives you did not need.</p>` },
    { id: 'first-five', h: 'Your first five minutes', html: steps([
      ['Round one: ignore the score.', 'Use it to test each control once.'], ['Round two: find out what ends it.', 'Note whether it was the clock, your lives or the target.'],
      ['Round three: fix one thing.', 'Pick the problem that ended round two and work only on that.'], ['Then decide.', 'If the game is asking for money to continue, check what you would get and whether you still want to play.']]) + `
<p>A common early mistake is chasing one high-value item. If a 50-point star takes 12 seconds to reach, you could have collected four 20-point rings at one every three seconds and scored 80.</p>` }
  ],
  bingo: [
    { id: 'which', h: 'Bingo, tambola and housie: what is the difference?', html: `
<p>They are the same idea with different cards. Tambola and housie are the usual names in India for the 90-number game. The version with a square card and the letters B-I-N-G-O uses 75 numbers and is best known in North America. For full rules, a sample game and home hosting tips, read <a href="/how-to-play/tambola/">how to play tambola</a>.</p>` +
      table('The two main versions', ['', 'Tambola or housie', '75-number bingo'], [['Numbers called', '1 to 90', '1 to 75'], ['Your card', 'A ticket with 3 rows and 9 columns', 'A square with 5 rows and 5 columns'], ['Numbers on it', '15, five in each row', '24, plus a free centre'], ['Usual prizes', 'Early five, lines, corners, full house', 'A line in any direction, or a set shape']]) },
    { id: 'ticket', h: 'How to read a tambola ticket', html: `
%TICKET%
<p>Each row has five numbers and four blank spaces. The columns run in order: the first holds numbers up to 9, the second holds the tens, the third the twenties, and so on. The last column holds the eighties and 90. Some tickets put 10 in the first column and shift the rest by one.</p>
<p>This order saves time. When 48 is called, you only need to look at the fifth column.</p>
<h3>The 75-number card</h3>
<p>Here the letters do the same job. B covers 1 to 15, I covers 16 to 30, N covers 31 to 45, G covers 46 to 60 and O covers 61 to 75. A call of “G 52” sends you straight to the fourth column.</p>` },
    { id: 'patterns', h: 'Which patterns can win?', html: table('Common tambola claims, using the ticket above', ['Claim', 'What you need', 'On this ticket'], [
      ['Early five (Jaldi 5)', 'Any five numbers', 'Whichever five come first'], ['Top line', 'All five in the first row', '4, 23, 41, 62, 85'], ['Middle line', 'All five in the second row', '17, 36, 48, 73, 88'], ['Bottom line', 'All five in the third row', '9, 27, 55, 78, 90'],
      ['Four corners', 'First and last numbers of the top and bottom rows', '4, 85, 9, 90'], ['Full house', 'All 15 numbers', 'Every number']]) + `
<p>The organiser decides which claims are in play, so ask before the first number. In 75-number bingo the host names the pattern in the same way.</p>
<div class="compare">
  <div><h3>One row</h3>%ROW%<p>On this small practice card, four marks complete a row. A tambola line needs five.</p></div>
  <div><h3>Full card</h3>%FULL%<p>The same marks, but every space is required. Eight numbers are still missing.</p></div>
</div>` },
    { id: 'example-round', h: 'Example: follow six calls', html: `
<p>Use the ticket above. The caller reads 23, 90, 4, 48, 62 and then 85.</p>` +
      table('What each call changes', ['Call', 'Marks', 'What to notice'], [['23', '1', 'Top row started.'], ['90', '2', 'A corner on the bottom row.'], ['4', '3', 'A second corner, also in the top row.'], ['48', '4', 'Middle row. One more mark makes five.'], ['62', '5', 'Early five is complete. Claim it now.'], ['85', '6', 'Top row needs only 41. Corners need only 9.']]) + `
<p>After six calls you are one number away from two different claims. Knowing which numbers you are waiting for, 41 and 9, makes it hard to miss them.</p>` },
    { id: 'claims', h: 'When do you have to claim?', html: `
<p>Usually before the next number is called, but this is a house rule and it varies. So is what happens to a wrong claim. Some hosts let the player carry on and others cancel the ticket. Agree on three points before you start:</p>
<ul><li>How late a claim can be.</li><li>What a wrong claim costs.</li><li>What happens if two people claim together. Sharing the prize is a simple answer.</li></ul>` },
    { id: 'chances', h: 'What are your chances?', html: `
<p>The first number called has a 15 in 90 chance of being on your tambola ticket, which is 1 in 6. On a 75-number card it is 24 in 75, or about 1 in 3.</p>
<p>Your chance of winning depends on how many tickets are in play. If 20 people hold one ticket each, each ticket has the same chance of finishing first. Nothing about the way you mark numbers changes that. You can still lose a win by missing a call, claiming late or making a wrong claim.</p>` },
    { id: 'host', h: 'How to run a game at home', html: steps([
      ['Give everyone a ticket and a pencil.', 'Coins or dried beans also work as markers.'], ['Put numbers 1 to 90 in a bag.', 'Draw one at a time and do not put it back.'], ['Say each number twice.', '“Four and eight, forty-eight” is hard to mishear.'], ['Keep a list of what has been called.', 'You need it to check claims.'], ['Check every claim aloud.', 'Read the numbers from the ticket against your list.']]) + `
<p>Tambola works well without money. Small treats, or the right to choose the next song, are enough of a prize.</p>` }
  ],
  mixed: [
    { id: 'choose', h: 'Which type of game suits you?', html: `
<p>Start with how you like to play. The names on a menu matter less than how much time a round takes and how much you get to decide.</p>` +
      table('Five game types compared', ['Type', 'What you decide', 'Result depends on'], [['<a href="/how-to-play/rummy/">Rummy</a>', 'What to draw and discard', 'The cards you get and your choices'], ['<a href="/how-to-play/arcade/">Arcade</a>', 'When and where to move', 'Timing and practice'], ['<a href="/how-to-play/bingo/">Bingo</a>', 'Very little', 'Which numbers are called'], ['<a href="/how-to-play/slots/">Slots</a>', 'Whether to spin', 'Chance'], ['<a href="/how-to-play/spin/">Spin</a>', 'Whether to spin', 'Chance']]) + `
<p>More skill does not mean less risk once money is involved. It does not change the law either. In India the ban on <a href="/answers/#india-law">online money games</a> covers games of skill too.</p>` },
    { id: 'rules', h: 'Three questions to ask the rules page', html: `
<p>Open the rules of the exact game you picked. If you cannot find an answer, treat that as a reason to stop.</p>` + steps([
      ['What finishes a round?', 'A score, a clock, a number of turns or another player.'], ['What does one turn cost?', 'Check whether it is practice points or money, and whether you can leave early.'], ['What does the provider ask for?', 'Look for the age limit, location rules, identity documents and phone permissions.']]) },
    { id: 'cost', h: 'Example: find the real cost of a round', html: `
<p>A sample menu shows Play now, Add money, Rules and Tutorial. The first two are the brightest buttons. You open Rules and find three facts: a turn costs 10 points, a round lasts five turns, and you cannot leave early.</p>
<p>The button said 10, but the smallest amount you can commit is 50. If you planned to stop at 100 points, that is two rounds. Working this out took a minute and cost nothing.</p>` },
    { id: 'check-app', h: 'How to check an app before you install it', html: steps([
      ['Look at where the file comes from.', 'Google warns that apps from unknown sources can put your device and personal information at risk. A file sent in a chat or offered on a web page is an unknown source.'],
      ['Leave Play Protect on.', 'It is Android’s built-in check for harmful apps. An instruction to switch it off is a reason to stop.'],
      ['Find the publisher.', 'Look for a company name, an address and terms you can read. A logo proves nothing.'],
      ['Read the permission requests.', 'Compare each one with what the game needs.']]) + `
<h3>Which permissions does a simple game need?</h3>` +
      table('Requests to question in a card or arcade game', ['Request', 'What it allows', 'Does a simple game need it?'], [['SMS', 'Sending and reading your text messages, which can include bank codes', 'No'], ['Contacts', 'Reading your address book', 'No. Inviting a friend can be done by sharing a link.'], ['Accessibility', 'Reading your screen and acting in other apps for you', 'No, and this is the most serious one'], ['Notifications', 'Sending you alerts', 'Optional']]) + `
<h3>How do you take a permission back?</h3>
<p>On most Android phones, open Settings, then Apps, choose the app and tap Permissions. Tap the one you want to remove and choose Don’t allow.</p>
<p>Accessibility access is separate. Open Settings, then Accessibility, find the app and switch it off. Menu names differ a little between phone makers.</p>` },
    { id: 'wrong', h: 'What if something has already gone wrong?', html: `
<p>If you have lost money to online fraud in India, call <a href="tel:1930">1930</a>, the national cybercrime helpline, or report it at <a href="https://cybercrime.gov.in" rel="noopener">cybercrime.gov.in</a>. Call your bank too. Do both quickly.</p>
<p>Uninstalling an app stops it running, but it does not undo what it has already read or sent. Change passwords from a different device if the app could see your messages or screen.</p>` },
    { id: 'names', h: 'Does the name tell you what is inside?', html: `
<p>No. A platform with “rummy” in its name may open on a completely different game. We group listings by name only and have not checked which modes each one contains. Rules do not carry over between games on the same platform either, so ask the three questions again each time you switch.</p>` }
  ]
}
