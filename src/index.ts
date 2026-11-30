import { COMPOUND, IRREGULAR, PLURAL_RULES, SINGULAR_RULES, UNCOUNTABLE, type Rule } from "./words.js";

export interface CountOptions {
  /** Word to use for zero: count(0, "file", { zero: "no" }) → "no files". */
  zero?: string;
  /** Format the number for a locale: "en-US" → "1,200", "en-IN" → "1,20,000". */
  locale?: string;
  /** Leave the number out: count(3, "file", { number: false }) → "files". */
  number?: boolean;
}

export interface Plurly {
  /** pluralize-style call: plurly("test", 5, true) → "5 tests". */
  (word: string, count?: number, inclusive?: boolean): string;
  /** The plural form: plural("person") → "people", plural("API") → "APIs". */
  plural(word: string): string;
  /** The singular form: singular("people") → "person". */
  singular(word: string): string;
  /** True when the word is plural, or has no separate plural ("sheep"). */
  isPlural(word: string): boolean;
  /** True when the word is singular, or has no separate plural ("sheep"). */
  isSingular(word: string): boolean;
  /** count(3, "file") → "3 files", count(1, "person") → "1 person". */
  count(n: number, word: string, options?: CountOptions): string;
  /** Adds a plural rule: addPluralRule(/(octop)us$/i, "$1i"). Strings match the whole word. */
  addPluralRule(rule: string | RegExp, replacement: string): void;
  /** Adds a singular rule. */
  addSingularRule(rule: string | RegExp, replacement: string): void;
  /** Adds an irregular pair: addIrregularRule("index", "indexes"). */
  addIrregularRule(singular: string, plural: string): void;
  /** Marks a word or pattern as having no plural: addUncountableRule("kubernetes"). */
  addUncountableRule(word: string | RegExp): void;
}

const isLower = (c: string | undefined) => c !== undefined && c >= "a" && c <= "z";
const isUpper = (c: string | undefined) => c !== undefined && c >= "A" && c <= "Z";

// Where the last word starts: "blog post" → "post", "userProfile" → "Profile", "MyAPI" → "API".
// A backward scan, so long input stays linear. -1 when the text doesn't end with a letter.
function lastWordStart(text: string): number {
  let k = text.length;
  if (isLower(text[k - 1])) {
    while (isLower(text[k - 1])) k--;
    if (isUpper(text[k - 1])) k--;
    return k;
  }
  if (isUpper(text[k - 1])) {
    while (isUpper(text[k - 1])) k--;
    return k;
  }
  return -1;
}

const ACRONYM = /(^|[^A-Z])[A-Z]{2,5}$/;
const ACRONYM_PLURAL = /(^|[^A-Z])[A-Z]{2,5}s$/;

function restoreCase(original: string, word: string): string {
  if (original === original.toLowerCase()) return word.toLowerCase();
  if (original === original.toUpperCase()) return word.toUpperCase();
  if (original.slice(1) === original.slice(1).toLowerCase()) {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }
  // Mixed case (salesPerson): keep the original letters for the part that didn't change.
  let k = 0;
  while (k < original.length && k < word.length && original[k]!.toLowerCase() === word[k]!.toLowerCase()) k++;
  return original.slice(0, k) + word.slice(k).toLowerCase();
}

function applyRules(word: string, rules: readonly Rule[]): string {
  for (const [re, replacement] of rules) {
    if (re.test(word)) return word.replace(re, replacement);
  }
  return word;
}

function toRegExp(rule: string | RegExp): RegExp {
  if (rule instanceof RegExp) return rule;
  return new RegExp(`^${String(rule).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");
}

/** A separate instance with its own custom rules, so libraries don't change each other's results. */
export function createPlurly(): Plurly {
  const toPlural = new Map(IRREGULAR);
  const toSingular = new Map(IRREGULAR.map(([s, p]) => [p, s] as const));
  const uncountable = new Set(UNCOUNTABLE);
  const uncountablePatterns: RegExp[] = [];
  const customPlural: Rule[] = [];
  const customSingular: Rule[] = [];

  const isUncountable = (lower: string) => uncountable.has(lower) || uncountablePatterns.some((re) => re.test(lower));

  function convert(input: unknown, toPluralForm: boolean): string {
    const text = input == null ? "" : String(input);
    if (toPluralForm && ACRONYM.test(text)) return text + "s";
    if (!toPluralForm && ACRONYM_PLURAL.test(text)) return text.slice(0, -1);

    const start = lastWordStart(text);
    if (start < 0) return text;
    const prefix = text.slice(0, start);
    const word = text.slice(start);
    const lower = word.toLowerCase();
    if (isUncountable(lower)) return text;

    const map = toPluralForm ? toPlural : toSingular;
    const other = toPluralForm ? toSingular : toPlural;
    for (const [re, replacement] of toPluralForm ? customPlural : customSingular) {
      if (re.test(lower)) return prefix + restoreCase(word, lower.replace(re, replacement));
    }
    const irregular = map.get(lower);
    if (irregular !== undefined) return prefix + restoreCase(word, irregular);
    if (other.has(lower)) return text; // already in the requested form

    for (const [from, to] of map) {
      const base = toPluralForm ? from : to;
      if (!COMPOUND.has(base) || lower.length <= Math.min(from.length, to.length)) continue;
      if (lower.endsWith(from)) return prefix + restoreCase(word, lower.slice(0, -from.length) + to);
      if (lower.endsWith(to)) return text; // already in the requested form: salespeople
    }

    if (toPluralForm) {
      // Already plural ("cats"): leave it.
      const single = applyRules(lower, SINGULAR_RULES);
      if (single !== lower && applyRules(single, PLURAL_RULES) === lower) return text;
      return prefix + restoreCase(word, applyRules(lower, PLURAL_RULES));
    }
    return prefix + restoreCase(word, applyRules(lower, SINGULAR_RULES));
  }

  const plural = (word: string) => convert(word, true);
  const singular = (word: string) => convert(word, false);

  const api = ((word: string, n?: number, inclusive?: boolean) => {
    const form = n === 1 || n === -1 ? singular(word) : plural(word);
    return inclusive ? `${n} ${form}` : form;
  }) as Plurly;

  api.plural = plural;
  api.singular = singular;
  api.isPlural = (word) => plural(word) === (word == null ? "" : String(word));
  api.isSingular = (word) => singular(word) === (word == null ? "" : String(word));
  api.count = (n, word, options = {}) => {
    const num = Number(n);
    const form = Math.abs(num) === 1 ? singular(word) : plural(word);
    if (options.number === false) return form;
    if (num === 0 && options.zero !== undefined) return `${options.zero} ${form}`;
    const shown = options.locale ? num.toLocaleString(options.locale) : String(num);
    return `${shown} ${form}`;
  };
  api.addPluralRule = (rule, replacement) => void customPlural.unshift([toRegExp(rule), replacement]);
  api.addSingularRule = (rule, replacement) => void customSingular.unshift([toRegExp(rule), replacement]);
  api.addIrregularRule = (s, p) => {
    const single = s.toLowerCase();
    const many = p.toLowerCase();
    toPlural.set(single, many);
    toSingular.set(many, single);
    uncountable.delete(single);
    uncountable.delete(many);
  };
  api.addUncountableRule = (word) => {
    if (word instanceof RegExp) uncountablePatterns.push(word);
    else uncountable.add(String(word).toLowerCase());
  };
  return api;
}

const plurly = createPlurly();

export const plural = plurly.plural;
export const singular = plurly.singular;
export const isPlural = plurly.isPlural;
export const isSingular = plurly.isSingular;
export const count = plurly.count;
export const addPluralRule = plurly.addPluralRule;
export const addSingularRule = plurly.addSingularRule;
export const addIrregularRule = plurly.addIrregularRule;
export const addUncountableRule = plurly.addUncountableRule;

export default plurly;
