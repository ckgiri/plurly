import {
  ALTERNATIVE_PLURALS,
  COMPOUND,
  HEAD_FIRST,
  IRREGULAR,
  PLURAL_RULES,
  SINGULAR_RULES,
  UNCOUNTABLE,
  UNCOUNTABLE_PATTERNS,
  type Rule,
} from "./words.js";

export interface CountOptions {
  /** Word to use for zero: count(0, "file", { zero: "no" }) → "no files". */
  zero?: string;
  /** Format the number for a locale: "en-US" → "1,200", "en-IN" → "1,20,000". */
  locale?: string;
  /** Leave the number out: count(3, "file", { number: false }) → "files". */
  number?: boolean;
  /** Spell out 0 to 10: count(2, "file", { words: true }) → "two files", 0 → "no files". */
  words?: boolean;
  /** Short numbers: count(1200, "person", { compact: true }) → "1.2K people". Uses `locale`, or "en". */
  compact?: boolean;
}

/** A template tag that makes words agree with the numbers before them. */
export interface PluralsTag {
  /** plurals`You have ${3} new message` → "You have 3 new messages". */
  (strings: TemplateStringsArray, ...values: unknown[]): string;
  /** A tag that formats numbers for a locale: plurals.locale("en-IN")`${120000} rupee` → "1,20,000 rupees". */
  locale(locale: string): PluralsTag;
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
  /** Template tag: plurals`${n} file` → "3 files"; plurals`${n} {person|people}` for explicit forms. */
  plurals: PluralsTag;
  /** Adds a plural rule: addPluralRule(/(octop)us$/i, "$1i"). Strings match the whole word. */
  addPluralRule(rule: string | RegExp, replacement: string): void;
  /** Adds a singular rule. */
  addSingularRule(rule: string | RegExp, replacement: string): void;
  /** Adds an irregular pair: addIrregularRule("index", "indexes"). */
  addIrregularRule(singular: string, plural: string): void;
  /** Marks a word or pattern as having no plural: addUncountableRule("kubernetes"). */
  addUncountableRule(word: string | RegExp): void;
}

// Letters in any alphabet, so accented words like "pokémon" are one word. ASCII takes the fast path.
const LOWER = /\p{Ll}/u;
const UPPER = /\p{Lu}/u;
const isLower = (c: string | undefined) =>
  c !== undefined && ((c >= "a" && c <= "z") || (c > "~" && LOWER.test(c)));
const isUpper = (c: string | undefined) =>
  c !== undefined && ((c >= "A" && c <= "Z") || (c > "~" && UPPER.test(c)));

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
// Names that end in a digit: MP3 → MP3s, Order2 → Order2s. A backward scan, so long input stays linear.
function endsInDigitName(text: string): boolean {
  let k = text.length - 1;
  if (!(text[k]! >= "0" && text[k]! <= "9")) return false;
  while (k >= 0 && /[A-Za-z0-9]/.test(text[k]!)) {
    if (isLower(text[k]) || isUpper(text[k])) return true;
    k--;
  }
  return false;
}
const ALTERNATIVE = new Map(ALTERNATIVE_PLURALS);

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

// Where the ending of a head-first phrase starts: "mother-in-law" → 6, so "mother" changes. -1 if none.
function headFirstEnd(text: string): number {
  for (const [ending, heads] of HEAD_FIRST) {
    const match = ending.exec(text);
    if (!match) continue;
    const head = text.slice(0, match.index);
    const start = lastWordStart(head);
    if (start < 0) continue;
    if (heads && !heads.includes(head.slice(start).toLowerCase())) continue;
    return match.index;
  }
  return -1;
}

const SMALL_NUMBERS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

function formatCount(num: number, options: CountOptions): string {
  if (options.words && Number.isInteger(num) && num >= 0 && num <= 10) return SMALL_NUMBERS[num]!;
  try {
    if (options.compact) return new Intl.NumberFormat(options.locale || "en", { notation: "compact" }).format(num);
    if (options.locale) return num.toLocaleString(options.locale);
  } catch {
    // Unknown locale: plain digits.
  }
  return String(num);
}

// Words that end the phrase after a number in plurals``, so "${n} file in the folder" changes "file".
const LINKING = new Set([
  "a", "an", "the", "of", "in", "on", "at", "to", "for", "from", "with", "by", "into", "and", "or", "but", "nor",
  "per", "than", "is", "are", "was", "were", "be", "been", "has", "have", "had", "will", "would", "can", "could",
  "should", "may", "might", "must", "do", "does", "did", "that", "which", "who", "this", "these", "those", "it",
  "its", "your", "my", "our", "their", "his", "her", "left", "ago", "remaining", "pending", "missing", "waiting",
  "running", "online", "offline", "available", "ready",
]);

// A linking word, or a past participle like "selected" or "deleted" (but not "speed" or "seabed").
const isLinking = (lower: string) =>
  LINKING.has(lower) || (lower.length >= 5 && lower.endsWith("ed") && !lower.endsWith("eed") && !lower.endsWith("bed"));

const isLetter = (c: string | undefined) => isLower(c) || isUpper(c);

// {one|many}: explicit forms in plurals``.
const EXPLICIT = /\{([^{}|]*)\|([^{}|]*)\}/g;

const isOne = (value: unknown) => value === 1 || value === -1 || value === BigInt(1) || value === BigInt(-1);

const toText = (value: unknown) => {
  try {
    return String(value);
  } catch {
    return "";
  }
};

function toRegExp(rule: string | RegExp): RegExp {
  if (rule instanceof RegExp) return rule;
  return new RegExp(`^${String(rule).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");
}

/** A separate instance with its own custom rules, so libraries don't change each other's results. */
export function createPlurly(): Plurly {
  const toPlural = new Map(IRREGULAR);
  const toSingular = new Map(IRREGULAR.map(([s, p]) => [p, s] as const));
  const uncountable = new Set(UNCOUNTABLE);
  const uncountablePatterns: RegExp[] = [...UNCOUNTABLE_PATTERNS];
  const customPlural: Rule[] = [];
  const customSingular: Rule[] = [];

  const isUncountable = (lower: string) => uncountable.has(lower) || uncountablePatterns.some((re) => re.test(lower));
  // Capitals that spell a known word (STAFF, SHEEP, CHILD) follow word rules, not the acronym rule.
  const isKnownWord = (word: string) => {
    const lower = word.toLowerCase();
    return lower.length >= 3 && (isUncountable(lower) || toPlural.has(lower) || toSingular.has(lower));
  };

  function convert(input: unknown, toPluralForm: boolean): string {
    const text = input == null ? "" : String(input);
    const headEnd = headFirstEnd(text);
    if (headEnd > 0) return convert(text.slice(0, headEnd), toPluralForm) + text.slice(headEnd);
    if (toPluralForm && ACRONYM.test(text) && !isKnownWord(text.slice(lastWordStart(text)))) return text + "s";
    if (!toPluralForm && ACRONYM_PLURAL.test(text)) return text.slice(0, -1);

    const start = lastWordStart(text);
    if (start < 0) return toPluralForm && endsInDigitName(text) ? text + "s" : text;
    const prefix = text.slice(0, start);
    const word = text.slice(start);
    const lower = word.toLowerCase();
    if (isUncountable(lower)) return text;

    const map = toPluralForm ? toPlural : toSingular;
    const other = toPluralForm ? toSingular : toPlural;
    for (const [re, replacement] of toPluralForm ? customPlural : customSingular) {
      if (re.test(lower)) return prefix + restoreCase(word, lower.replace(re, replacement));
    }
    // "I" is always a capital, so it can't follow the usual case rules.
    if (lower === "i" && toPluralForm) return prefix + (word === "I" ? "we" : "WE");
    if (lower === "we" && !toPluralForm) return prefix + "I";
    const irregular = map.get(lower);
    if (irregular !== undefined) return prefix + restoreCase(word, irregular);
    if (other.has(lower)) return text; // already in the requested form
    const alternative = ALTERNATIVE.get(lower);
    if (alternative !== undefined) return toPluralForm ? text : prefix + restoreCase(word, alternative);

    for (const base of COMPOUND) {
      const many = toPlural.get(base);
      if (many === undefined) continue;
      const from = toPluralForm ? base : many;
      const to = toPluralForm ? many : base;
      if (lower.length <= Math.min(from.length, to.length)) continue;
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

  // After a number, the phrase runs to punctuation, a brace, the end of the text or a linking word.
  // Its last word agrees with the number: "${n} new message" → "3 new messages".
  function agree(text: string, one: boolean): string {
    let i = 0;
    let start = -1;
    let end = -1;
    while (i < text.length) {
      const c = text[i];
      const code = text.charCodeAt(i);
      if (code === 32 || code === 9) {
        // space or tab
        i++;
        continue;
      }
      if (!isLetter(c)) {
        if (c === "{" && start < 0) return text; // explicit forms right after the number: "${n} {person|people}"
        break;
      }
      let j = i + 1;
      while (isLetter(text[j]) || (text[j] === "-" && isLetter(text[j + 1]))) j++;
      if (isLinking(text.slice(i, j).toLowerCase())) break;
      start = i;
      end = j;
      i = j;
    }
    if (start < 0) return text;
    const word = text.slice(start, end);
    return text.slice(0, start) + (one ? singular(word) : plural(word)) + text.slice(end);
  }

  function makeTag(format: (n: number | bigint) => string): PluralsTag {
    const tag = ((strings: TemplateStringsArray, ...values: unknown[]) => {
      try {
        // {one|many} before any number agrees with the first number.
        const first = values.find((v) => typeof v === "number" || typeof v === "bigint");
        let one: boolean | undefined = first === undefined ? undefined : isOne(first);
        let out = "";
        for (let k = 0; k < strings.length; k++) {
          let text = toText(strings[k] ?? "");
          if (k > 0) {
            const value = values[k - 1];
            if (typeof value === "number" || typeof value === "bigint") {
              one = isOne(value);
              out += format(value);
              text = agree(text, one);
            } else {
              out += toText(value);
            }
          }
          if (one !== undefined) {
            const chosen = one;
            text = text.replace(EXPLICIT, (_, single: string, many: string) => (chosen ? single : many));
          }
          out += text;
        }
        return out;
      } catch {
        return "";
      }
    }) as PluralsTag;
    tag.locale = (locale) => {
      let formatter: Intl.NumberFormat | undefined;
      try {
        formatter = new Intl.NumberFormat(locale);
      } catch {
        formatter = undefined; // unknown locale: plain digits
      }
      return makeTag((n) => (formatter ? formatter.format(n) : String(n)));
    };
    return tag;
  }

  const api = ((word: string, n?: number, inclusive?: boolean) => {
    const form = n === 1 || n === -1 ? singular(word) : plural(word);
    return inclusive ? `${n} ${form}` : form;
  }) as Plurly;

  api.plural = plural;
  api.singular = singular;
  api.isPlural = (word) => plural(word) === (word == null ? "" : String(word));
  api.isSingular = (word) => singular(word) === (word == null ? "" : String(word));
  api.count = (n, word, options) => {
    const o: CountOptions = options ?? {};
    const num = Number(n);
    const form = Math.abs(num) === 1 ? singular(word) : plural(word);
    if (o.number === false) return form;
    if (num === 0 && o.zero !== undefined) return `${o.zero} ${form}`;
    return `${formatCount(num, o)} ${form}`;
  };
  api.plurals = makeTag(String);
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
export const plurals = plurly.plurals;
export const addPluralRule = plurly.addPluralRule;
export const addSingularRule = plurly.addSingularRule;
export const addIrregularRule = plurly.addIrregularRule;
export const addUncountableRule = plurly.addUncountableRule;

export default plurly;
