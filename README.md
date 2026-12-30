# Yono Bhai Play

Static website for `https://yonobhaiplay.com`: a two-column directory of 61 platforms, six gameplay guides and five tambola guides for home games. The build produces plain HTML, CSS, JavaScript and images. There is no database, PHP or server process.

## Before you launch

1. **Get legal advice for India.** The site uses the `en-IN` locale and links to gaming platforms with referral codes. India's [Promotion and Regulation of Online Gaming Act, 2025](https://legislations.in/central/2025/the-promotion-and-regulation-of-online-gaming-act-2025) bans advertising that directly or indirectly promotes online money games (section 6). Section 9 sets a penalty of up to two years in prison, a fine of up to ₹50 lakh, or both. If any listed platform takes stakes, this could apply to you.
2. **Decide on referral links.** To publish the guides and directory with no outgoing links, set `referralsEnabled` to `false` in `src/data/site.json` and rebuild.
3. **Review the eight held links** (see below).
4. **Create the mailbox `contact@yonobhaiplay.com`**, or a forwarder, and send it a test message. The About page shows this address. To change it or the publisher name, edit `src/data/site.json` and rebuild.

## Install and run

Needs Node.js 20 or later.

| Command | What it does |
|---|---|
| `npm install` | Installs dependencies |
| `npm run dev` | Builds, serves at <http://localhost:4173/> and rebuilds when `src/` changes |
| `npm run build` | Builds and validates `dist/`, the public site |
| `npm run preview` | Serves `dist/` at <http://localhost:4173/> |
| `npm run build:preview` | Builds `dist-preview/` with all 61 links live and `noindex` on every page. For private review only |
| `npm test` | Runs the browser tests on `dist/`. First time: `npx playwright install chromium --only-shell` |
| `npm run logos` | Lists which file each logo came from, then rebuilds |
| `npm run share` | Redraws the social share images. Name keys to draw only those: `npm run share -- tambola` |

## Settings: `src/data/site.json`

| Field | Meaning |
|---|---|
| `referralsEnabled` | `false` removes every outgoing referral link |
| `holdUnresolved` | `true` keeps listings marked `hold` guide-only. `false` publishes all 61 links |
| `contactEmail` | Shown on the About page for corrections |
| `publisher` | `{ "name": "…", "url": "…" }`. Adds the name to the About page and an Organization to the schema |
| `contentUpdated` | Date shown on guides and used in the sitemap. Change it only when the content really changes. A page with its own `updated` date uses that instead |

## The tambola guides: `src/content/tambola.mjs`

Five pages for free home games, with a number caller, a practice round and a printable ticket PDF (`src/assets/downloads/`). Set `published` to the day they go live. They must not link to platform listings or downloads; `npm run build` checks this.

## The platform register: `src/data/platforms.json`

One row per listing. `id` and `slug` should never change. `order` controls the display order. `referralUrl` is published exactly as written, and the build stops if a URL is malformed. `npm run build` also compares every row with the table in the plan, so change both when a link changes.

Eight listings are on hold because the plan asks for a decision before they go public:

| Listing | Question |
|---|---|
| Jaiho Spin | Same domain and code as Rummy Zip |
| Rummy 77 | Same URL as Maha Games |
| Top Rummy | Same domain and code as Spin Rummy |
| IND Rummy, Jaiho Rummy, Yono Games, Yono VIP, Yes Spin | Domain does not clearly match the name |

To release one, set its `review` to `{"state":"approved","reason":null,"checked":"YYYY-MM-DD"}` and rebuild.

## Deploy with aaPanel and nginx

1. Run `npm run build` and zip the **contents** of `dist/`, so `index.html` is at the top of the zip.
2. In aaPanel, open **Website → Add site**. Enter `yonobhaiplay.com` and `www.yonobhaiplay.com`. Choose **Static** for PHP and no database.
3. Open **Files**, go to `/www/wwwroot/yonobhaiplay.com`, remove aaPanel's sample `index.html` and `404.html`, then upload and extract the zip.
4. Point the domain's DNS at the server, and add the MX records your email provider gives you so the contact address works. Then issue a certificate for both names under **SSL → Let's Encrypt**.
5. Open the site's **Config** tab. Copy in the redirects, headers, cache and 404 rules from `deploy/nginx.conf.example`. Keep the certificate paths aaPanel wrote. Do not leave a second redirect switched on in the panel.
6. Save. aaPanel tests the config before reloading nginx. You can also run `nginx -t`.
7. Check the result:

```bash
curl -I http://www.yonobhaiplay.com/about/   # one 301 to https://yonobhaiplay.com/about/
curl -I https://yonobhaiplay.com/            # 200, with Content-Security-Policy
curl -I https://yonobhaiplay.com/nope/       # 404
```

8. Submit `https://yonobhaiplay.com/sitemap.xml` in Google Search Console.

To update the site, rebuild and replace the files.

## Analytics

Google Tag Manager (`gtmId` in `src/data/site.json`) loads on every page. Remove the value and rebuild to switch it off; the Privacy section on the About page changes with it. The Content-Security-Policy in `deploy/nginx.conf.example` allows Tag Manager and Google Analytics only. Another tag, or a Custom HTML tag, needs its own entry there.

The page also raises its own events (`directory_view`, `filter_select`, `guide_open`, `practice_answer`, `practice_complete`, `download_preview`, `referral_click`) as a local `ybp:track` browser event. They are not sent to Google unless you connect them:

```js
document.addEventListener('ybp:track', e => { /* e.detail.event, … */ })
```

## IndexNow

The build writes the key file (`indexNowKey` in `src/data/site.json`) to the site root. After each upload, tell Bing and the other IndexNow search engines:

```
npm run indexnow
```

It first checks that the site and the key file are live, then sends every address in the sitemap. `npm run indexnow -- --check` checks without sending.

## Folders

- `src/`: content, data, templates, styles and script
- `src/assets/images/`: full-size artwork; the build makes the small WebP copies
- `scripts/`: preview server, validator, browser tests and share images
- `deploy/`: nginx example
- `WEBP YONO LOGO/`: original logos. The build only reads them
- `dist/`: the finished site
