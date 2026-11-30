# Contributing to plurly

Thanks for helping! plurly turns English words into their plural and singular forms. Every word fixed, test case added and clearer doc helps every app that uses it.

Have a question or an idea? Start a [discussion](https://github.com/ckgiri/plurly/discussions).

## Ways to contribute

| You can… | How |
|---|---|
| Report a word with the wrong plural or singular | [Open a "Wrong plural or singular" issue](https://github.com/ckgiri/plurly/issues/new?template=wrong-word.yml) |
| Fix a word yourself | Add it to `src/words.ts` with tests, and link a dictionary entry in the PR |
| Suggest a feature | [Open a feature request](https://github.com/ckgiri/plurly/issues/new?template=feature-request.yml) |
| Improve the docs | Typos, clearer wording, better examples. Small PRs are welcome without an issue |
| Improve the docs | Typos, clearer wording, better examples. Small PRs are welcome without an issue |

New here? Look for issues labelled [good first issue](https://github.com/ckgiri/plurly/labels/good%20first%20issue).

## Set up

You need Node.js 18 or later.

```bash
git clone https://github.com/ckgiri/plurly.git
cd plurly
npm install
npm test           # all tests
npm run typecheck  # TypeScript
npm run build      # builds dist/
```

## Project layout

| Path | What's in it |
|---|---|
| [src/index.ts](src/index.ts) | The public API: case handling, acronyms, counts, custom rules and `createPlurly` |
| [src/words.ts](src/words.ts) | Irregular words, uncountable words, and the plural and singular rules |
| [test/plurly.test.ts](test/plurly.test.ts) | Tests |
| [test/corpus.ts](test/corpus.ts) | Common nouns with their dictionary plurals, tested in both directions |
| [test/pluralize-list.ts](test/pluralize-list.ts) | A second, independent word list, with every intentional difference and its reason. If you fix one, remove it from `DIFFERENCES`; the tests check the list stays accurate |

## Rules that keep plurly reliable

1. **Back changes with a dictionary.** Link the entry (Merriam-Webster, Oxford, Cambridge) in the PR. Where two plurals are accepted, keep the current one unless there's a strong reason.
2. **Both directions.** When you add a plural rule, add the matching singular rule. Test `plural` and `singular`, and that words already in the target form stay the same.
3. **Prefer narrow fixes.** An irregular pair or a short word list is safer than a broad rule that changes thousands of words. Add near misses to the tests (roof/roofs next to leaf/leaves).
4. **Changing an existing result is a breaking change** for someone. Explain it in the PR.
5. **Stay linear and never throw.** Rules work on the last word only; keep regexes anchored with `$`.
6. **No escape sequences for invisible characters.** Write them as numeric code points (`String.fromCodePoint(0x200b)`, `cp === 0x202e`). Escapes have a way of turning into the real, invisible characters in source files.

## Tests

For every change, add:

- the word in [test/corpus.ts](test/corpus.ts) (it's tested in both directions automatically),
- a near miss that must not change,
- for case or acronym changes, examples with capitals and mixed case.

Run `npm test` and `npm run typecheck` before opening a PR.

## Pull requests

- Keep each PR focused on one thing; several small PRs beat one large one.
- Describe what changed and why, with an example input and output.
- All checks must pass: CI runs the type check, tests and build on Node 18, 20, 22 and 24.
- Don't bump the version or edit the changelog; that happens at release time.

## Releases

A maintainer adds a section for the new version at the top of [CHANGELOG.md](CHANGELOG.md), bumps the version and publishes to npm.

## Code of conduct

Be kind and assume good intent. Everyone taking part agrees to the [Code of Conduct](CODE_OF_CONDUCT.md).
