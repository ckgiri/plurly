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
  <a href="#contributing">Contributing</a>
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

- 🔤 **Plural and singular**: regular words, irregular words (child → children) and Latin and Greek forms (criterion → criteria)
- 🧠 **Already-plural safe**: `plural("cats")` stays `"cats"`, and `singular("bus")` stays `"bus"`
- 🔠 **Keeps your casing**: `Person` → `People`, `PERSON` → `PEOPLE`, `salesPerson` → `salesPeople`
- 🧩 **Works on names in code**: `userProfile`, `user_category` and `blog post` change only the last word
- 🆔 **Acronyms**: `API` → `APIs`, `URL` → `URLs`, `user ID` → `user IDs`
- 🔢 **Counts**: `count(1200, "person", { locale: "en-US" })` → `"1,200 people"`, with Indian formatting via `en-IN`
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

## API

| Function | Returns | What it does |
|---|---|---|
| `plural(word)` | `string` | The plural form |
| `singular(word)` | `string` | The singular form |
| `isPlural(word)` | `boolean` | True for plural words, and for words with no separate plural |
| `isSingular(word)` | `boolean` | True for singular words, and for words with no separate plural |
| `count(n, word, options?)` | `string` | The number with the right form: `"1 file"`, `"3 files"` |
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
- All-caps words of 2 to 5 letters are treated as acronyms (`API` → `APIs`). Longer all-caps words follow the normal rules (`PERSON` → `PEOPLE`).
- Only the last word changes, so phrases like `mother-in-law` need a custom rule.

## Contributing

**plurly is open source and contributions are welcome.** Found a word with the wrong plural? [Open an issue](https://github.com/ckgiri/plurly/issues) with the word, what plurly returned, and what you expected.

```bash
git clone https://github.com/ckgiri/plurly.git
cd plurly
npm install
npm test
```

[CONTRIBUTING.md](CONTRIBUTING.md) covers setup, the project layout and the rules that keep plurly reliable. Questions and ideas are welcome in [Discussions](https://github.com/ckgiri/plurly/discussions), and everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE) © CK Giri
