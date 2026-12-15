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
  "generated": "2026-12-15",
  "items": [
    {
      "id": "magic-commander-banned-and-restricted-december-14-2026",
      "game": "magic",
      "type": "banlist",
      "status": "announced",
      "url": "news/magic/commander-banned-and-restricted-december-14-2026/index.html",
      "announced": "2026-12-14",
      "announced_at": "2026-12-14T16:01:00.000Z",
      "added_at": "2026-12-15T13:55:50.248Z",
      "updated": "2026-12-15",
      "source": {
        "kind": "article",
        "name": "Magic: The Gathering (Wizards of the Coast)",
        "url": "https://magic.wizards.com/en/news/announcements/commander-banned-and-restricted-december-14-2026/",
        "headline": "Commander Banned and Restricted Announcement – December 14, 2026"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-magic.svg",
        "alt": "Real Rune Cards Magic news graphic",
        "rights": "store-owned"
      },
      "auto": true,
      "reviewed": {
        "by": "Real Rune Cards automatic news collector (facts taken from the official source; no publisher text copied)",
        "on": "2026-12-15"
      },
      "title": "Magic ban list: 3 changes",
      "summary": "No longer banned in Commander: Griselbrand; Sylvan Primordial. Now banned in Commander: Rhystic Study at this time or.",
      "format": "Commander",
      "details": [
        {
          "heading": "No longer banned in Commander",
          "items": [
            "Griselbrand",
            "Sylvan Primordial"
          ]
        },
        {
          "heading": "Now banned in Commander",
          "items": [
            "Rhystic Study at this time or"
          ]
        }
      ]
    },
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
      "id": "pokemon-mega-evolution-flowing-fists",
      "game": "pokemon",
      "type": "release",
      "status": "announced",
      "title": "Pokémon TCG: Mega Evolution—Flowing Fists releases on 6th February 2027, with Z Mega Evolution Pokémon",
      "summary": "Pokémon TCG: Mega Evolution—Flowing Fists goes on sale on Saturday 6th February 2027, with prereleases at participating stores from 23rd January 2027 and Pokémon TCG Live play from 4th February 2027. It introduces Z Mega Evolution Pokémon, led by Mega Lucario Z alongside Mega Garchomp Z, Mega Absol Z and Mega Glimmora, and comes in booster packs, Elite Trainer Boxes and collections.",
      "url": "news/pokemon/mega-evolution-flowing-fists/index.html",
      "announced": "2026-11-19",
      "effective": "2027-02-06",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Pokémon (The Pokémon Company International)",
        "url": "https://press.pokemon.com/en/MEDIA-ALERT-Z-Mega-Evolution-Pokemon-to-Debut-in-New-Pokemon-Trading-C/",
        "headline": "MEDIA ALERT: Z Mega Evolution Pokémon to Debut in New Pokémon Trading Card Game: Mega Evolution—Flowing Fists Expansion Coming Soon"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-pokemon.svg",
        "alt": "Real Rune Cards Pokémon TCG news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Key dates",
          "items": [
            "Prereleases at participating stores: from 23rd January 2027",
            "Pokémon TCG Live: from 4th February 2027",
            "In stores: Saturday 6th February 2027"
          ]
        },
        {
          "heading": "In the expansion",
          "items": [
            "5 Mega Evolution Pokémon ex and 4 Pokémon ex",
            "11 illustration rare Pokémon",
            "17 ultra rare Pokémon, Trainer and Special Energy cards",
            "6 special illustration rare Pokémon and Supporter cards"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "yugioh-ots-bonus-promotion-2026",
      "game": "yugioh",
      "type": "event",
      "status": "announced",
      "title": "Yu-Gi-Oh!: OTS Bonus gifts with sealed product from 27th November 2026",
      "summary": "From 27th November 2026, participating Yu-Gi-Oh! Official Tournament Stores give limited-design gifts when you spend at least £40 (or €40) before tax on sealed Yu-Gi-Oh! TCG products: one 40-tier item for £40, a 40-tier and an 80-tier item for £80, and one item from each tier for £100. Gifts are while supplies last, and Konami says the distribution schedule may change.",
      "url": "news/yugioh/ots-bonus-promotion-2026/index.html",
      "location": "Participating Official Tournament Stores",
      "announced": "2026-11-19",
      "effective": "2026-11-27",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Yu-Gi-Oh! TCG (Konami)",
        "url": "https://www.yugioh-card.com/eu/ots-bonus-promotion/",
        "headline": "OTS BONUS Promotion!"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-yugioh.svg",
        "alt": "Real Rune Cards Yu-Gi-Oh! news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "How the gifts work",
          "items": [
            "£40 / €40: one item from the 40 tier",
            "£80 / €80: one 40-tier item and one 80-tier item",
            "£100 / €100: one item from each tier",
            "Spend is on sealed Yu-Gi-Oh! TCG products, excluding sales tax; terms and conditions apply"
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
      "id": "lorcana-london-challenge-2026-results",
      "game": "lorcana",
      "type": "event",
      "status": "announced",
      "title": "Disney Lorcana: Kurt Speiss wins the London Challenge with Amber/Sapphire Detectives",
      "summary": "Kurt Speiss of Baltimore, US won Disney Lorcana Challenge London (13th–15th November 2026) with Amber/Sapphire Detectives, after three days and 18 rounds with 1,633 players. Amethyst/Emerald Control was the most common deck in the Top 8, with three copies. London also gave a prize for the best deck in each of the 15 ink pairings, and the next Challenge is in Tampa on 18th–20th December.",
      "url": "news/lorcana/london-challenge-2026-results/index.html",
      "location": "London, UK",
      "announced": "2026-11-16",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Disney Lorcana (Ravensburger)",
        "url": "https://disneylorcana.com/en/news/2026/11/london-challenge-recap/",
        "headline": "London Challenge Recap"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-lorcana.svg",
        "alt": "Real Rune Cards Disney Lorcana news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Top 8 decks",
          "items": [
            "Kurt Speiss (winner): Amber/Sapphire Midrange Detectives",
            "Gabriele Foglia: Amber/Emerald Songs Control",
            "Steven Beighton: Amber/Steel Aggro",
            "Alessandro Cavalli: Amethyst/Emerald Control",
            "Jack Healy: Amethyst/Emerald Control",
            "Julian Kleih: Amethyst/Emerald Control",
            "Daniel Conejo Gangkofner: Amber/Amethyst Midrange",
            "Pierre Christensen: Amber/Sapphire Midrange Detectives"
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
      "id": "riftbound-european-championship-stuttgart-results",
      "game": "riftbound",
      "type": "event",
      "status": "announced",
      "title": "Riftbound: Evansrhim wins the European Regional Championship in Stuttgart with Kennen",
      "summary": "The first Riftbound Regional Championship, at Messe Stuttgart, Germany on 6th–8th November 2026, was won by ASC Evansrhim playing Kennen. Riven was the most-played deck (126 players, 40.9% of Day 1; 47 players, 49% of Day 2), and the Top 8 had four Riven, three Kennen and one Kai'Sa deck. Riot said it was considering bans, and the Radiance ban list followed on 13th November, taking effect on 23rd November.",
      "url": "news/riftbound/european-championship-stuttgart-results/index.html",
      "location": "Messe Stuttgart, Germany",
      "announced": "2026-11-11",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Riftbound (Riot Games)",
        "url": "https://playriftbound.com/en-us/news/organizedplay/best-ofs-for-the-european-championship/",
        "headline": "Best Ofs for the European Championship"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-riftbound.svg",
        "alt": "Real Rune Cards Riftbound news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Results",
          "items": [
            "Winner: ASC Evansrhim (Kennen)",
            "Top 8: four Riven, three Kennen, one Kai'Sa"
          ]
        },
        {
          "heading": "Most-played deck",
          "items": [
            "Riven: 126 players on Day 1 (40.9%)",
            "Riven: 47 players on Day 2 (49%)"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "pokemon-mega-evolution-delta-reign",
      "game": "pokemon",
      "type": "release",
      "status": "announced",
      "title": "Pokémon TCG: Mega Evolution—Delta Reign out now, led by Mega Rayquaza ex",
      "summary": "Pokémon TCG: Mega Evolution—Delta Reign was released on 6th November 2026. It features Mega Rayquaza ex, Mega Golurk ex, Mega Malamar ex and Mega Golisopod ex, and introduces Legendary Stadium cards, which combine two Stadium cards. In Pokémon TCG Live, a Battle Pass deck built around Mega Rayquaza ex can be unlocked until 5pm GMT on 4th February 2027.",
      "url": "news/pokemon/mega-evolution-delta-reign/index.html",
      "announced": "2026-11-06",
      "effective": "2026-11-06",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Pokémon (The Pokémon Company International)",
        "url": "https://press.pokemon.com/en/MEDIA-ALERT-Legendary-Pokemon-Mega-Rayquaza-ex-Descends-into-Battle-in/",
        "headline": "MEDIA ALERT: Legendary Pokémon Mega Rayquaza ex Descends into Battle in New Pokémon Trading Card Game: Mega Evolution—Delta Reign Expansion, Available Today"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-pokemon.svg",
        "alt": "Real Rune Cards Pokémon TCG news graphic",
        "rights": "store-owned"
      },
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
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
      "id": "riftbound-riftbound-world-showcase-2027",
      "game": "riftbound",
      "type": "event",
      "status": "announced",
      "title": "Riftbound World Showcase in Shanghai, 22nd–23rd January 2027",
      "summary": "The Riftbound World Showcase takes place in Shanghai, China on 22nd–23rd January 2027, streamed on Twitch and YouTube. Each player brings three decks with no shared Domains for nine Swiss rounds, then a best-of-three Top 4, playing for a $100,000 prize pool and the World Champion trophy. Riot also confirmed the next set, Legacy, releases on 29th January, a week after the event.",
      "url": "news/riftbound/riftbound-world-showcase-2027/index.html",
      "location": "Shanghai, China",
      "announced": "2026-11-05",
      "effective": "2027-01-22",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Riftbound (Riot Games)",
        "url": "https://playriftbound.com/en-us/news/organizedplay/riftbound-world-showcase/",
        "headline": "Riftbound World Showcase"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-riftbound.svg",
        "alt": "Real Rune Cards Riftbound news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Format",
          "items": [
            "9 rounds of Swiss, then Top 4 single elimination, best-of-three",
            "Three decks (A, B and C) with no overlapping Domains; one is chosen as the Playoff Deck",
            "Deck A for rounds 1–3, Deck B for rounds 4–6, Deck C for rounds 7–9"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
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
      "id": "magic-magic-presents-black-history-month-celebration",
      "game": "magic",
      "type": "event",
      "status": "announced",
      "title": "Magic Presents: Black History Month Celebration Commander events in stores, 1st–28th February 2027",
      "summary": "From 1st to 28th February 2027, Wizards Play Network stores are invited to run a Commander event where players get an emblem with abilities from Teferi Akosa and Kaya Cassir, plus a traditional foil Vivien Reid promo (art by Eli Minaya) while supplies last. Wizards will donate $1 per player at WPN stores worldwide to Black Girls Code, up to $45,000.",
      "url": "news/magic/magic-presents-black-history-month-celebration/index.html",
      "location": "Participating Wizards Play Network stores",
      "announced": "2026-10-26",
      "effective": "2027-02-01",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Magic: The Gathering (Wizards of the Coast)",
        "url": "https://magic.wizards.com/en/news/announcements/magic-presents-black-history-month-celebration/",
        "headline": "Magic Presents: Black History Month Celebration"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-magic.svg",
        "alt": "Real Rune Cards Magic news graphic",
        "rights": "store-owned"
      },
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "riftbound-radiance-rules-faq-and-clarifications",
      "game": "riftbound",
      "type": "rules",
      "status": "announced",
      "title": "Riftbound: Radiance rules FAQ and clarifications",
      "summary": "Riot published rulings for the Radiance set, which take precedence over the Core Rules where they differ. For example, Neeko played through Kharox doesn't give your opponent a Legend, Mobilize and Catalyst of Aeons still don't draw when runes run out, Riven, the Exile makes Baron Nashor enter ready, and a Standard Move whose cost can't be paid is cancelled.",
      "url": "news/riftbound/radiance-rules-faq-and-clarifications/index.html",
      "announced": "2026-10-26",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Riftbound (Riot Games)",
        "url": "https://playriftbound.com/en-us/news/organizedplay/radiance-rules-faq-and-clarifications/",
        "headline": "Radiance Rules FAQ and Clarifications"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-riftbound.svg",
        "alt": "Real Rune Cards Riftbound news graphic",
        "rights": "store-owned"
      },
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "riftbound-riftbound-2027-local-play",
      "game": "riftbound",
      "type": "event",
      "status": "announced",
      "title": "Riftbound 2027 Local Play: Nexus Cups and the Challenge Series come to stores with Legacy",
      "summary": "From the Legacy set, Riftbound store play adds Nexus Cups, which are per-set store events with winner and Top 8 promos, a winner playmat and participation promos. It also adds the Challenge Series at selected Riftbound Gaming Network stores, which awards Ladder Points (20 for 1st down to 3 for Top 32) and a Regional token to the winner. Unused Summoner Skirmish byes can be used at any 2027 Regional until 31st December 2027; any not redeemed are swapped one-for-one for a promo from The Reckoning.",
      "url": "news/riftbound/riftbound-2027-local-play/index.html",
      "announced": "2026-10-26",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Riftbound (Riot Games)",
        "url": "https://playriftbound.com/en-us/news/organizedplay/riftbound-2027-local-play/",
        "headline": "Riftbound 2027 Local Play"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-riftbound.svg",
        "alt": "Real Rune Cards Riftbound news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Challenge Series Ladder Points",
          "items": [
            "1st: 20",
            "2nd: 18",
            "Top 4: 15",
            "Top 8: 10",
            "Top 16: 5",
            "Top 32: 3"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "riftbound-riftbound-2027-premier-play",
      "game": "riftbound",
      "type": "event",
      "status": "announced",
      "title": "Riftbound 2027 Premier Play: Ladder Points, ranks, and Continentals including London in August 2027",
      "summary": "Riot's 2027 organised play adds Ladder Points, five ranks and Top Finish races that replace direct qualification. Continentals are open to all: Dallas (26th–28th March 2027), Melbourne (11th–13th June), London at ExCeL (13th–15th August) and Toronto (10th–12th December). The first 2027 Regionals are in Madrid, Philadelphia, Auckland, Louisville, Düsseldorf and Lyon, and Riot says some details may still change.",
      "url": "news/riftbound/riftbound-2027-premier-play/index.html",
      "location": "Continentals: Dallas, Melbourne, London (ExCeL), Toronto",
      "announced": "2026-10-26",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Riftbound (Riot Games)",
        "url": "https://playriftbound.com/en-us/news/organizedplay/riftbound-2027-premier-play/",
        "headline": "Riftbound 2027 Premier Play"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-riftbound.svg",
        "alt": "Real Rune Cards Riftbound news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Continentals 2027",
          "items": [
            "Dallas, USA, Kay Bailey Convention Center: 26th–28th March 2027",
            "Melbourne, Australia, Melbourne Showgrounds: 11th–13th June 2027",
            "London, England, ExCeL: 13th–15th August 2027",
            "Toronto, Canada, EnerCare Center: 10th–12th December 2027"
          ]
        },
        {
          "heading": "Regionals announced so far",
          "items": [
            "Madrid, Spain, IFEMA Madrid: 5th–7th February 2027",
            "Philadelphia, USA, Pennsylvania Convention Center: 12th–14th February 2027",
            "Auckland, New Zealand, Auckland Showgrounds: 5th–7th March 2027",
            "Louisville, USA, Kentucky Exposition Center: 14th–16th May 2027",
            "Düsseldorf, Germany, Düsseldorf Congress: 21st–23rd May 2027",
            "Lyon, France, Eurexpo Lyon: 25th–27th June 2027"
          ]
        },
        {
          "heading": "Ranks and qualification",
          "items": [
            "Ranks: Aspirant, Bronze, Silver, Gold and Platinum",
            "Gold and Platinum players get priority registration for Regionals and Continentals",
            "Digital Regional tokens (free badge) and Continental Day 2 tokens replace direct invites",
            "The Top 50 in the annual race become Grandmasters, from the end of 2027"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "riftbound-gift-of-the-rift-bundle-and-2026-drawings",
      "game": "riftbound",
      "type": "release",
      "status": "announced",
      "title": "Riftbound: Gift of the Rift Bundle in stores from 4th December, plus 2026 product drawings",
      "summary": "The Gift of the Rift Bundle ($109) goes on sale at local game stores and other retailers from 4th December. It contains 16 booster packs (three each of Origins, Spiritforged, Unleashed and Vendetta, plus four Radiance), 36 foil runes and an English-language Akali promo. Riot also ran online drawings for the K/DA Couture Collection ($150), the T1 2025 Worlds Champion Player Bundle ($70) and the Riftbound x Worlds 2026 Edition ($80), and those drawings have now closed.",
      "url": "news/riftbound/gift-of-the-rift-bundle-and-2026-drawings/index.html",
      "announced": "2026-10-22",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Riftbound (Riot Games)",
        "url": "https://playriftbound.com/en-us/news/announcements/riftbounds-2026-drawings/",
        "headline": "Riftbound's 2026 Drawings"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-riftbound.svg",
        "alt": "Real Rune Cards Riftbound news graphic",
        "rights": "store-owned"
      },
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "lorcana-hyperia-city-set-release-notes",
      "game": "lorcana",
      "type": "rules",
      "status": "announced",
      "title": "Disney Lorcana: Hyperia City rules notes, with Ink Drops, the new Adventurous keyword and an errata",
      "summary": "Ravensburger's Hyperia City release notes introduce Ink Drops (counters that each pay 1 ink), bring back Stone by Day, and add the Adventurous keyword, meaning the character can't challenge and must quest each turn if able. Five older cards are reworded to use Adventurous. The notes also update rules on 'enters' effects, moving, things that happen at the same time and stacking keywords, and errata Jukebox On Repeat to say 'another card in your discard'.",
      "url": "news/lorcana/hyperia-city-set-release-notes/index.html",
      "announced": "2026-10-19",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Disney Lorcana (Ravensburger)",
        "url": "https://disneylorcana.com/en/news/2026/10/disney-lorcana-tcg-set-release-notes-hyperia-city/",
        "headline": "Disney Lorcana TCG Set Release Notes: Hyperia City"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-lorcana.svg",
        "alt": "Real Rune Cards Disney Lorcana news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Reworded to use Adventurous",
          "items": [
            "Cobra Bubbles – Dedicated Official",
            "This Growing Pressure",
            "Ariel – Curious Traveler",
            "Woody – Town Sheriff",
            "Gaston – Frightful Bully"
          ]
        },
        {
          "heading": "Errata",
          "items": [
            "Jukebox On Repeat: now says 'another card in your discard'"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "magic-mystery-booster-commander-edition-update-bulletin",
      "game": "magic",
      "type": "rules",
      "status": "announced",
      "title": "Magic: rules update for Mystery Booster Commander Edition, including rulebreakers and meld cards",
      "summary": "With Mystery Booster Commander Edition, new rule 903.5e lets rulebreaker abilities work before the game begins if the card is your commander, and meld cards move to a new rule 713 and are no longer double-faced cards (this affects cards such as Overgrown Pest). Seven new planeswalker types are added, rulebreaker becomes an ability word, and Tolabow, Loch Rascal's Oracle text now refers to colour identity.",
      "url": "news/magic/mystery-booster-commander-edition-update-bulletin/index.html",
      "announced": "2026-10-19",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Magic: The Gathering (Wizards of the Coast)",
        "url": "https://magic.wizards.com/en/news/announcements/mystery-booster-commander-edition-update-bulletin/",
        "headline": "Mystery Booster Commander Edition Update Bulletin"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-magic.svg",
        "alt": "Real Rune Cards Magic news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Comprehensive Rules",
          "items": [
            "903.5e (new): rulebreaker abilities work before the game begins if the card is your commander",
            "713 (new): Meld Cards, which are no longer double-faced cards",
            "205.3j: seven new planeswalker types (Arzakon, Dyfed, Feroz, Greensleeves, Sifa, Thomil, Worzel)",
            "207.2c: rulebreaker added as an ability word",
            "Also updated: 122.1g, 201.4f, 608.2g, 614.13a"
          ]
        },
        {
          "heading": "Oracle change",
          "items": [
            "Tolabow, Loch Rascal: rulebreaker text reworded to refer to colour identity"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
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
      "id": "magic-star-trek-product-delays-in-select-regions",
      "game": "magic",
      "type": "release",
      "status": "announced",
      "title": "Magic: some Star Trek products arrive after Prerelease or release day in some regions",
      "summary": "Wizards of the Coast says production and shipping problems mean some Magic: The Gathering | Star Trek products arrive late in some regions, while Play Boosters and Prerelease Packs were on track for Prerelease (6th November) and release (13th November 2026). In Europe, the Middle East and Africa, English, French and German Collector Boosters, English Commander decks, Draft Night, Scene Boxes and Beam Me Up Bundles may arrive after release day. Wizards added North America and Latin America details on 5th November.",
      "url": "news/magic/star-trek-product-delays-in-select-regions/index.html",
      "announced": "2026-10-16",
      "effective": "2026-11-13",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Magic: The Gathering (Wizards of the Coast)",
        "url": "https://magic.wizards.com/en/news/announcements/star-trek-product-delays-in-select-regions/",
        "headline": "Magic: The Gathering | Star Trek Product Delays in Select Regions"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-magic.svg",
        "alt": "Real Rune Cards Magic news graphic",
        "rights": "store-owned"
      },
      "details": [
        {
          "heading": "Europe, Middle East and Africa",
          "items": [
            "May arrive after release day: Collector Boosters (English, French, German); English Commander decks; Draft Night; Scene Boxes; Beam Me Up Bundles",
            "May arrive after Prerelease: French and German Commander decks; some Collector's Edition Commander decks"
          ]
        },
        {
          "heading": "North America",
          "items": [
            "After Prerelease: Scene Boxes and Bundles",
            "After release day: Draft Night and Beam Me Up Bundles; Commander decks may also be late"
          ]
        },
        {
          "heading": "Other regions",
          "items": [
            "Latin America: Scene Boxes, Draft Night and Beam Me Up Bundles after release day",
            "Japan: Beam Me Up Bundles and Draft Night may arrive after Prerelease",
            "Asia-Pacific: Collector Boosters, Omega Collector Boosters, Bundles, Beam Me Up Bundles and Draft Night may arrive after release day"
          ]
        }
      ],
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "riftbound-regional-championships-integrity-and-prizing",
      "game": "riftbound",
      "type": "rules",
      "status": "announced",
      "title": "Riftbound: Regional Championship integrity rules and Foil Plated Legend prizing",
      "summary": "Ahead of the European Regional Championship in Stuttgart, Riot set out Regional Championship rules: no throwing matches, no deciding matches after time, and open decklists, with immediate disqualification and possible suspension for breaking them. Overnumbered Foil Plated Legends are drafted by the top 58 finishers, Best-Of Foil Plated Legends come from Unleashed, Vendetta and Radiance, and Radiance Foil Plated Legends will be delivered in January 2027 rather than at the events. Each Regional's Top 8 is invited to the World Showcase in China.",
      "url": "news/riftbound/regional-championships-integrity-and-prizing/index.html",
      "announced": "2026-10-15",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Riftbound (Riot Games)",
        "url": "https://playriftbound.com/en-us/news/organizedplay/regional-championships-competitive-integrity-prizing/",
        "headline": "Regional Championships: Competitive Integrity & Prizing"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-riftbound.svg",
        "alt": "Real Rune Cards Riftbound news graphic",
        "rights": "store-owned"
      },
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
      }
    },
    {
      "id": "riftbound-testing-start-of-game-rules",
      "game": "riftbound",
      "type": "rules",
      "status": "announced",
      "title": "Riftbound: start-of-game rule changes on test at selected events, not yet official",
      "summary": "Riot is playtesting two start-of-game changes at Radiance-season City Tournaments in China and at the Friday and Sunday Standard Challenges at the European Regional Championship in Stuttgart, but not at premier tournaments. The first is choosing turn order before battlefields are picked. The second gives the player going second three runes plus one of: starting on 1 point, an extra card, or Predict 1. Any global change would come in the Legacy patch notes.",
      "url": "news/riftbound/testing-start-of-game-rules/index.html",
      "announced": "2026-10-15",
      "added_at": "2026-12-02T13:19:01.347Z",
      "updated": "2026-12-02",
      "source": {
        "kind": "article",
        "name": "Riftbound (Riot Games)",
        "url": "https://playriftbound.com/en-us/news/organizedplay/testing-start-of-game-rules/",
        "headline": "Testing Start of Game Rules"
      },
      "media": {
        "type": "image",
        "src": "news-media/rrc-riftbound.svg",
        "alt": "Real Rune Cards Riftbound news graphic",
        "rights": "store-owned"
      },
      "reviewed": {
        "by": "Real Rune Cards (checked against the official source)",
        "on": "2026-12-02"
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
