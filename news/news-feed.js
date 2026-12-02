/* ===== REAL RUNE CARDS SHARED NEWS FEED =====
 One file feeds the homepage section and news/index.html.
 It is a .js file (not .json) so the pages also work when opened straight from disk.
 Hand-written items (no "auto" flag) are never changed by the generator.
 Items with "auto": true are added by tools/news-updater (GitHub Actions, every 6 hours):
 fact-only original summaries of official ban list, rules and event announcements.

 Item fields:
  id, game (magic | lorcana | riftbound | pokemon), type (rules | banlist | release | event | teaser),
  status (teased | confirmed | announced | effective | released),
  title, summary (original plain-English wording, never copied from the publisher),
  url (on-site article: news/<game>/<slug>/index.html),
  format, region, location?, announced, effective, updated (YYYY-MM-DD), auto?,
  source { kind: "article" | "social", name, url (exact official page), platform?, account? },
  media? { type: "image", src: "news-media/...", alt, rights: "store-owned" | "permission", credit?, permissionRef? }
         | { type: "youtube", id, channel, title }
  reviewed { by, on }  (required: unreviewed items are not shown)
*/
window.RRC_NEWS_FEED = {
  "schema_version": "2",
  "generated": "2026-12-02",
  "items": [
    {
      "id": "magic-banned-and-restricted-november-30-2026",
      "game": "magic",
      "type": "banlist",
      "status": "announced",
      "url": "news/magic/banned-and-restricted-november-30-2026/index.html",
      "announced": "2026-11-30",
      "announced_at": "2026-11-30T15:00:00.000Z",
      "added_at": "2026-12-01T02:02:34.167Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Magic: The Gathering (Wizards of the Coast)",
        "url": "https://magic.wizards.com/en/news/announcements/banned-and-restricted-november-30-2026/",
        "headline": "Banned and Restricted Announcement – November 30, 2026"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-magic.svg",
        "alt": "Real Rune Cards Magic news graphic",
        "rights": "store-owned"
      },
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source; corrected 2nd December 2026)",
        "on": "2026-12-02"
      },
      "title": "Magic: four Pioneer bans, two Modern bans and Vampiric Tutor restricted in Timeless, from 30th November 2026",
      "summary": "From 30th November 2026: in Pioneer, Wildgrowth Walker, Badgermole Cub, Academic Dispute and Monstrous Rage are banned and Amalia Benavides Aguirre is unbanned. In Modern, Basking Broodscale and Malevolent Rumble are banned. Vampiric Tutor is restricted in Timeless, Minsc & Boo, Timeless Heroes is banned as a commander in Competitive Brawl, and Summitfest Closing Ceremony is rebalanced in Alchemy. Standard, Legacy, Vintage, Pauper, Historic and Brawl are unchanged. The next announcement is due in early 2027.",
      "format": "Pioneer; Modern; Timeless; Competitive Brawl; Alchemy",
      "details": [
        {
          "heading": "Banned in Pioneer",
          "items": [
            "Wildgrowth Walker",
            "Badgermole Cub",
            "Academic Dispute",
            "Monstrous Rage"
          ]
        },
        {
          "heading": "No longer banned in Pioneer",
          "items": [
            "Amalia Benavides Aguirre"
          ]
        },
        {
          "heading": "Banned in Modern",
          "items": [
            "Basking Broodscale",
            "Malevolent Rumble"
          ]
        },
        {
          "heading": "Restricted in Timeless",
          "items": [
            "Vampiric Tutor"
          ]
        },
        {
          "heading": "Banned as a commander in Competitive Brawl",
          "items": [
            "Minsc & Boo, Timeless Heroes"
          ]
        },
        {
          "heading": "Rebalanced in Alchemy (MTG Arena)",
          "items": [
            "Summitfest Closing Ceremony"
          ]
        },
        {
          "heading": "No changes",
          "items": [
            "Standard",
            "Legacy",
            "Vintage",
            "Pauper",
            "Historic",
            "Brawl"
          ]
        }
      ],
      "effective": "2026-11-30"
    },
    {
      "id": "riftbound-regional-championship-na-rules-update",
      "game": "riftbound",
      "type": "rules",
      "status": "announced",
      "title": "Riftbound: no note-taking at decklist review and stricter late-decklist penalties for RC Las Vegas",
      "summary": "For the North American Regional Championship in Las Vegas only, players may no longer write notes while looking at an opponent's decklist, in the review period or between games. Decklists must be registered by Wednesday 9th December 2026, 11:59 pm PST: 1 to 10 minutes late is a game loss, later is a match loss, and a list sent after round 1, more than 8 hours late or after metagame data is published means disqualification. Riot also confirmed you may concede a game you are certain to lose, but not one that would otherwise end in a draw on time.",
      "url": "news/riftbound/regional-championship-na-rules-update/index.html",
      "location": "Regional Championship Las Vegas (North America)",
      "announced": "2026-11-23",
      "added_at": "2026-12-02T12:55:30.710Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Riftbound (Riot Games)",
        "url": "https://playriftbound.com/en-us/news/organizedplay/regional-championship-na-rules-update/",
        "headline": "Regional Championship NA Rules Update"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-riftbound.svg",
        "alt": "Real Rune Cards Riftbound news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Policy change: decklist review",
          "items": [
            "No written notes while viewing an opponent's decklist, in the initial review period or between games (sideboarding)"
          ]
        },
        {
          "heading": "Policy change: decklist deadline and penalties",
          "items": [
            "Deadline: Wednesday 9th December 2026, 11:59 pm PST",
            "1 to 10 minutes late: game loss",
            "Later, but before round 1, within 8 hours of the deadline and before metagame data is published: match loss",
            "After round 1, more than 8 hours late, or after metagame data is published (whichever comes first): disqualification",
            "At Pro OPL, a deck that does not match its decklist: match loss, and the deck must be changed to match"
          ]
        },
        {
          "heading": "Clarification: conceding",
          "items": [
            "You may concede a game when defeat is certain before time runs out",
            "You may not concede a game that would otherwise end in a draw on time"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "pokemon-2027-latin-america-international-championships-winners",
      "game": "pokemon",
      "type": "event",
      "status": "announced",
      "title": "Pokémon: 2027 Latin America International Championships winners, São Paulo",
      "summary": "The 2027 Latin America International Championships, the first International Championships of the 2027 season, ran in São Paulo, Brazil, from 20th to 22nd November 2026. Vinícius Fernandez of Brazil won the Pokémon TCG Masters Division and the UK's Oliver McNally won TCG Seniors, from 3,185 TCG players across all age divisions. The Pokémon Company named the Europe International Championships in London as the next International Championships.",
      "url": "news/pokemon/2027-latin-america-international-championships-winners/index.html",
      "location": "São Paulo, Brazil",
      "announced": "2026-11-22",
      "added_at": "2026-12-02T12:55:30.710Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Pokémon (The Pokémon Company International)",
        "url": "https://www.pokemon.com/us/news/meet-the-2027-pokemon-latin-america-international-championships-laic-winners/",
        "headline": "Meet the 2027 Pokémon Latin America International Championships (LAIC) Winners"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-pokemon.svg",
        "alt": "Real Rune Cards Pokémon TCG news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Pokémon TCG",
          "items": [
            "Masters: 1st Vinícius Fernandez (Brazil), 2nd Damian Fernandez Urroz (Argentina), 3rd Owyn Kamerman (Netherlands)",
            "Seniors champion: Oliver McNally (UK)",
            "Juniors champion: Lucas Tracy (US)"
          ]
        },
        {
          "heading": "Pokémon VGC",
          "items": [
            "Masters champion: Masahiro Taoka (Japan)",
            "Seniors champion: Charlie Kim (US)",
            "Juniors champion: James Crawford (US)"
          ]
        },
        {
          "heading": "Pokémon GO",
          "items": [
            "Champion: Aiden Hedderly (US)"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "lorcana-epcot-festival-of-the-arts-2027",
      "game": "lorcana",
      "type": "event",
      "status": "announced",
      "title": "Disney Lorcana returns to the EPCOT International Festival of the Arts, 15th January to 1st March 2027",
      "summary": "Disney Lorcana is back at the EPCOT International Festival of the Arts at the Walt Disney World Resort from 15th January to 1st March 2027. A free Quest Booklet from the Creations Shop leads to two promo cards: Minnie Mouse – Musical Artist for trading with other guests to collect four set cards, and Belle – Reflective Writer for finding the giant cards around the park. Buying a Hyperia City Illumineer's Trove at set park shops comes with Alice – Tea Alchemist, and a six-card 2027 Festival Collection is sold only at the festival. Promos are while supplies last.",
      "url": "news/lorcana/epcot-festival-of-the-arts-2027/index.html",
      "location": "EPCOT, Walt Disney World Resort",
      "announced": "2026-11-19",
      "effective": "2027-01-15",
      "added_at": "2026-12-02T12:55:30.710Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Disney Lorcana (Ravensburger)",
        "url": "https://disneylorcana.com/en/news/2026/11/the-disney-lorcana-tcg-returns-to-the-epcot-international-festival-of-the-arts-in-2027/",
        "headline": "The Disney Lorcana TCG returns to the EPCOT International Festival of the Arts in 2027"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-lorcana.svg",
        "alt": "Real Rune Cards Disney Lorcana news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Free promo cards",
          "items": [
            "Collection Quest (trade with other guests for the four cards in the Quest Booklet): Minnie Mouse – Musical Artist",
            "Ink & Find Scavenger Hunt (find the giant cards around the park): Belle – Reflective Writer",
            "Gift with a Hyperia City Illumineer's Trove bought at Disney Traders, Souk-al-Magreb or the Disney Lorcana TCG Festival Market: Alice – Tea Alchemist (limit 2 of each item per guest)"
          ]
        },
        {
          "heading": "Festival only",
          "items": [
            "2027 Festival Collection: six cards, including Mickey Mouse – Leader of the Band and a Figment glimmer",
            "Figment playmat and art print"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "pokemon-play-pokemon-store-prizes-december-2026",
      "game": "pokemon",
      "type": "event",
      "status": "announced",
      "title": "Pokémon: new League Cup and League Challenge prizes from 1st December 2026",
      "summary": "From Tuesday 1st December 2026, Pokémon TCG League Cup top finishers in each age division get a Mega Evolution—Delta Reign playmat, and Pokémon VGC and Pokémon GO top finishers get an acrylic standee of the Sky High Pokémon. At select Play! Pokémon Stores, players in Friendly Tournaments, League Challenges and League Cups can also get Play! Pokémon-stamped Cinderace, Lunatone and Mega Signal promo cards.",
      "url": "news/pokemon/play-pokemon-store-prizes-december-2026/index.html",
      "announced": "2026-11-16",
      "effective": "2026-12-01",
      "added_at": "2026-11-22T16:35:54.723Z",
      "updated": "2026-11-22",
      "source": {
        "kind": "article",
        "name": "Pokémon (The Pokémon Company International)",
        "url": "https://www.pokemon.com/us/news/new-prizes-are-coming-to-play-pokemon-stores-in-december-2026/",
        "headline": "New Prizes Are Coming to Play! Pokémon Stores in December 2026"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-pokemon.svg",
        "alt": "Real Rune Cards Pokémon TCG news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "League Cup prizes",
          "items": [
            "Pokémon TCG: Mega Evolution—Delta Reign playmat, one per top finisher in each age division",
            "Pokémon VGC: acrylic standee of the Sky High Pokémon for the top finishers in each age division",
            "Pokémon GO: the same standee for the overall top finisher"
          ]
        },
        {
          "heading": "Stamped promo cards (select Play! Pokémon Stores)",
          "items": [
            "Friendly Tournaments: Cinderace",
            "League Challenges: Lunatone",
            "League Cups: Mega Signal"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-11-22"
      }
    },
    {
      "id": "magic-everything-new-for-competitive-play-in-2027",
      "game": "magic",
      "type": "event",
      "status": "announced",
      "title": "Magic: Pioneer returns to Regional Championships, and 14 Spotlight Series events in 2027",
      "summary": "The third round of the 2026–27 Regional Championship season (10th April to 23rd May 2027) will be Pioneer. From 2027 each Regional Championship season has four rounds instead of three, and there are 14 Magic Spotlight Series events (up from 12), each with a CommandFest alongside. From 2028 a fourth, all-Limited Pro Tour replaces the Limited Championship.",
      "url": "news/magic/everything-new-for-competitive-play-in-2027/index.html",
      "announced": "2026-11-14",
      "added_at": "2026-11-22T16:35:54.723Z",
      "updated": "2026-11-22",
      "source": {
        "kind": "article",
        "name": "Magic: The Gathering (Wizards of the Coast)",
        "url": "https://magic.wizards.com/en/news/announcements/everything-new-for-competitive-play-in-2027/",
        "headline": "Everything New for Competitive Play in 2027"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-magic.svg",
        "alt": "Real Rune Cards Magic news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Regional Championship qualifier rounds",
          "items": [
            "2026–27 round 3: Pioneer, 10th April to 23rd May 2027",
            "2027–28 round 1: Modern, 10th April to 27th June 2027",
            "2027–28 round 2: Pioneer, 3rd July to 26th September 2027"
          ]
        },
        {
          "heading": "Magic Spotlight Series 2027",
          "items": [
            "Star Trek (Limited): Minneapolis, US, 9th–10th January · Lille, France, 9th–10th January",
            "Nauctis (Limited): Zagreb, Croatia, 13th–14th March · Toronto, Canada, 20th–21st March",
            "Marvel Darkhold Destiny (Modern): Seattle, US, 24th–25th April · Beijing, China, 22nd–23rd May",
            "Kamigawa Titanbreach (Limited): Hartford, US, 12th–13th June · Shizuoka, Japan, 24th–25th July · Montreal, Canada, 24th–25th July",
            "Set TBC (Team Limited): Washington, DC, 14th–15th August · Utrecht, Netherlands, 4th–5th September · Sydney, Australia, 4th–5th September",
            "Zhalfir (Pioneer): Valencia, Spain, 16th–17th October · Dallas-Fort Worth, US, 23rd–24th October"
          ]
        },
        {
          "heading": "Prizes",
          "items": [
            "$50,000 prize pool at each Spotlight event (Team Limited events: $60,000)",
            "Top 8 players earn Pro Tour invitations (Team Limited: top 4 teams)"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-11-22"
      }
    },
    {
      "id": "riftbound-radiance-ban-list-2026-11",
      "game": "riftbound",
      "type": "banlist",
      "status": "announced",
      "title": "Riftbound: 8 cards and 2 battlefields banned from 23rd November",
      "summary": "Riot has added eight cards and two battlefields to the Standard and 2v2 Constructed ban list. The bans start on Monday 23rd November 2026, so check your deck before your next event.",
      "url": "news/riftbound/radiance-ban-list/index.html",
      "format": "Standard and 2v2 Constructed",
      "region": "Worldwide, except Korea and Traditional Chinese regions (later)",
      "announced": "2026-11-13",
      "effective": "2026-11-23",
      "updated": "2026-11-14",
      "source": {
        "kind": "article",
        "name": "Riftbound (Riot Games)",
        "url": "https://playriftbound.com/en-us/news/announcements/radiance-ban-list-updates-effective-november-23-2026/"
      },
      "reviewed": {
        "by": "Real Rune Cards (facts checked against the official source; approved for publication by Cal)",
        "on": "2026-11-14"
      }
    },
    {
      "id": "magic-star-trek-update-bulletin",
      "game": "magic",
      "type": "rules",
      "status": "announced",
      "title": "Magic: Werewolf Pack Leader Oracle change and new rules with Star Trek",
      "summary": "With Magic: The Gathering | Star Trek, released 13th November 2026, Werewolf Pack Leader's last ability now makes it a Werewolf until end of turn, instead of making it stop being a Human. New rules 700.17, 701.72 and 702.196 cover face a dilemma, assimilate and beam me up, and new rule 508.4e supports Kira Nerys, Firebrand letting creatures enter tapped and attacking.",
      "url": "news/magic/star-trek-update-bulletin/index.html",
      "announced": "2026-11-06",
      "effective": "2026-11-13",
      "added_at": "2026-11-22T16:35:54.723Z",
      "updated": "2026-11-22",
      "source": {
        "kind": "article",
        "name": "Magic: The Gathering (Wizards of the Coast)",
        "url": "https://magic.wizards.com/en/news/announcements/star-trek-update-bulletin/",
        "headline": "Magic: The Gathering | Star Trek Update Bulletin"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-magic.svg",
        "alt": "Real Rune Cards Magic news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Oracle change",
          "items": [
            "Werewolf Pack Leader: its {3}{G} ability now ends with \"and is a Werewolf\" instead of \"and isn't a Human\""
          ]
        },
        {
          "heading": "Comprehensive Rules",
          "items": [
            "700.17: face a dilemma",
            "701.72: assimilate",
            "702.196: beam me up",
            "508.4e (new): creatures entering tapped and attacking through a replacement effect, for Kira Nerys, Firebrand",
            "208.3 (updated): power and toughness of noncreature objects that aren't on the battlefield"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-11-22"
      }
    },
    {
      "id": "lorcana-update-to-core-constructed-format-and-format-coconut",
      "game": "lorcana",
      "type": "banlist",
      "status": "announced",
      "url": "news/lorcana/update-to-core-constructed-format-and-format-coconut/index.html",
      "announced": "2026-11-03",
      "updated": "2026-11-22",
      "source": {
        "kind": "article",
        "name": "Disney Lorcana (Ravensburger)",
        "url": "https://disneylorcana.com/en/news/2026/11/update-to-core-constructed-format-and-format-coconut/",
        "headline": "Update to Core Constructed Format and [Format Coconut]"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-lorcana.svg",
        "alt": "Real Rune Cards Disney Lorcana news graphic",
        "rights": "store-owned"
      },
      "auto": true,
      "reviewed": {
        "by": "Real Rune Cards automatic news collector (facts taken from the official source; no publisher text copied)",
        "on": "2026-11-22"
      },
      "title": "Disney Lorcana: My Adventure Book and 1 more banned from 3rd November 2026",
      "summary": "From 3rd November 2026. Now banned: My Adventure Book; Bend to My Will. The official post lists which format each card applies to.",
      "format": "See the official list for each card's format",
      "effective": "2026-11-03",
      "details": [
        {
          "heading": "Now banned",
          "items": [
            "My Adventure Book",
            "Bend to My Will"
          ]
        }
      ]
    },
    {
      "id": "yugioh-forbidden-limited-2026-10-19",
      "game": "yugioh",
      "type": "banlist",
      "status": "announced",
      "title": "Yu-Gi-Oh!: 43 Forbidden & Limited List changes from 19th October 2026",
      "summary": "From 19th October 2026 in the Advanced Format. Forbidden: Amorphage Goliath; Amorphage Sloth; Elfnote Tinia (was limited); Magicians' Souls; Pharaonic Advent; Spell Canceller and 28 more. Limited: Droll & Lock Bird (was semi-limited); Griffoh; Perfectron Hydradrive Dragon; Superdreadnought Rail Cannon Gustav Max; Branded in High Spirits (was semi-limited); Branded Opening and 2 more. Semi-Limited: Sky Striker Mobilize - Engage!. The change to Perfectron Hydradrive Dragon applies from the release of Magnificent Maestros on 11th November 2026.",
      "url": "news/yugioh/forbidden-limited-2026-10-19/index.html",
      "format": "Advanced Format",
      "announced": "2026-10-19",
      "effective": "2026-10-19",
      "added_at": "2026-11-22T16:35:54.723Z",
      "updated": "2026-11-22",
      "source": {
        "kind": "article",
        "name": "Yu-Gi-Oh! TCG (Konami)",
        "url": "https://www.yugioh-card.com/en/limited/list_2026-10-19/",
        "headline": "Forbidden & Limited Lists (effective 19th October 2026)"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-yugioh.svg",
        "alt": "Real Rune Cards Yu-Gi-Oh! news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Forbidden",
          "items": [
            "Amorphage Goliath",
            "Amorphage Sloth",
            "Elfnote Tinia (was limited)",
            "Magicians' Souls",
            "Pharaonic Advent",
            "Spell Canceller",
            "Aerial Eater",
            "Albion the Branded Dragon",
            "Azamina Ilia Silvia",
            "Red-eyes Dark Dragoon",
            "Charmer Quartet in Bloom",
            "Cross-sheep",
            "Saryuja Skull Dread",
            "Zenna's Deceiving Doll Maidens",
            "Ame No Habakiri No Mitsurugi (was limited)",
            "Beelze of the Diabolic Dragons",
            "Crystal Wing Synchro Dragon",
            "Cupsy★yummy Way (was limited)",
            "F.a. Dawn Dragster",
            "Naturia Beast",
            "Trishula, Dragon of the Ice Barrier",
            "Xx-saber Gottoms",
            "D/d/d Wave High King Caesar",
            "Number 41: Bagooska the Terribly Tired Tapir",
            "Number 60: Dugares the Timeless",
            "Varudras, the Final Bringer of the End Times",
            "Called by the Grave (was limited)",
            "Crossout Designator (was limited)",
            "Secret Village of the Spellcasters",
            "Triple Tactics Talent (was limited)",
            "Anti-spell Fragrance (was limited)",
            "Gozen Match (was limited)",
            "Rivalry of Warlords (was limited)",
            "There Can Be Only One (was limited)"
          ]
        },
        {
          "heading": "Limited",
          "items": [
            "Droll & Lock Bird (was semi-limited)",
            "Griffoh",
            "Perfectron Hydradrive Dragon",
            "Superdreadnought Rail Cannon Gustav Max",
            "Branded in High Spirits (was semi-limited)",
            "Branded Opening",
            "Toon Bookmark",
            "Toon Table of Contents"
          ]
        },
        {
          "heading": "Semi-Limited",
          "items": [
            "Sky Striker Mobilize - Engage!"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-11-22"
      }
    },
    {
      "id": "magic-banned-and-restricted-october-12-2026",
      "game": "magic",
      "type": "banlist",
      "status": "announced",
      "title": "Magic: three commanders banned in Competitive Brawl, no other format changes",
      "summary": "From 12th October 2026, in Competitive Brawl: Yuriko, the Tiger's Shadow; Spider-Man 2099; and Light-Paws, Emperor's Voice are banned as commanders, nine cards are now banned only as a commander, and Nashi, Illusion Gadgeteer is rebalanced. No other format changed. The next announcement is due on 30th November 2026.",
      "url": "news/magic/banned-and-restricted-october-12-2026/index.html",
      "format": "Competitive Brawl",
      "announced": "2026-10-12",
      "effective": "2026-10-12",
      "added_at": "2026-11-22T16:35:54.723Z",
      "updated": "2026-11-22",
      "source": {
        "kind": "article",
        "name": "Magic: The Gathering (Wizards of the Coast)",
        "url": "https://magic.wizards.com/en/news/announcements/banned-and-restricted-october-12-2026/",
        "headline": "Banned and Restricted Announcement – October 12, 2026"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-magic.svg",
        "alt": "Real Rune Cards Magic news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Banned as a commander",
          "items": [
            "Yuriko, the Tiger's Shadow",
            "Spider-Man 2099",
            "Light-Paws, Emperor's Voice"
          ]
        },
        {
          "heading": "Now banned only as a commander",
          "items": [
            "Ajani, Nacatl Pariah",
            "Nadu, Winged Wisdom",
            "Oko, Thief of Crowns",
            "Old Stickfingers",
            "Ragavan, Nimble Pilferer",
            "Rusko, Clockmaker",
            "Tamiyo, Inquisitive Student",
            "Wrenn and Six",
            "Tajic, Legion's Valor"
          ]
        },
        {
          "heading": "Rebalanced",
          "items": [
            "Nashi, Illusion Gadgeteer"
          ]
        },
        {
          "heading": "No changes",
          "items": [
            "Standard, Pioneer, Modern, Legacy, Vintage, Pauper, Alchemy, Historic, Timeless and Brawl"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-11-22"
      }
    }
  ]
};
