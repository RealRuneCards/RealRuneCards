// Regression tests: source coverage (release posts, Pokémon press site, Konami EU news tiles, robots crawl-delay).
// Synthetic snippets only; no publisher text is stored here. Run: node tools/news-updater/test-coverage.mjs
import assert from "node:assert/strict";
import { statedReleaseDate } from "./facts.mjs";
import { parseGamespress, parseTiles, parseRobots, classify, buildItem, validItem } from "./update-news.mjs";
import { SOURCES } from "./sources.mjs";

let count = 0;
const ok = name => { count++; console.log("ok -", name); };

assert.equal(statedReleaseDate("The Example Expansion Arrives February 6, 2027"), "2027-02-06");
assert.equal(statedReleaseDate("available at participating retailers beginning Saturday, Feb. 6, 2027"), "2027-02-06");
assert.equal(statedReleaseDate("Release Date: 28 January 2027"), "2027-01-28");
assert.equal(statedReleaseDate("The set releases on April 9, 2027, and is available for preorder now"), "2027-04-09");
assert.equal(statedReleaseDate("Example Set Emerges April 2027"), "");
assert.equal(statedReleaseDate("Players met on November 6, 2026 in Stuttgart"), "");
ok("release dates are read only when stated next to a release verb, with a full date");

assert.equal(classify("The Example Expansion Arrives February 6, 2027"), "release");
assert.equal(classify("Structure Deck: Example Force"), "release");
assert.equal(classify("Banned and Restricted Announcement"), "banlist");
assert.equal(classify("Debut gameplay trailer for an example video game"), null);
assert.equal(classify("Example Pokémon GO event"), null);
assert.equal(classify("Secret Lair drop arrives December 9, 2026"), null);
ok("classification adds releases and keeps video games, Pokémon GO and Secret Lair out");

const a = { url: "https://press.pokemon.com/en/releases/Example-Expansion", title: "MEDIA ALERT: Example Expansion Coming Soon", description: "",
  published: "2026-11-19", publishedAt: "", html: "<p>The expansion will be available beginning Saturday, Feb. 6, 2027, at participating retailers.</p>" };
const built = buildItem("pokemon", "release", a);
assert.ok(built.item, JSON.stringify(built));
assert.equal(built.item.effective, "2027-02-06");
assert.equal(built.item.type, "release");
assert.equal(built.item.title, "Pokémon TCG release, 6th February 2027: Example Expansion Coming Soon");
const long = buildItem("pokemon", "release", { ...a, title: "MEDIA ALERT: Example Pokémon to Debut in New Pokémon Trading Card Game: Example—Long Name Expansion Coming Soon" });
assert.ok(long.item.title.endsWith("…") && !/\s…$/.test(long.item.title) && long.item.title.length < 140, long.item.title);
assert.ok(validItem(built.item));
assert.deepEqual(buildItem("pokemon", "release", { ...a, html: "<p>More details soon.</p>", title: "Example Expansion Coming Soon" }), { skip: "skipped:no-release-date-stated" });
assert.deepEqual(buildItem("pokemon", "release", { ...a, html: "<p>It was released on March 1, 2020.</p>" }), { skip: "skipped:release-date-out-of-range" });
ok("release posts need a stated, plausible release date and use UK ordinal dates");

const press = `<div class="newsItem media rank-0"><div class="media-body"><span class="date">11/19/2026 6:00 AM</span>
  <div class="headline"><a href="/en/releases/Example-TCG-Expansion">MEDIA ALERT: Example Pok&#233;mon Trading Card Game Expansion</a></div></div></div>
  <div class="newsItem media rank-0"><div class="media-body"><span class="date">1/3/2027 8:00 AM</span>
  <div class="headline"><a href="/en/releases/Example-Parade">Example parade appearance</a></div></div></div>`;
assert.deepEqual(parseGamespress(press, "https://press.pokemon.com/en").map(c => [c.url, c.published, c.title]), [
  ["https://press.pokemon.com/en/releases/Example-TCG-Expansion/", "2026-11-19", "MEDIA ALERT: Example Pokémon Trading Card Game Expansion"],
  ["https://press.pokemon.com/en/releases/Example-Parade/", "2027-01-03", "Example parade appearance"]
]);
const pokemonPress = SOURCES.find(s => s.id === "pokemon-press");
assert.ok(pokemonPress.require.test("Example Pokémon Trading Card Game Expansion") && !pokemonPress.require.test("Example parade appearance"));
ok("Pokémon press list gives dated items, and only TCG / Play! Pokémon items pass");

const eu = SOURCES.find(s => s.id === "yugioh-eu-news");
const tiles = `<nav><a href="/eu/learn-to-play/">Learn</a></nav>
  <article id="post-1" class="news-tile"><a class="news-tile__link" href="/eu/example-promotion/"><p class="news-tile__date"> 19 November 2026 </p><h2 class="news-tile__heading"> Example Promotion! </h2></a></article>`;
assert.deepEqual(parseTiles(tiles, eu).map(c => [c.url, c.published, c.title]), [["https://www.yugioh-card.com/eu/example-promotion/", "2026-11-19", "Example Promotion!"]]);
ok("Konami EU news: only dated news tiles are followed, never menu links");

const robots = parseRobots("User-agent: *\nCrawl-Delay: 5\nDisallow: /Files/File\n");
assert.equal(robots.crawlDelay, 5);
assert.deepEqual(robots.map(r => r.path), ["/Files/File"]);
ok("robots.txt Crawl-delay is honoured");

console.log(`${count} coverage tests passed`);
