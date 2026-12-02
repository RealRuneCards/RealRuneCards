# Player News updater

Runs on GitHub Actions (`.github/workflows/player-news.yml`) every 6 hours, on demand
(Actions tab → "Player News updater" → Run workflow), and whenever this folder changes.

What it does:

1. Reads official publisher sources listed in `sources.mjs`: Magic (Wizards sitemap), Disney Lorcana
   (WordPress API), Riftbound (sitemap), Yu-Gi-Oh! (Konami EU news tiles, the NA news page and the
   Forbidden & Limited list) and Pokémon (press.pokemon.com, The Pokémon Company International's
   press site; TCG and Play! Pokémon items only).
2. Keeps ban list, rules update, event and set/product release announcements published in the last
   30 days. Release posts need a full release date stated on the official page. Video games, Pokémon GO,
   TCG Live/Pocket, Secret Lair and similar are left out.
3. Writes an original, fact-only summary (publisher, headline, dates, formats, venue when the
   official page gives it as structured data). No publisher text or images are copied; each post
   uses a Real Rune Cards graphic from `/news-media/` and links to the official source.
4. Skips anything it can't summarise faithfully (no date, unclear category, not an official host).
   Official posts that are in scope but need a person (rules changes, tournament results, releases
   without a stated date) are listed under "Needs a hand-written post" in the run summary; add them to
   `editorial-posts.json` after checking the official page, then run `node tools/news-updater/add-editorial.mjs`.
5. De-duplicates by canonical source URL, item id and title (`news/news-state.json` remembers what was seen).
6. Rebuilds the static "Article archive" list on `news/index.html` and `sitemap.xml` / `robots.txt`.
7. Commits the changes to `main`; GitHub Pages republishes the site.

Respectful access: obeys robots.txt (including Crawl-delay), waits between requests, caps fetches per
run, and never works around bot challenges. pokemon.com challenges automated clients, so it is still
probed and reported as `access-restricted`; Pokémon news is collected from press.pokemon.com instead.
Items that appear only on pokemon.com (e.g. monthly product round-ups) still need a hand-written post.

Dates: every date a reader sees (cards, article pages, archive, run summary) is UK English with an
ordinal, e.g. "1st December 2026", from `dates.mjs` (and the matching `fmt()` in `news/news.js`).
Feed fields, `<time datetime>`, JSON-LD and the sitemap stay ISO `YYYY-MM-DD`.
Tests: `test-order.mjs`, `test-dates.mjs` and `test-coverage.mjs` in this folder (all run in the workflow).

Local test (no files written): `node tools/news-updater/update-news.mjs --dry-run`

No secrets, tokens or API keys are needed or stored.
