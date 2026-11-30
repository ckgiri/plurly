<div align="center">

<h1>plurly</h1>

<h3>Pluralize and singularize English words, the right way.</h3>

<p>
  <a href="https://www.npmjs.com/package/plurly"><img src="https://img.shields.io/npm/v/plurly?color=blue" alt="npm version"></a>
  <a href="https://github.com/ckgiri/plurly/actions/workflows/ci.yml"><img src="https://github.com/ckgiri/plurly/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/plurly?activeTab=dependencies"><img src="https://img.shields.io/badge/dependencies-0-brightgreen" alt="zero dependencies"></a>
  <a href="https://www.npmjs.com/package/plurly"><img src="https://img.shields.io/npm/types/plurly" alt="TypeScript types included"></a>
  <a href="LICENSE"><img src="https://img.shields.io/npm/l/plurly" alt="MIT license"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/contributions-welcome-brightgreen" alt="contributions welcome"></a>
</p>

<p>
  <a href="#installation">Installation</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#api">API</a> ·
  <a href="#custom-rules">Custom rules</a> ·
  <a href="#contributing">Contributing</a> ·
  <a href="#sponsors">Sponsors</a>
</p>

</div>

**plurly** is a lightweight, zero-dependency library that turns English words into their plural or singular form. It handles irregular words, keeps your casing, understands acronyms like `API`, and writes counts like "3 files" for you.

```js
import { plural, singular, count } from "plurly";

plural("person");     // "people"
plural("API");        // "APIs"
singular("Categories"); // "Category"
count(3, "file");     // "3 files"
```

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ckgiri/plurly/main/docs/plurly-preview-dark.png">
    <img src="https://raw.githubusercontent.com/ckgiri/plurly/main/docs/plurly-preview.png" alt="Two tables: plural() turns person into people, category into categories, child into children, API into APIs and userProfile into userProfiles, and keeps data as data; count() gives no files, 1 file, 3 files, 1,200 people and 1,20,000 rupees." width="100%">
  </picture>
</p>

## ✨ Features

- 🔤 **Plural and singular**: regular words, irregular words (child → children) and Latin and Greek forms (criterion → criteria), tested against a corpus of 940+ common nouns in both directions
- 🧠 **Already-plural safe**: `plural("cats")` stays `"cats"`, and `singular("bus")` stays `"bus"`
- 👪 **Phrases**: `mother-in-law` → `mothers-in-law`, `passer-by` → `passers-by`, `runner-up` → `runners-up`
- 💬 **Template tag**: ``plurals`You have ${n} new message` `` → `"You have 3 new messages"`
- 🔠 **Keeps your casing**: `Person` → `People`, `PERSON` → `PEOPLE`, `salesPerson` → `salesPeople`
- 🧩 **Works on names in code**: `userProfile`, `user_category` and `blog post` change only the last word
- 🆔 **Acronyms**: `API` → `APIs`, `URL` → `URLs`, `user ID` → `user IDs`
- 🔢 **Counts**: `count(1200, "person", { locale: "en-US" })` → `"1,200 people"`, with Indian formatting via `en-IN`, words (`"two files"`) and compact numbers (`"1.2K people"`)
- 🇮🇳 **Indian English**: lakh, crore, rupee, paisa → paise, batsman → batsmen, sari, chapati and more
- 💻 **Software words**: data, metadata, software, feedback and similar words stay the same
- 🛠️ **Custom rules**: add your own irregular and uncountable words, in a separate instance if you like
- 📦 **Zero dependencies**: TypeScript types, ESM and CommonJS, Node.js, browsers and edge runtimes

## Installation

```bash
npm install plurly
```

## Quick start

```js
import { plural, singular, isPlural, count } from "plurly";

plural("child");        // "children"
plural("analysis");     // "analyses"
plural("hero");         // "heroes"
plural("photo");        // "photos"
plural("data");         // "data"

singular("matrices");   // "matrix"
singular("wolves");     // "wolf"

isPlural("mice");       // true

count(0, "item");                 // "0 items"
count(0, "item", { zero: "no" }); // "no items"
count(1, "item");                 // "1 item"
count(120000, "rupee", { locale: "en-IN" }); // "1,20,000 rupees"
```

The default export takes a word, an optional count, and an optional flag to include the count:

```js
import plurly from "plurly";

plurly("test");          // "tests"
plurly("test", 1);       // "test"
plurly("test", 5, true); // "5 tests"
```

If your code already uses `pluralize(word, count, inclusive)` and its `plural`, `singular` and `add...Rule` methods, you can switch the import to plurly without other changes.

## Examples

| Input | `plural()` | `singular()` of the plural |
|---|---|---|
| `person` | `people` | `person` |
| `category` | `categories` | `category` |
| `address` | `addresses` | `address` |
| `status` | `statuses` | `status` |
| `knife` | `knives` | `knife` |
| `index` | `indices` | `index` |
| `salesperson` | `salespeople` | `salesperson` |
| `userProfile` | `userProfiles` | `userProfile` |
| `API` | `APIs` | `API` |
| `sheep` | `sheep` | `sheep` |
| `cache` | `caches` | `cache` |
| `paisa` | `paise` | `paisa` |
| `mother-in-law` | `mothers-in-law` | `mother-in-law` |

## Phrases

In most phrases the last word changes (`blog post` → `blog posts`). A short list of phrases changes the first word instead, as dictionaries do:

| Pattern | Example |
|---|---|
| `…-in-law` | `mother-in-law` → `mothers-in-law` |
| `…-in-chief` | `editor-in-chief` → `editors-in-chief` |
| `…-elect` | `president-elect` → `presidents-elect` |
| `passer-by`, `runner-up`, `hanger-on`, `looker-on` | `runner-up` → `runners-up` |
| `man-of-war`, `man-at-arms`, `lady-in-waiting` | `man-of-war` → `men-of-war` |

Hyphens or spaces both work (`editor in chief` → `editors in chief`), in both directions. Other phrases such as `follow-up` keep changing the last word (`follow-ups`).

## Template tag

`plurals` is a tagged template. Each number you interpolate makes the words after it agree:

```js
import { plurals } from "plurly";

plurals`You have ${3} new message`;        // "You have 3 new messages"
plurals`You have ${1} new messages`;       // "You have 1 new message"
plurals`${5} file in ${1} folder`;         // "5 files in 1 folder"
plurals`${2} item selected`;               // "2 items selected"
plurals`${n} {person|people}`;             // explicit forms: "1 person", "3 people"
plurals`${2} file {was|were} deleted`;     // "2 files were deleted"
plurals`There {is|are} ${4} file`;         // "There are 4 files"
plurals.locale("en-IN")`${120000} rupee`;  // "1,20,000 rupees"
```

How it decides:

- After a number, the phrase runs to the first punctuation mark, `{`, interpolation, end of the text, or a linking word (`of`, `in`, `and`, `is`, `ago`, `left`, words like `selected` that end in -ed, and similar). The last word of that phrase agrees: in `${3} new message in your inbox` it's `message`.
- `{one|many}` picks the first form for 1 and -1 and the second otherwise. It follows the closest number before it, or the first number when it comes before all of them. Put it right after the number when the word before it isn't the noun (`${n} new {cactus|cacti}` would change `new`; write `${n} {new cactus|new cacti}`).
- Only `number` and `bigint` values count. Other values, like the string `"3"`, are printed as they are.
- `plurals.locale(locale)` returns a tag that formats numbers for that locale. An unknown locale prints plain digits.
- `createPlurly()` instances have their own `plurals` that use their custom rules.
## API

| Function | Returns | What it does |
|---|---|---|
| `plural(word)` | `string` | The plural form |
| `singular(word)` | `string` | The singular form |
| `isPlural(word)` | `boolean` | True for plural words, and for words with no separate plural |
| `isSingular(word)` | `boolean` | True for singular words, and for words with no separate plural |
| `count(n, word, options?)` | `string` | The number with the right form: `"1 file"`, `"3 files"` |
| ``plurals`…` `` | `string` | Template tag: ``plurals`${n} file` `` → `"3 files"` |
| `plurly(word, count?, inclusive?)` | `string` | Default export: singular when `count` is 1, plural otherwise |
| `createPlurly()` | `Plurly` | A separate instance with its own custom rules |
| `addIrregularRule(singular, plural)` | `void` | Adds an irregular pair |
| `addUncountableRule(word \| RegExp)` | `void` | Marks a word as having no plural |
| `addPluralRule(rule, replacement)` | `void` | Adds a plural rule |
| `addSingularRule(rule, replacement)` | `void` | Adds a singular rule |

None of them throw. Input that doesn't end in a word, such as `""` or `"123"`, is returned unchanged.

### `count` options

| Option | Default | What it does |
|---|---|---|
| `zero` | none | Word for zero: `{ zero: "no" }` → `"no files"` |
| `locale` | none | Formats the number: `"en-US"` → `1,200`, `"en-IN"` → `1,20,000` |
| `number` | `true` | `false` returns just the word in the right form |
| `words` | `false` | Spells out 0 to 10: `count(2, "file", { words: true })` → `"two files"`, 0 → `"no files"` |
| `compact` | `false` | Short numbers: `count(1200, "person", { compact: true })` → `"1.2K people"`. Uses `locale`, or `"en"`: with `"en-IN"`, 120000 → `"1.2L"` |

```js
count(0, "file", { words: true });                         // "no files"
count(1, "file", { words: true });                         // "one file"
count(12, "file", { words: true });                        // "12 files" (words only for 0 to 10)
count(1500000, "user", { compact: true });                 // "1.5M users"
count(120000, "rupee", { compact: true, locale: "en-IN" }); // "1.2L rupees"
```

`zero` wins over `words` for 0, and `words` wins over `compact` for 0 to 10. An unknown locale prints plain digits instead of throwing.

## Custom rules

```js
import { addIrregularRule, addUncountableRule, addPluralRule, plural } from "plurly";

addIrregularRule("index", "indexes"); // prefer "indexes" over "indices"
addUncountableRule("kubernetes");
addPluralRule(/(octop)us$/i, "$1i");

plural("index");    // "indexes"
```

A string rule matches the whole word. A regular expression can match part of it, with `$1`-style replacements.

The functions above change the shared default instance. In a library, use your own instance so you don't change results for the rest of the app:

```js
import { createPlurly } from "plurly";

const words = createPlurly();
words.addIrregularRule("index", "indexes");

words.plural("index"); // "indexes"
```

## Notes

- plurly covers English nouns. Some words have two accepted plurals (`indices` and `indexes`, `cacti` and `cactuses`). plurly picks one, and you can change it with `addIrregularRule`.
- All-caps words of 2 to 5 letters are treated as acronyms (`API` → `APIs`), unless they spell a known word (`STAFF`, `CHILD` → `CHILDREN`). Longer all-caps words follow the normal rules (`PERSON` → `PEOPLE`).
- Names that end in a digit get an s: `MP3` → `MP3s`.
- Accuracy is tested in both directions against 943 dictionary nouns and the 663 word pairs of a widely used open-source test suite. Where plurly gives a different answer on purpose (usually the dictionary's first choice), it's listed with the reason in [test/pluralize-list.ts](test/pluralize-list.ts).
- Only the last word changes, except for the [phrases](#phrases) listed above.
- `data` and `media` are treated as having no separate plural, so `singular("data")` stays `"data"`.

## Contributing

**plurly is open source and contributions are welcome.** Found a word with the wrong plural? [Open an issue](https://github.com/ckgiri/plurly/issues) with the word, what plurly returned, and what you expected.

```bash
git clone https://github.com/ckgiri/plurly.git
cd plurly
npm install
npm test
```

[CONTRIBUTING.md](CONTRIBUTING.md) covers setup, the project layout and the rules that keep plurly reliable. Questions and ideas are welcome in [Discussions](https://github.com/ckgiri/plurly/discussions), and everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Sponsors

**Free and open source, MIT-licensed.** If this project saves you or your team time, sponsoring is the best way to give back. It funds maintenance, security fixes and new features across all my open-source packages, so they stay reliable, independent and free for everyone.

<p>
  <a href="https://github.com/sponsors/ckgiri"><img src="https://img.shields.io/badge/Sponsor-ckgiri-ea4aaa?logo=githubsponsors&logoColor=white" alt="Sponsor ckgiri on GitHub"></a>
</p>

| Sponsor as | You get |
|---|---|
| **A company** | Your logo here, with a link to your site, and early answers on issues that affect you |
| **An individual** | Your name here, and my thanks |

Thank you to everyone who supports this work. Your logo or name could be the first one here: [become a sponsor](https://github.com/sponsors/ckgiri).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE) © CK Giri
