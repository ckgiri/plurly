# Changelog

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
