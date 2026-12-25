# Yono Bhai Play

**Mobile-first website plan for [yonobhaiplay.com](https://yonobhaiplay.com/)**  
25 December 2026 · English · Two-column platform directory · Gameplay and download guides

[Experience](#1-experience) · [Layout](#2-layout) · [Pages](#3-pages) · [Metadata](#4-metadata) · [Schema](#5-schema) · [AEO](#6-aeo) · [GEO](#7-geo) · [Referrals](#8-referrals) · [Launch](#9-launch) · [Platform register](#10-platform-register) · [References](#11-references)

## 1. Experience

**The first useful thing a visitor can do is try one move.** Someone who knows the name of an app can search immediately. Someone learning rummy can complete a three-card run before deciding whether to visit a provider.

| Decision | Direction |
|---|---|
| Brand | Use **Yono Bhai Play** consistently in the wordmark, browser title, site name, share cards and publisher references. |
| Main task | Find a platform, understand how a round works, then inspect the external download destination. Keep the guide accessible without registration. |
| Voice | A patient friend explaining a move. Use familiar words, short instructions and concrete examples. Avoid promises about earnings, popularity or safety. |
| Audience | English-speaking adults. Use India-oriented examples where relevant. Check provider availability and advertising requirements before any market launch. |
| Current private build | Nine static pages, 61 listings, filters, saved items, six interactive practice questions and a referral preview. The platform grid has two columns on phones and wider screens. |
| Proposed launch scope | Add the homepage practice interaction, a dedicated answers page, the expanded metadata and graph below, reviewed source notes, final artwork and production domain checks. |
| Release dependency | The preview is owner-only. Connect and verify DNS and HTTPS for the production domain, approve the audience change and verify anonymous access before submitting the sitemap. |

### Art direction

Keep the gold Y-shaped play mark and dark ink background. Give the page a recognisable feature drawn from a card table. Two fine gold lines form the arms of the Y and point to the two platform columns. Use them once beneath the directory heading. Cards, suits and wheel markings should explain an interaction.

**Opening screen**

- Keep a compact wordmark, Saved and Menu. On larger screens expose Home, Platforms, How to play and Answers.
- Set the headline on two lines. Use **Find your game.** in warm white and **Learn to play.** in gold. Follow with “Search 61 platforms or try a practice move.” Generate the count from the register.
- Make the search field prominent. Use “Search Yono, Jaiho, Rummy…” as the placeholder and “Search platforms” as its persistent accessible label.
- Use the current controller artwork as a supporting visual on wide screens. On small screens give the interactive example priority. Avoid stacking a large banner above the search field.
- Strip out decorative coin showers, fake ratings, live counters, forced countdowns, “best app” ribbons and repeated promotional banners.

### Signature interaction — One move with Bhai

Show a small emerald playing surface with a fine cream stitched edge. Put two face-up cards on it, **5♥** and **6♥**, then one empty space. Ask **“Which card finishes this run?”** Offer **7♣**, **7♥** and **6♠** as real buttons. Use CSS and accessible text for the cards.

| Visitor action | Response |
|---|---|
| Chooses 7♥ | Place it beside 6♥. Show “That’s a run. All three hearts are in order.” Offer **Read the rummy guide**. |
| Chooses 7♣ | “Right number, different suit. Look for a heart.” Leave the other choices available. |
| Chooses 6♠ | “That repeats the six. Look for the next heart.” |
| Chooses Skip | Collapse the example and focus search. Remember the preference for this session. |
| Uses a screen reader or reduced motion | Announce the card names and feedback in text. Use an instant state change. |

Use one interaction at a time. Change the worked example when a visitor chooses a category. A slots exercise can ask whether a vertical match counts on a game that only checks the centre row. A bingo exercise can ask which called number completes a marked pattern. Keep exercises free, deterministic and separate from referral actions.

## 2. Layout

**Two platform cards per row at every standard viewport.** Widen the contents of each card on desktop. Keep full guides in a single readable text column. The final card in an odd list stays on the left at normal width.

| CSS viewport | Outer gutter / column gap | Card width | Composition |
|---|---|---|---|
| 320 px | 12 / 10 px | 143 px | 56 px icon, two-line name, category, full-width Download, Guide |
| 360 px | 16 / 12 px | 158 px | 60 px icon and vertical actions |
| 390 px | 16 / 12 px | 173 px | 64 px icon and vertical actions |
| 430 px | 16 / 12 px | 193 px | 68 px icon and vertical actions |
| 768 px | 24 / 16 px | 352 px | Icon beside name, a gameplay question, actions side by side |
| 1024 px | 32 / 20 px | 470 px | Horizontal identity and bookmark, roomy action row |
| 1280 px and wider | Centred at 1,200 px / 20 px | 590 px | Two wide listings, each with a short question to the left of the actions |

Widths describe the **target** CSS below and assume the viewport excludes the scrollbar. Allow one card per row below 310 CSS pixels or when enlarged text makes two cards unreadable. Prefer vertical scrolling to clipped actions.

```css
* { box-sizing: border-box; }
.directory {
  --gutter: 12px;
  --gap: 10px;
  width: min(1200px, calc(100% - 2 * var(--gutter)));
  margin-inline: auto;
}
.directory .grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--gap);
  align-items: stretch;
}
.card { min-width: 0; display: flex; flex-direction: column; }
.card h3 { overflow-wrap: anywhere; line-height: 1.2; }
.card .actions { display: grid; gap: 6px; margin-top: auto; }
.card .btn, .card .save { min-height: 44px; min-width: 44px; }
@media (min-width: 350px) {
  .directory { --gutter: 16px; --gap: 12px; }
}
@media (min-width: 680px) {
  .directory { --gutter: 24px; --gap: 16px; }
  .card .actions { grid-template-columns: 1fr 1fr; }
}
@media (min-width: 980px) {
  .directory { --gutter: 32px; --gap: 20px; }
}
@media (max-width: 309px) {
  .directory .grid { grid-template-columns: minmax(0, 1fr); }
}
```

Use this as the final layout contract. Replace earlier competing grid rules. Keep a wide-screen question outside the two-button grid, or give it a separate first track. Reserve equal space for paired titles and align the buttons along the bottom of each pair.

### Visual system and controls

| Element | Specification |
|---|---|
| Colour | Ink `#0C0D14`, listing surface `#191B28`, gold `#FFCA36`, warm white `#F7F8FF`, secondary text `#B8BBD0`, felt `#075C42`. Use dark text on gold. |
| Type | Self-hosted Montserrat Bold for headlines and DM Sans for body and controls. Start at 16 px for paragraphs and search, 14 px for metadata, 17–21 px for card names and 32–60 px for the hero. Use rem for text. |
| Icon | Reserve a square before loading. Preserve the original artwork and corners. Repeat the name as real HTML. Use empty alt text beside an identical visible name. |
| Search | Ignore spacing, case and hyphens. “123rummy” finds “123 Rummy”. Support exact domain lookups and avoid sending search strings to third parties. |
| Categories | All, Yono, Rummy, Slots, Spin, Jaiho, Arcade, Others. Use one horizontally scrollable row on small screens, with the next choice partly visible. Keep selected state visible without relying on colour. |
| Listing actions | **Guide** opens a short explanation and a normal link to the full guide. **Download** opens a destination preview. **Save** only changes this browser’s list. |
| Navigation | Show 12 initially. Append 12 at a time. Preserve filter, scroll position and saved state when returning. Offer a visible reset for empty results. |
| Accessibility | Use real buttons, links and headings. Keep keyboard order aligned with visual order, label bookmark toggles, restore focus on dialog close and respect reduced motion. |

## 3. Pages

Use one primary URL for each question. The nine existing routes stay stable. Add `/answers/` as the tenth canonical page after editorial review. Keep the FAQ jump link working and move the long answers to their owning page.

| Path | Main heading | What earns this page its place |
|---|---|---|
| `/` | Find your game. Learn to play. | Search, practice move, two-column directory, provider preview and a short getting-started explanation. |
| `/how-to-play/` | How to play | Select a game format. Compare goal, turn and end condition using real examples. |
| `/how-to-play/rummy/` | How to play rummy | Compare a same-suit run with a set, then practise drawing and discarding. |
| `/how-to-play/slots/` | How to read a slot game | Explain the paytable with a marked row and a counterexample. |
| `/how-to-play/spin/` | How spin games work | Label the pointer and legend. Calculate a simple point change. |
| `/how-to-play/arcade/` | How to start an arcade game | Show a first control, the target score and a failed-round example. |
| `/how-to-play/bingo/` | How to play bingo | Mark called numbers and identify a missing number in a sample row. |
| `/how-to-play/mixed/` | How to start on a gaming platform | Explain how to choose a mode, inspect the rules and find a free tutorial if offered. |
| `/answers/` | Yono Bhai Play questions and answers | Resolve download, bookmark, referral and eligibility questions. Link out to the appropriate guide for game mechanics. |
| `/about/` | About Yono Bhai Play | Explain ownership, selection criteria, correction process, referral compensation, local storage and responsible play. |

### Link structure and indexing

1. Link to every guide from the guide index using a standard HTML anchor. Give each article visible breadcrumbs, a worked example, a related guide and a route back to relevant platforms.
2. Keep search, sort, bookmark and category states on the directory. Canonicalise `/?category=rummy#platforms` and `/?q=101z` to `/`. Exclude those states, modals, fragments and referral URLs from the XML sitemap.
3. Render platform names and guide links in the HTML response. Let JavaScript progressively reveal batches. With JavaScript disabled, make the full list and instructions reachable and use a native disclosure or regular link to reveal the provider address.
4. Avoid generating 61 near-identical landing pages. Add `/platforms/{slug}/` only after the team has original evidence, a distinct user task, a reviewed destination and a useful walkthrough. Otherwise retain the directory card.
5. A future platform page needs an observed app flow, date checked, evidence of available modes, one relevant original screenshot, a specific common problem, a category guide and a clearly labelled referral. Hide unsupported fields.

## 4. Metadata

**Production origin** — `https://yonobhaiplay.com`  
**Language** — English, with `en-IN` as the proposed editorial locale and `en_IN` for Open Graph. Confirm the intended audience before release.  
**Default social image** — A real, crawlable 1200 × 630 JPEG at `/assets/share/{key}.jpg`. Create the files before activating their URLs.

### Title, description and share-image matrix

| Canonical path | Exact title | Meta description | Share key |
|---|---|---|---|
| `/` | Yono Bhai Play \| Game Guides & Platform Downloads | Browse 61 gaming platforms on Yono Bhai Play. Try a practice move, learn how a game works and review the provider’s link before downloading. | `home` |
| `/how-to-play/` | How to Play \| Six Game Guides from Yono Bhai Play | Choose a guide to rummy, slots, spin games, bingo, arcade games or multi-game platforms. Learn what ends a round and try an example. | `guides` |
| `/how-to-play/rummy/` | How to Play Rummy \| Sets & Sequences \| Yono Bhai Play | Learn the difference between a set and a sequence. Complete a run of hearts and see how drawing and discarding work in a sample rummy turn. | `rummy` |
| `/how-to-play/slots/` | How to Read Slot Symbols & Paylines \| Yono Bhai Play | Compare a payline with a cluster, find the symbol rules in a paytable and check which matches count in a sample grid. | `slots` |
| `/how-to-play/spin/` | How Spin Games Work \| Wheel Guide \| Yono Bhai Play | Find the pointer, read a wheel’s legend and work out a sample score. Learn what to check before starting a turn. | `spin` |
| `/how-to-play/arcade/` | How to Play Arcade Games \| First Level \| Yono Bhai Play | Learn the controls, identify a level’s goal and use a score example to see how many rings you need to reach the target. | `arcade` |
| `/how-to-play/bingo/` | How to Play Bingo \| Patterns & Calls \| Yono Bhai Play | Follow a number call, mark a sample bingo card and identify the missing space in a row. Compare row and full-card patterns. | `bingo` |
| `/how-to-play/mixed/` | How to Start on a Gaming Platform \| Yono Bhai Play | Choose a game type, check what a turn costs and find the rules or free tutorial before starting on a multi-game platform. | `mixed` |
| `/answers/` | Download & Referral Questions \| Yono Bhai Play | Find out where Download takes you, why two names may share a destination, how referrals work and where your bookmarks are saved. | `answers` |
| `/about/` | About, Referrals & Privacy \| Yono Bhai Play | Learn how Yono Bhai Play selects listings, explains common rules, handles bookmarks and may earn commissions from referral links. | `about` |

Use the title and description from the same row for HTML, Open Graph and social cards. Generate the canonical by joining the origin and path. Generate `og:url`, sitemap entries and the schema page URL from that same canonical. Calculate “61” from the active inventory every time it changes.

### Production head example

```html
<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Yono Bhai Play | Game Guides &amp; Platform Downloads</title>
  <meta name="description" content="Browse 61 gaming platforms on Yono Bhai Play. Try a practice move, learn how a game works and review the provider’s link before downloading.">
  <meta name="application-name" content="Yono Bhai Play">
  <meta name="theme-color" content="#0C0D14">
  <meta name="color-scheme" content="dark">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
  <link rel="canonical" href="https://yonobhaiplay.com/">
  <link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/favicon-48.png" sizes="48x48" type="image/png">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" sizes="180x180">
  <link rel="preload" href="/assets/fonts/display.woff" as="font" type="font/woff" crossorigin>
  <meta property="og:site_name" content="Yono Bhai Play">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_IN">
  <meta property="og:url" content="https://yonobhaiplay.com/">
  <meta property="og:title" content="Yono Bhai Play | Game Guides &amp; Platform Downloads">
  <meta property="og:description" content="Browse 61 gaming platforms on Yono Bhai Play. Try a practice move, learn how a game works and review the provider’s link before downloading.">
  <meta property="og:image" content="https://yonobhaiplay.com/assets/share/home.jpg">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Playing cards and a controller beside the Yono Bhai Play wordmark.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Yono Bhai Play | Game Guides &amp; Platform Downloads">
  <meta name="twitter:description" content="Browse 61 gaming platforms on Yono Bhai Play. Try a practice move, learn how a game works and review the provider’s link before downloading.">
  <meta name="twitter:image" content="https://yonobhaiplay.com/assets/share/home.jpg">
  <meta name="twitter:image:alt" content="Playing cards and a controller beside the Yono Bhai Play wordmark.">
  <link rel="stylesheet" href="/assets/style.css">
  <script defer src="/assets/main.js"></script>
</head>
```

**Guide overrides.** Use `og:type=article` for editorial guides. Add `article:published_time`, `article:modified_time` and an author only with real visible information. Use ISO 8601 dates with time zone when including the time. Leave unverified social usernames, author handles, rating fields and app-store IDs out of the head. There is no need for a keywords meta tag.

**Environment overrides.** Keep the preview behind sign-in. Use `noindex` on any accessible staging copy. A crawler must be able to fetch the page to see its noindex directive. For launch, redirect alternate HTTP and www variants to the canonical HTTPS domain in one hop once configured. Preserve legitimate paths and query strings. Send genuine 404 responses for unknown routes.

### Social artwork brief

| File under `/assets/share/` | Proposed visual and alt text |
|---|---|
| `home.jpg` | Playing cards and a controller beside the Yono Bhai Play wordmark. |
| `guides.jpg` | Six game symbols arranged around the Y-shaped play mark. |
| `rummy.jpg` | The five, six and seven of hearts arranged as a run. |
| `slots.jpg` | A sample grid with the centre row highlighted. |
| `spin.jpg` | A fixed pointer above the blue section of a practice wheel. |
| `arcade.jpg` | A practice level showing rings and a target score of 200. |
| `bingo.jpg` | A bingo row with three marked spaces and an unmarked 15. |
| `mixed.jpg` | A game menu with Rules and Tutorial highlighted. |
| `answers.jpg` | A sample external destination preview with a domain and Cancel button. |
| `about.jpg` | The gold Yono Bhai Play mark on a dark background. |

Keep the visual subject and name inside the central area for narrow previews. Check the text alternatives against the actual exports. Do not reference uncreated images, missing icons or preview-host URLs. When adding Hindi later, give equivalent pages reciprocal `hreflang` links and self-canonicals. Skip language alternates until translations are complete.

## 5. Schema

Place JSON-LD in a `<script type="application/ld+json">` element in the initial HTML. Use one connected graph per page. Generate it from the same data as the visible content. Escape less-than signs in serialised values before embedding the data in HTML.

| Template | Graph | Source of truth |
|---|---|---|
| Homepage | WebSite + CollectionPage + ItemList | Brand, canonical and the default directory order |
| Guide hub | CollectionPage + ItemList + BreadcrumbList | Six guide links in display order |
| Six guides | WebPage + Article + BreadcrumbList | Visible headline, introduction, illustration, byline and review dates where available |
| Answers | WebPage + BreadcrumbList, optionally FAQPage with Question and accepted Answer | Visible questions with a single editorial answer |
| About | AboutPage + BreadcrumbList | Selection criteria, disclosure and privacy text |
| Publisher | Organization after confirmation of the real publisher | Actual name, URL, logo and confirmed social identities. Omit invented affiliations and addresses. |

### Homepage graph

This sample shows the first two items. Fill the list from the release inventory before deployment. Use internal card anchors. Keep referral URLs out of schema, internal canonicals and the sitemap.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://yonobhaiplay.com/#website",
      "name": "Yono Bhai Play",
      "url": "https://yonobhaiplay.com/",
      "inLanguage": "en-IN"
    },
    {
      "@type": "CollectionPage",
      "@id": "https://yonobhaiplay.com/#webpage",
      "url": "https://yonobhaiplay.com/",
      "name": "Yono Bhai Play | Game Guides & Platform Downloads",
      "description": "Browse 61 gaming platforms on Yono Bhai Play. Try a practice move, learn how a game works and review the provider’s link before downloading.",
      "isPartOf": {
        "@id": "https://yonobhaiplay.com/#website"
      },
      "inLanguage": "en-IN",
      "mainEntity": {
        "@id": "https://yonobhaiplay.com/#directory"
      }
    },
    {
      "@type": "ItemList",
      "@id": "https://yonobhaiplay.com/#directory",
      "name": "Gaming platforms",
      "numberOfItems": 61,
      "itemListOrder": "https://schema.org/ItemListUnordered",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Yono Arcade",
          "url": "https://yonobhaiplay.com/#yono-arcade"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "567 Slots",
          "url": "https://yonobhaiplay.com/#567-slots"
        }
      ]
    }
  ]
}
```

Use the following build step to populate the graph. Each linked fragment must reveal its card, even if the card starts beyond the first batch. Leave the graph unchanged when a visitor filters the list.

```js
const elements = platforms.map(({ name, slug }, index) => ({
  "@type": "ListItem",
  position: index + 1,
  name,
  url: "https://yonobhaiplay.com/#" + slug
}))
const list = graph["@graph"].find(node => node["@type"] === "ItemList")
list.itemListElement = elements
list.numberOfItems = elements.length
```

### Worked guide graph

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://yonobhaiplay.com/how-to-play/rummy/#webpage",
      "url": "https://yonobhaiplay.com/how-to-play/rummy/",
      "name": "How to Play Rummy | Sets & Sequences | Yono Bhai Play",
      "description": "Learn the difference between a set and a sequence. Complete a run of hearts and see how drawing and discarding work in a sample rummy turn.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://yonobhaiplay.com/#website"
      },
      "breadcrumb": {
        "@id": "https://yonobhaiplay.com/how-to-play/rummy/#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://yonobhaiplay.com/how-to-play/rummy/#article"
      }
    },
    {
      "@type": "Article",
      "@id": "https://yonobhaiplay.com/how-to-play/rummy/#article",
      "mainEntityOfPage": {
        "@id": "https://yonobhaiplay.com/how-to-play/rummy/#webpage"
      },
      "headline": "How to play rummy",
      "description": "Learn the difference between a set and a sequence. Complete a run of hearts and see how drawing and discarding work in a sample rummy turn.",
      "inLanguage": "en-IN",
      "image": [
        "https://yonobhaiplay.com/assets/share/rummy.jpg"
      ],
      "about": {
        "@type": "Thing",
        "name": "Rummy"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://yonobhaiplay.com/how-to-play/rummy/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://yonobhaiplay.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "How to play",
          "item": "https://yonobhaiplay.com/how-to-play/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Rummy",
          "item": "https://yonobhaiplay.com/how-to-play/rummy/"
        }
      ]
    }
  ]
}
```

Apply this pattern to the other five guides, using their own headings, URLs, images, topics and breadcrumbs. Add `author`, `datePublished`, `dateModified` and `publisher` when backed by real visible facts. Publish the illustration before pointing to it.

**Schema exclusions.** A referral landing page gives us no evidence of an app version, operating system, offer or rating. Omit unsupported `SoftwareApplication`, `VideoGame`, `AggregateRating`, `Review`, `Offer` and direct `downloadUrl` claims. Google retired FAQ rich results in 2026. Keep the answers for visitors and measure whether they solve real questions. See [Google’s update log](https://developers.google.com/search/updates).

## 6. AEO

**Answer engine optimisation** starts with a question a visitor actually needs to resolve. Give the answer in normal HTML directly below its heading. Follow with an example, a condition that could change the answer and one useful link. The answer should make sense when read aloud in isolation.

### Ready-to-use answer blocks

| Question and owner | First answer | Next action |
|---|---|---|
| What is Yono Bhai Play? · Home | Yono Bhai Play is an independent directory of gaming platforms. You can learn how a game works, save a listing and check where the provider’s download link leads. | Search platforms |
| How do I start? · Guide index | Choose a game type and try its sample move. Read the rules for that version, then check the provider’s device and eligibility requirements if you want to continue. | Pick a guide |
| What is a run in rummy? · Rummy | A run is a sequence of at least three consecutive cards in one suit. The five, six and seven of hearts form a run. Replacing the seven with a club breaks it. | Try the missing card |
| Why don’t three matching symbols count? · Slots | Some games check only specified paths. If the only active line is the middle row, three stars down the left column do not meet that rule. Check the game’s paytable. | See the marked grid |
| How do I read a spin wheel? · Spin | Find the fixed pointer and read the segment underneath it when the wheel stops. Match the segment to that game’s legend. | Try a score example |
| How do I know when an arcade level ends? · Arcade | Check the stated goal, timer and lives before moving. In a timed level, the round can end before you reach the score target. | Compare score and target |
| What counts as a complete bingo row? · Bingo | Every required space in that row has to be marked. If 3, 7 and 12 are marked in a four-space row ending in 15, the row still needs 15. | Check a sample card |
| Where does Download take me? · Answers | Download first shows the provider’s domain. Continue to site opens a third-party referral page. Yono Bhai Play does not host the installation file. | Review the destination |
| Why do two listings lead to one address? · Answers | Some supplied links use the same domain and referral code under different names. Check the provider shown in the preview. If the name is unexpected, cancel and confirm the destination. | Read the referral disclosure |
| Does a listing guarantee a reward? · Answers | No. A referral code identifies a referral. Any offer, expiry or eligibility condition must be checked with the provider. | Read the terms |
| Where are saved platforms kept? · Answers | Bookmarks stay in this browser. Clearing site data removes them. If storage is blocked, they may only last for your current visit. | Open Saved |

Put the full answer in one place. Use descriptive links from related pages and stable section IDs such as `/answers/#download-destination`. Avoid new pages for spelling variants.

## 7. GEO

**Generative engine optimisation** means making individual facts easy to verify, understand and attribute. A useful answer should identify its subject and scope even when quoted away from the page.

### Evidence and attribution

- Use one identity for Yono Bhai Play. Distinguish it from Yono Games, Yono Arcade and the other providers. A shared icon does not establish common ownership.
- Give each guide an original worked example, an explanation of a likely mistake and a visible source note. Useful sources include [Bicycle’s rummy rules](https://bicyclecards.com/how-to-play/rummy-rum/) and the [Gambling Commission’s explanation of random outcomes](https://www.gamblingcommission.gov.uk/public-and-players/guide/return-to-player-how-much-gaming-machines-payout). Use them for general mechanics only. Neither reference verifies the apps.
- Separate **General game rules**, **Example round** and **Provider details**. For provider claims, record the page URL, exact item checked, date, reviewer, device or version when relevant, evidence and expiry. Suppress outdated claims until reviewed.
- Give the editorial page a genuine owner, correction route and update policy once supplied. Label a walkthrough as device-tested only after an actual test. Record material changes and keep historical dates accurate.
- For India-focused readers, use familiar English examples and local search spellings. Do not claim nationwide availability. Translate guide examples, controls, metadata and answers together if a Hindi edition is commissioned. Avoid thin location pages.

### Crawl and retrieval

Serve headings, examples, names, internal links and sources in the initial HTML. Give images descriptive neighbouring text. Check that the CDN or firewall is not returning an interstitial to permitted crawlers. Google’s AI features do not require special AI markup or an `llms.txt` file. [Google’s guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) prioritises ordinary search quality and original content.

Proposed public `robots.txt` after approval of the audience and crawler policy.

```text
User-agent: *
Allow: /

Sitemap: https://yonobhaiplay.com/sitemap.xml
```

This example permits all compliant crawlers on the public origin. Decide on model-training access separately. [OpenAI documents separate controls](https://developers.openai.com/api/docs/bots) for `OAI-SearchBot` and `GPTBot`. If search discovery is desired and training access is declined, add a dedicated `GPTBot` group with `Disallow: /`. Protect private material through authentication.

### Monthly checks

Test a fixed set of questions about rummy, how downloads work, saved platforms and duplicate destinations. Record date, language, engine, prompt, linked source URL, whether the response accurately describes this site and any missing evidence. Keep comparable prompts and record an absent citation as an observation. Rankings and citations are not guaranteed.

## 8. Referrals

**61 directory entries · 60 unique URLs · 58 domains.** Preserve the submitted order and every character of the `code` and `t` parameters. Keep display order independent from the original record number.

### What happens when someone selects Download

1. Open an accessible preview titled with the platform name and logo. Show the actual hostname in large selectable text and display any shared-destination warning.
2. Show this disclosure before the outbound action. “This link opens a third-party provider. We may earn a commission if you sign up. Check the publisher, device requirements and local eligibility before continuing. Adults 18+.”
3. Offer **Copy link**, **Cancel** and **Continue to site**. Copy the unmodified URL. Only the last action navigates externally. Do not initiate installation, registration or a file transfer automatically.
4. Use the source record as the only destination. Reject unexpected schemes and empty codes in the build. Avoid open redirects and never accept an arbitrary destination from a query parameter.

```html
<a href="https://101zvip4.com/?code=398B5241EP5&amp;t=1795056869"
   rel="sponsored nofollow noopener noreferrer" target="_blank">
  Continue to site
</a>
```

The browser interprets `&amp;` as a literal ampersand. The stored URL keeps `&`. Show a short referral notice near the first results as well as in the dialog. Keep a visible 18+ notice and explain the risk of loss for real-money services.

### Owner review before public launch

| Rows | What was found | Required decision |
|---|---|---|
| 23 and 35 | Jaiho Spin and Rummy Zip share `rummyzip9.com` and the same code. Their timestamps differ. | Confirm the intended Jaiho Spin link. |
| 28 and 36 | Maha Games and Rummy 77 have identical URLs. | Confirm whether these are aliases or provide a separate Rummy 77 link. |
| 47 and 49 | Spin Rummy and Top Rummy share `spinrummy.now` and the same code. Their timestamps differ. | Confirm the intended Top Rummy link. |
| 16, 21, 52, 55 and 60 | IND Rummy, Jaiho Rummy, Yono Games, Yono VIP and Yes Spin use domains whose spelling or branding is not an obvious match. | Review the final publisher and any redirects. Preserve the supplied spellings until the owner confirms a correction. |

The private version keeps the supplied links. On the public site, keep any unresolved listing guide-only until its destination is confirmed. Link matching alone does not verify a provider’s identity, file integrity, operating systems, licensing or availability.

## 9. Launch

### Build order

| Phase | Action | Acceptance test |
|---|---|---|
| 1 · Inventory | Maintain one record per listing. Keep an immutable ID, slug, display name, source basename, chosen asset, referral URL, category, review state and date checked. | The 61 referral values match the approved register, including the repeated values. Every released card has a logo and a guide. |
| 2 · Interface | Use the paired layout, search, bookmark states and one-move interaction. Make disclosures keyboard accessible. | At 320, 360, 390, 430, 768, 1024 and 1440 px, the directory shows exactly two columns. No page overflow, clipped buttons or logos overlapping bookmarks. |
| 3 · Content | Write six guides and the Answers hub. Add real authorship, correction details, sources and an update policy. | Each guide answers a different question, has a concrete example and links back to the correct directory filter. |
| 4 · Search | Generate the ten heads, share images, graphs, robots file and sitemap from the same route manifest. | No duplicate titles, missing images, staging canonicals, broken anchors, invented ratings or referral URL in the sitemap. |
| 5 · Release | Confirm audience, domain ownership, HTTPS, provider checks and target-market restrictions. | A signed-out visitor can fetch the approved pages without a login prompt. Every public URL has the intended status and canonical. |
| 6 · Observe | Submit the XML sitemap in Search Console. Test sample pages, analytics and outgoing referrals. | A recorded click and a reported registration remain different metrics. Check search queries and errors after launch. |

### Performance and checks

- Measure the 75th percentile for mobile and desktop separately. Target LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. Use field data when sufficient and record lab results separately. [Core Web Vitals](https://web.dev/articles/vitals)
- Use an initial mobile transfer budget of 550 KB compressed, including hero art, fonts and first-view logos. Limit initial JavaScript to 45 KB compressed. These are project goals. Verify the actual transfer on a throttled connection.
- Give media explicit dimensions. Use appropriately sized WebP or AVIF assets and responsive sources. Load the visible hero eagerly only when it is the main visual. Defer the rest. Keep decorative motion optional.
- Test Android Chrome and iOS Safari. Cover a long platform name, 200% text zoom, a blocked clipboard, disabled storage, a zero-result search, back navigation, reduced motion, dialog dismissal and a link to the last card.
- Validate the rendered graph in the [Schema Markup Validator](https://validator.schema.org/) and Google’s [Rich Results Test](https://search.google.com/test/rich-results). Check the production HTML, social previews, robots rules and final redirect targets independently.
- Release a sitemap containing only canonical, indexable, successful page URLs. Keep `/answers/` out until it exists. Set `lastmod` from a genuine content change.

### Measurement

Recommended events after analytics and consent settings are approved.

| Event | Send | Meaning |
|---|---|---|
| `directory_view` | result count, selected category | Directory opened |
| `filter_select` | selected category, result count | Visitor narrowed the list |
| `guide_open` | platform ID, guide type | Guide interest |
| `practice_answer` | guide type, correct or retry | Educational feedback |
| `download_preview` | platform ID, shared-domain flag | Visitor looked at the destination |
| `referral_click` | platform ID, source page, placement | Visitor chose Continue to site |

Do not send raw search terms, full URLs, referral codes or personal identifiers to analytics. For a fortnightly report, compare the same two 14-day windows and time zone. Use distinct directory sessions with a referral click divided by distinct directory sessions as the click-through rate. Use provider data for registrations or completed installs. If the provider shares a referral code across sites, keep attribution at the level supported by that data.

## 10. Platform register

The source folder is `WEBP YONO LOGO`. The screenshot shows 70 file tiles. This register matches the 61 supplied referral rows. Basenames preserve the visible filename style. Check actual extensions on disk, since the screenshot hides them.

- **File** indicates an available individual source image. **Shared file** uses the same original green chat icon shown for the three Yono entries. **Thumbnail** uses the small preview visible in the supplied screenshot. Replace the 42 thumbnail previews with originals for sharper results.
- In the desktop project, place the original folder alongside the import script. Use `node import-logos.mjs "WEBP YONO LOGO"` from the project root. The importer checks WebP, PNG, JPG and JPEG sources, prefers the exact basename and rebuilds the static output. Keep the original files intact. Remove the screenshot asset from the public output after the last thumbnail has been replaced.
- Keep the distinct logos for **IND Rummy** and **INR Rummy**. Preserve the identical chat mark for Yono Games, Yono Rummy and Yono Slots until replacement artwork is supplied.
- The remaining six names without separate links are **777Game**, **Bet 213**, **Ind Bingo**, **Jaiho Play**, **Spin Lucky** and **Yn 777**. Treat `Jahio 777`, `Jaiho-Arcade` and `spin-rummy` as alternate artwork unless the owner identifies separate platforms. Do not borrow another platform’s link.

| ID | Display name | Source basename | Artwork | Exact referral URL |
|---:|---|---|---|---|
| 1 | 101Z | `101z` | File | <https://101zvip4.com/?code=398B5241EP5&t=1795056869> |
| 2 | 123 Rummy | `123Rummy` | Thumbnail | <https://www.123rummy34.com/?code=HT9R6LUGDYN&t=1795062311> |
| 3 | 567 Slots | `567 Slots` | File | <https://join567slots0.cc/?code=5HAME37CC99&t=1795062381> |
| 4 | VIP Rummy | `VIP Rummy` | Thumbnail | <https://viprummy5.com/?code=QKULKZGUJ2N&t=1795059674> |
| 5 | 789 Jackpot | `789 Jackpot` | Thumbnail | <https://join789jackpots1.com/?code=XYU46A1ZQ2F&t=1795056814> |
| 6 | Cash Rummy | `Cash Rummy` | Thumbnail | <https://www.cashrummy777.com/?code=469ACTCWVTF&t=1795056991> |
| 7 | ABC Rummy | `ABC Rummy` | Thumbnail | <https://www.abcrummy3.com/?code=WUKW7FFB6R7&t=1795056901> |
| 8 | Bingo 101 | `Bingo 101` | Thumbnail | <https://bingo101cc.com/?code=3WFMNGA5D3C&t=1795056928> |
| 9 | Boss Rummy | `Boss-Rummy` | File | <https://www.bossrummyjj.com/?code=9HFVP1WZAGU&t=1795056957> |
| 10 | Club INR | `Club INR` | Thumbnail | <https://clubinrvip1.one/?code=9VCEB2DNCYP&t=1795057015> |
| 11 | Game Rummy | `Game Rummy` | Thumbnail | <https://gamerummyn.com/?code=Q6WC8KD1LZH&t=1795064623> |
| 12 | Gogo Rummy | `Gogo Rummy` | Thumbnail | <https://www.rummywithgogo.com/?code=6FQPLYS3HKS&t=1795057926> |
| 13 | Hi Rummy | `Hi Rummy` | File | <https://joinhirummy.net/?code=SERCT7JY2NM&t=1795062668> |
| 14 | Hindi 777 | `Hindi777` | Thumbnail | <https://www.hindi777agent1.com/?code=LBSTZZV8ULD&t=1795057988> |
| 15 | IND Club | `Ind Club` | File | <https://indclublll.com/?code=B1GXR1RHTU8&t=1795062789> |
| 16 | IND Rummy | `Ind Rummy` | File | <https://slots-win.com/?code=YME93JHLEGG&t=1795062828> |
| 17 | IND Slots | `Ind Slots` | Thumbnail | <https://www.indslotsofficial.in/?code=T2QMKM5XQZH&t=1795058014> |
| 18 | INR Rummy | `INR-Rummy` | Thumbnail | <https://inrrummy1.one/?code=JMQU7RZ6G95&t=1795058042> |
| 19 | Jaiho 777 | `Jaiho 777` | Thumbnail | <https://jaiho77791.com/?code=98XZGUZTKLT&t=1795058078> |
| 20 | Jaiho Arcade | `Jaiho Arcade` | File | <https://jaihoreferral8.com/?code=UFTWZBAWL5Q&t=1795062883> |
| 21 | Jaiho Rummy | `Jaiho Rummy` | Thumbnail | <https://jaihoclud.com/?code=3NPRFXP2FR2&t=1795058375> |
| 22 | Jaiho Slot | `Jaiho Slot` | Thumbnail | <https://mb9w2m1t.gojaiho.com/?code=BNW9D99FLKD&t=1795062925> |
| 23 | Jaiho Spin | `Jaiho Spin` | Thumbnail | <https://rummyzip9.com/?code=416UJGRDPU9&t=1795062960> |
| 24 | Jaiho Win | `Jaiho Win` | Thumbnail | <https://www.jaihowin9.com/?code=XZD8JZ6ALB1&t=1795064743> |
| 25 | Jaiho 91 | `Jaiho91` | Thumbnail | <https://91jaihozone.com/?code=C42EZ8NAEF6&t=1795058149> |
| 26 | Joy Rummy | `Joy-Rummy` | Thumbnail | <https://www.joyrummyplus.com/?code=J5KXVJP4RUC&t=1795059124> |
| 27 | Love Rummy | `Love Rummy` | Thumbnail | <https://www.loverummy8.com/?code=GA14A3TDDFM&t=1795059070> |
| 28 | Maha Games | `Maha Games` | File | <https://mahagames-a.com/?code=J249LQ77X4K&t=1795059035> |
| 29 | Max Rummy | `Max rummy` | Thumbnail | <https://www.maxrummy10.com/?code=XVFKHJCGA5Y&t=1795064852> |
| 30 | MBM Bet | `MBM Bet` | Thumbnail | <https://www.mbmbet14.com/?code=UPH4U61SK1P&t=1795064943> |
| 31 | Neta VIP | `Neta Vip` | Thumbnail | <https://neta8.vip/?code=DR0X7RMEFPY&t=1795060140> |
| 32 | OK Rummy | `Ok Rummy` | Thumbnail | <https://www.okrummy39.com/?code=H2GNRV1NLXN&t=1795059858> |
| 33 | Rumble Rummy | `Rumble Rummy` | Thumbnail | <https://www.rumblerummy1.vip/?code=82M7RFPYJDG&t=1795060016> |
| 34 | Rummy 91 | `Rummy 91` | File | <https://www.rummy91uu.com/?code=2MCNAH7SCQZ&t=1795060168> |
| 35 | Rummy Zip | `Rummy Zip` | Thumbnail | <https://rummyzip9.com/?code=416UJGRDPU9&t=1795058224> |
| 36 | Rummy 77 | `Rummy77` | Thumbnail | <https://mahagames-a.com/?code=J249LQ77X4K&t=1795059035> |
| 37 | Rummy 888 | `Rummy888` | Thumbnail | <https://rummy888vip31.com/?code=CX9JV69XWBR&t=1795060110> |
| 38 | Rummy Ludo | `Rummy ludo` | Thumbnail | <https://rummyludo6.download/?code=FT88E4VEJQ6&t=1795063266> |
| 39 | Saga Slots | `Saga Slots` | Thumbnail | <https://www.sagaslots55.com/?code=0Y7MSAN4T4Y&t=1795059918> |
| 40 | Share Slots | `Share Slots` | File | <https://share377.com/?code=GFVSM3YXJJR&t=1795063358> |
| 41 | Slot Spin | `Slot Spin` | Thumbnail | <https://www.slotsspini.com/?code=XJBN9XTDKBN&t=1795063498> |
| 42 | Slots Winner | `Slots Winner` | Thumbnail | <https://slotswinnere.com/?code=PGVRT5NLZ2L&t=1795059988> |
| 43 | Spin 101 | `Spin 101` | Thumbnail | <https://spin101-e.net/?code=Z9BC97JZ451&t=1795059767> |
| 44 | Spin 777 | `Spin 777` | File | <https://spin777ii.com/?code=33ENS637N76&t=1795059351> |
| 45 | Spin Crush | `Spin Crush` | Thumbnail | <https://spincrush71.com/?code=UVGLZTD4YFN&t=1795059885> |
| 46 | Spin Gold | `Spin Gold` | File | <https://spingold4.com/?code=S9VRMMB2DXN&t=1795059956> |
| 47 | Spin Rummy | `Spin rummy` | Thumbnail | <https://spinrummy.now/?code=R3JHN23HLWH&t=1795060041> |
| 48 | Spin Winner | `Spin Winner` | File | <https://asspinwinner.com/?code=1FWMLYZJ7AX&t=1795060071> |
| 49 | Top Rummy | `Top Rummy` | Thumbnail | <https://spinrummy.now/?code=R3JHN23HLWH&t=1795059728> |
| 50 | Yono 777 | `Yono 777` | Thumbnail | <https://yono777register2027.com/?code=F9MEN3QJN57&t=1795059604> |
| 51 | Yono Arcade | `Yono Arcade` | File | <https://yonoreferral1.com/?code=8J0EL9QRUS7&t=1795063653> |
| 52 | Yono Games | `Yono Games` | Shared file | <https://youonogamelotto.com/?code=LHSN3NARHU5&t=1795059508> |
| 53 | Yono Rummy | `Yono Rummy` | File | <https://yonorummy065.com/?code=DAARJX9WDGJ&t=1795059464> |
| 54 | Yono Slots | `Yono Slots` | File | <https://www.yonoslotst.com/?code=KU8KBPX5EZB&t=1795059432> |
| 55 | Yono VIP | `Yono Vip` | Thumbnail | <https://uonovipfast.com/?code=BHG2M4ZP59X&t=1795059387> |
| 56 | Jeet Spin | `Jeet Spin` | Thumbnail | <https://www.jeetspin11.com/?code=F7RNDRLC4DT&t=1795063082> |
| 57 | Win Rummy | `Winrummy` | Thumbnail | <https://www.winrummy42.com/?code=8JT6JT4NEJE&t=1795063538> |
| 58 | Money Rummy | `Moneyrummy` | Thumbnail | <https://moneyrummyr.com/?code=T1XSJGTWH8G&t=1796931030> |
| 59 | Rush Gala | `Rush-Gala` | File | <https://rushgala.net/?code=MBZC94HL7CK&t=1796930969> |
| 60 | Yes Spin | `Yes Spin` | Thumbnail | <https://www.dhanwingames.com/?code=47TRK5Q6ERQ&t=1796930882> |
| 61 | Spin Dost | `Spindost` | File | <https://spindostbonus.click/?code=HVSUTJWWXLJ&t=1796930770> |

## 11. References

- [Google Search Central · Site names](https://developers.google.com/search/docs/appearance/site-names) and [canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google Search Central · Qualifying outbound links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links)
- [Open Graph protocol](https://ogp.me/) and [Schema.org ItemList](https://schema.org/ItemList)
- [Google Search Central · Structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [article markup](https://developers.google.com/search/docs/appearance/structured-data/article) and [breadcrumbs](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)
- [Google Search Central · Generative AI guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and [search documentation updates](https://developers.google.com/search/updates)
- [OpenAI · Crawler controls](https://developers.openai.com/api/docs/bots) and [web.dev · Web Vitals](https://web.dev/articles/vitals)
