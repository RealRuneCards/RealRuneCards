// Regression tests: UK ordinal dates and ban-list extraction edge cases.
// Run: node tools/news-updater/test-dates.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ordinal, fmtLong, ordinalizeText } from "./dates.mjs";
import { banChanges } from "./facts.mjs";
import { FORMATS } from "./sources.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
let count = 0;
const ok = name => { count++; console.log("ok -", name); };

const expected = { 1: "1st", 2: "2nd", 3: "3rd", 4: "4th", 10: "10th", 11: "11th", 12: "12th", 13: "13th", 21: "21st", 22: "22nd", 23: "23rd", 24: "24th", 30: "30th", 31: "31st" };
for (const [n, s] of Object.entries(expected)) assert.equal(ordinal(Number(n)), s);
ok("ordinal suffixes, including 11th/12th/13th");

assert.equal(fmtLong("2026-12-01"), "1st December 2026");
assert.equal(fmtLong("2026-11-22"), "22nd November 2026");
assert.equal(fmtLong("2026-10-13"), "13th October 2026");
assert.equal(fmtLong("2027-01-31"), "31st January 2027");
ok("fmtLong gives UK ordinal dates");

// The browser renderer must give the same text.
const newsJs = readFileSync(path.join(ROOT, "news", "news.js"), "utf8");
const siteFmt = new Function(`${newsJs.slice(newsJs.indexOf("var MONTH_NAMES"), newsJs.indexOf("function today"))}; return fmt;`)();
for (let d = new Date("2026-01-01T12:00:00Z"); d.getUTCFullYear() === 2026; d.setUTCDate(d.getUTCDate() + 1)) {
  const iso = d.toISOString().slice(0, 10);
  assert.equal(siteFmt(iso), fmtLong(iso), iso);
}
ok("news.js fmt() matches dates.mjs for every day of a year");

assert.equal(ordinalizeText("banned from 23 November"), "banned from 23rd November");
assert.equal(ordinalizeText("From Tuesday 1 December 2026, prizes"), "From Tuesday 1st December 2026, prizes");
assert.equal(ordinalizeText("Minneapolis, US, 9–10 January · Zagreb, 13–14 March"), "Minneapolis, US, 9th–10th January · Zagreb, 13th–14th March");
assert.equal(ordinalizeText("(10 April to 23 May 2027)"), "(10th April to 23rd May 2027)");
assert.equal(ordinalizeText("1st December 2026 and 22nd November"), "1st December 2026 and 22nd November");
assert.equal(ordinalizeText("14 Magic Spotlight Series events, $50,000 prize pool, 2026–27 season, Top 8, 2026-12-01"), "14 Magic Spotlight Series events, $50,000 prize pool, 2026–27 season, Top 8, 2026-12-01");
ok("ordinalizeText handles prose dates and ranges and leaves other numbers alone");

// Wizards-style B&R layout: format paragraphs, then "<Card> is banned." lines, then rationale prose.
const br = `
<p>Pioneer</p><p>Wildgrowth Example is banned.</p>
<p>Timeless</p><p>Example Tutor is restricted.</p>
<p>Competitive Brawl</p><p>Minsc &amp; Boo, Timeless Heroes is banned as a commander.</p>
<h2>Standard</h2>
<p>Part of the goal of banning Badgermole Cub and Stormchaser&#39;s Talent in August was to slow the format down.</p>`;
const changes = banChanges(br, FORMATS.magic);
assert.deepEqual(changes.map(c => `${c.name}|${c.action}|${c.scope}`), [
  "Wildgrowth Example|banned|in Pioneer",
  "Example Tutor|restricted|in Timeless",
  "Minsc & Boo, Timeless Heroes|banned|in Competitive Brawl, as a commander"
]);
ok("format words inside card names and past bans in rationale prose are not read as changes");

// Prose-only announcements (Lorcana style) still work.
const prose = `<p>Today the team chose to ban Example Book from Core Constructed play.</p>`;
assert.deepEqual(banChanges(prose, FORMATS.lorcana).map(c => `${c.name}|${c.scope}`), ["Example Book|in Core Constructed"]);
ok("prose-only ban announcements are still read");

console.log(`${count} date and extraction tests passed`);
