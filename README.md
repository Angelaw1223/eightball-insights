# EightBall Insights

A simple, accessible eight-ball pool analytics website built by Angela Wan, Lucinda Shi, and Cynthia Wang for Northwestern University’s **Sports, Technology, and Learning** course.

**Research question:** How can interactive data visualizations make professional eight ball performance easier to understand and compare?

## Run locally

Requires Node.js 22 LTS or newer (Node 22 recommended) and npm.

```sh
npm install
npm run dev
```

Open the URL printed by Vite, normally http://127.0.0.1:5173/.

```sh
npm test        # meaningful analytics and dataset validation tests
npm run build  # TypeScript checks and production build
npm run preview
```

Runtime features need no API, account, backend, external fonts, or remote images. Once dependencies are installed, the locally served application works without an internet connection. Source links require internet access. This is not an installable offline PWA; the development or preview server must be running for local use.

## Implemented features

- Overview with original CSS billiards artwork, feature links, and live dataset preview.
- Searchable directory for Efren Reyes, Francisco Sánchez Ruiz, Shane Van Boening, Joshua Filler, and Albin Ouschan.
- Five profiles with sample statistics, wins/losses chart, cumulative win trend when there are enough observations, tournament summaries, and match records.
- Two-player comparison with native selectors, swap control, percentage chart, numeric comparison table, calculated observations, tournament records, and direct head-to-head meetings when available. Selecting the same player twice is disabled.
- Tournament and year filters, featured-player results chart, numeric equivalent, verified placements when known, and linked match sources.
- Separate Verified Data and Demo Data modes. Verified mode is the first-visit default; the selection is saved locally when storage is available.
- Data methodology, project context, and accessibility page.
- Responsive desktop, tablet, and mobile layouts, keyboard controls, skip link, focus indicators, chart tables, explicit win/loss text, and reduced motion support.

## Data provenance and limitations

**Verified dataset: two finals only.** It is deliberately limited and selectively sampled. It is not a complete event history, a career dataset, or a representative estimate of player ability. A 100% win rate from one recorded final means one win in one record, not a 100% career win rate.

1. **2023 WPA World 8-Ball Championship final, October 22, Klagenfurt, Austria:** Shane Van Boening 10–7 Sanjin Pehlivanović. [Official WPA report](https://wpapool.com/van-boening-and-centeno-shine-as-new-world-champions/).
2. **2024 Yalin WPA World 8-Ball Championship final, September 8, Hamilton, New Zealand:** Joshua Filler 10–8 Jui-An Hsu. [Official WPA report](https://wpapool.com/filler-amit-triumph-as-world-8-ball-and-world-9-ball-champions/).
3. Player nationalities and championship context: [WPA World Champions](https://wpapool.com/world-champions/). Nationality codes PHI, ESP, USA, GER, and AUT are expanded in the interface.

Sources were manually reviewed on December 6, 2026. Both reports mention several disciplines; **only their men’s eight-ball finals** are transcribed. Nine-ball and ten-ball statistics are excluded. Each verified match stores its own source URL, discipline, tournament, and data type. The two champions’ final placements are verified; other placements and participation are not inferred. Reyes, Sánchez Ruiz, and Ouschan have no verified match records in this sample, even though their biographies reference sourced titles.

**Demo dataset:** 30 synthetic round-robin matches, 12 appearances per featured player, across three explicitly fictional events: Demo Invitational (2024), Demo Masters (2025), and Demo Open (2026). All demo match outcomes, scores, dates, meetings, and events are invented for interface demonstration. They did not occur. Real identities and sourced biographies remain unchanged. Demo mode is marked by a persistent banner, dataset selector, and badges on content. The two datasets are never combined.

Player portraits are original initials-based placeholders. No shot accuracy, shot-level measurements, predictions, rankings, full career statistics, fabricated research findings, or usability test outcomes are presented.

## Calculations

All displayed performance figures are computed from selected match records in `src/lib/analytics.ts`.

- **Match win percentage:** wins / recorded matches × 100.
- **Rack win percentage:** racks won / racks played × 100; only matches with both rack scores are included. Counts and denominators are provided.
- **Head to head:** direct meetings between the selected players, with wins for each.
- **Tournament performance:** the same metrics, restricted to each event.
- **Performance trend:** cumulative match win percentage in chronological order. It is not a prediction or an opponent-adjusted rating.
- **Event appearances:** number of distinct event IDs in the player’s match sample.

No matches or no scored racks produce unavailable percentages, rather than misleading zeros. Match validation rejects inconsistent winners, negative or fractional scores, one-sided missing scores, identical opponents, invalid dates, non-eight-ball records, and verified records without HTTPS sources. Startup also checks duplicate match IDs and tournament/data-mode consistency.

## Project structure

```text
src/
  App.tsx                  Navigation, dataset mode, validation
  components/UI.tsx        Shared cards, selectors, badges, match table
  components/Charts.tsx    Recharts visualizations and motion preference
  pages/Home.tsx           Landing page and dataset preview
  pages/Players.tsx        Directory and five profiles
  pages/Compare.tsx        Interactive comparison
  pages/Tournaments.tsx    Filtered results and event charts
  pages/About.tsx          Sources, methods, accessibility, academic context
  data/index.ts            Typed local players, tournaments, match data
  lib/analytics.ts         Reusable calculations and validation
  lib/analytics.test.ts    Analytics and data integrity tests
  types/index.ts           Shared TypeScript interfaces
  styles.css               Tailwind entry and responsive design
.github/workflows/deploy.yml  Test, build, and GitHub Pages deployment
```

React + TypeScript, Vite, Tailwind CSS, Recharts, and Lucide React. Hash-based routes and relative asset paths support GitHub Pages project URLs and direct refreshes without server rewrites. Minor dataset preference uses local storage with an in-memory fallback.

## 60–90 second presentation script

1. **0–10 sec:** Overview: explain the purpose and three features.
2. **10–20 sec:** Select **Demo Data** in the header. Point out that the scores are illustrative.
3. **20–30 sec:** Open **Players**, then **Shane Van Boening → View Profile**. Show the computed statistics, chart, numeric values, and match records.
4. **30–55 sec:** Open **Compare**. Default is Efren Reyes vs. Shane Van Boening. Change a selector to Joshua Filler and show the chart, observations, and head-to-head record update. Use **Swap players** if desired.
5. **55–70 sec:** Open **Tournaments**, filter a year or event, and show chart/table results.
6. **70–90 sec:** Switch to **Verified Data**, show the two linked official finals and limited sample notice. Open **About, sources & accessibility**, and show keyboard focus or a chart’s numeric equivalent.

Before recording, select Demo Data if a previous session saved Verified Data. No live API or network fetch is required for the demonstration.

## Deployment

The GitHub Actions workflow runs tests and builds on every push to `main`, then publishes `dist/` to GitHub Pages. Repository Settings → Pages must use **GitHub Actions** as its build source. Public Pages hosting uses a public GitHub repository. Local use does not depend on deployment.

## Future ideas

Expand the verified archive with manually reviewed official eight-ball records; add source revision snapshots, opponent-strength context, and broader assistive-technology testing. Planned usability sessions with three to five volunteers have not yet been conducted. No prediction model is implemented.
