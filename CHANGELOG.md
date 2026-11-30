# Changelog

## 1.2.0

Wider coverage, checked against a second, independent word list.

- Tested against the 663 word pairs of a widely used open-source pluralization test suite, in both directions: plurly agrees on 97% of cases. The rest are listed with reasons in `test/pluralize-list.ts`, and CI checks that the list stays accurate.
- Words with no plural: reindeer, starfish, shambles, pliers, tennis, measles, diseases ending in -pox (chickenpox), nationalities ending in -ese (Chinese, Japanese), and adjectives ending in -ous (famous).
- Pronouns: `I` → `we`, `me` → `us`, `he`/`she`/`it` → `they`, `myself` → `ourselves`, `yourself` → `yourselves` and back.
- Capitals that spell a known word follow word rules: `STAFF` stays `STAFF`, `CHILD` → `CHILDREN`. Short acronyms still work: `API` → `APIs`.
- Names ending in a digit: `MP3` → `MP3s`, `Order2` → `Order2s`.
- Accented words are read as one word: `pokémon` stays `pokémon`.
- Other accepted plurals are read back to the singular: `strata`, `millennia`, `schemata`, `dwarves`, `bureaux`, `octopi`, `indexes`, `formulae`.
- More -ie words (aunties → auntie), -man words (supermen), -us words (platypuses → platypus) and -au words (luaus → luau); `phobias` → `phobia`.

### Changed results

Each follows the dictionary's first choice (Merriam-Webster):

- `hoof` → `hooves` (was `hoofs`), `wharf` → `wharves` (was `wharfs`)
- `uterus` → `uteri`, `stratus` → `strati`, `seraph` → `seraphim`, `cherub` → `cherubim`
- `tornado` → `tornadoes`, `dingo` → `dingoes`, `mango` → `mangoes`, `cargo` → `cargoes`, `grotto` → `grottoes`, `desperado` → `desperadoes`
- `STAFF` → `STAFF` (was `STAFFs`), `CHILD` → `CHILDREN` (was `CHILDs`)
- `reindeer`, `starfish`, `tennis`, `chickenpox` and similar words no longer get an -s or -es

The other words the older list was already right about stay the same.

## 1.1.0

New features, and fixes for words that came out wrong. Results that were already right stay the same.

- Much wider word coverage: a test corpus of 943 common nouns (everyday, software, business, Latin and Greek, Indian English) checked in both directions, plus 26 nouns that are the same in both forms. Where a dictionary accepts two plurals, plurly keeps the one it already gave (`indices`, `cacti`, `octopuses`, `schemas`, `formulas`, `stadiums`).
- Phrases where the first word changes: `mother-in-law` → `mothers-in-law`, `editor-in-chief` → `editors-in-chief`, `passer-by` → `passers-by`, `runner-up` → `runners-up`, `hanger-on`, `looker-on`, `man-of-war`, `man-at-arms`, `lady-in-waiting` and `president-elect`. Hyphens or spaces, both directions.
- `plurals` template tag: ``plurals`You have ${n} new message` `` → "You have 3 new messages", with explicit forms (`{person|people}`) and `plurals.locale("en-IN")` for number formatting.
- `count` options: `words: true` spells out 0 to 10 ("two files", "no files"), and `compact: true` gives short numbers ("1.2K people", "1.2L rupees" with `en-IN`).
- `count` no longer throws for an unknown locale or `null` options; it prints plain digits.
- Faster: the lookup for compound words like salesperson now checks only the compound words.

### Changed results

Each of these was wrong in 1.0.x.

- `plural`: slice, splice, chalice and accomplice were returned unchanged; they now get -s.
- `plural`: -ch words said like k take -s: stomach → stomachs, epoch → epochs, tech → techs (also monarch, patriarch, matriarch, oligarch, eunuch, loch, triptych). They were stomaches, epoches, teches.
- `plural`: waltz → waltzes and blitz → blitzes (were waltzs, blitzs).
- `singular`: -che and -sse words keep their e: caches → cache, niches → niche, aches and headaches → ache, headache, avalanches, moustaches, quiches, cliches, tranches, posses, crevasses, impasses, finesses. They lost the e (cach, nich).
- `singular`: databases → database and codebases → codebase (were databasis, codebasis). `bases` still gives basis.
- `singular`: abuses → abuse (was abus).
- -ie words: hoodies → hoodie, techies → techie, foodies, newbies, indies, veggies, bookies, junkies, groupies, genies, birdies, neckties, magpies, sorties, cuties, beanies, pixies, budgies, collies, reveries, menageries, coteries, rotisseries, walkie-talkies (were hoody, techy, ...).
- -i and -u words: taxis → taxi, menus → menu, wikis → wiki, gurus → guru, and skis, alibis, safaris, kiwis, bikinis, martinis, tsunamis, salamis, khakis, yetis, delis, emus, gnus, tutus, saris, dhotis, chapatis, rotis, idlis, yogis, swamis, sadhus, bindis, rangolis, jalebis, thalis, ranis. `singular` returned them unchanged and `plural` added -es (taxises).
- bureaus → bureau and plateaus → plateau (were unchanged, and `plural` gave bureauses).
- -sis words: neurosis, psychosis, metamorphosis, nemesis, genesis and dialysis → -ses (were neurosises), and back.
- `singular`: metropolises, trellises, sinuses, fetuses, lotuses, caucuses and thesauruses lose -es (were metropolise, sinuse).
- -man words: businessman → businessmen, chairman, fireman, policeman, salesman, spokesman, gentleman, batsman and about 40 more (were businessmans). human, shaman and talisman still take -s.
- Compounds of wife, knife, shelf and wolf: housewife → housewives, midwife, penknife, bookshelf, werewolf (were housewifes).
- New irregular plurals: sheaf → sheaves, locus → loci, codex → codices, quantum → quanta, erratum → errata, addendum → addenda, ovum → ova, alga → algae, larva → larvae, alumna → alumnae, paisa → paise.
- Same in both forms: spacecraft, hovercraft, watercraft, barracks, crossroads, innings, hertz, yen, rendezvous (were spacecrafts, barrack, inning, ...).
- The phrases above: `mother-in-law` gave mother-in-laws, `runner-up` gave runner-ups, `passer-by` gave passer-bies.

## 1.0.1

No changes to how the library behaves; upgrading is safe.

- README: a picture of the library in action, and links to the new contributing guide, Discussions and Code of Conduct.
- The project is open to contributors: contributing guide, code of conduct, security policy, and issue and pull request templates.
- Added a GitHub Actions workflow that publishes new versions to npm with provenance.

## 1.0.0

First full release: pluralize and singularize English words.

- `plural`, `singular`, `isPlural` and `isSingular`, with irregular, Latin and Greek forms and uncountable words (including software words like data and metadata).
- Words already in the requested form stay the same: `plural("cats")` is `"cats"`.
- Keeps casing, and changes only the last word of names like `userProfile`, `user_category` and `blog post`.
- Acronyms: `API` → `APIs`, `URLs` → `URL`.
- `count(n, word, options)` for "3 files", with `zero` and locale number formatting.
- A default export with the familiar `(word, count, inclusive)` signature, plus `addIrregularRule`, `addUncountableRule`, `addPluralRule` and `addSingularRule`.
- `createPlurly()` for separate instances with their own rules.
- Zero dependencies, TypeScript types, ESM and CommonJS. Never throws; linear time.

## 0.0.1

Name reservation.
