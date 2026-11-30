import { describe, expect, it } from "vitest";
import { isPlural, isSingular, plural, singular } from "../src/index.js";
import { CORPUS, SAME } from "./corpus.js";

// Each check collects every mismatch, so a failure lists all the words that are wrong at once.
const mismatches = (check: (s: string, p: string) => string | undefined) =>
  CORPUS.map(([s, p]) => check(s, p)).filter((m): m is string => m !== undefined);

const expectForm = (fn: (w: string) => string, input: string, expected: string) =>
  fn(input) === expected ? undefined : `${fn.name}(${input}) → ${fn(input)}, expected ${expected}`;

describe(`corpus of ${CORPUS.length} nouns`, () => {
  it("has no duplicate words", () => {
    const seen = new Set<string>();
    const duplicates = CORPUS.flat().filter((w) => (seen.has(w) ? true : (seen.add(w), false)));
    expect(duplicates).toEqual([]);
    expect(CORPUS.length).toBeGreaterThanOrEqual(600);
  });

  it("plural of each singular", () => {
    expect(mismatches((s, p) => expectForm(plural, s, p))).toEqual([]);
  });

  it("singular of each plural", () => {
    expect(mismatches((s, p) => expectForm(singular, p, s))).toEqual([]);
  });

  it("plurals stay plural", () => {
    expect(mismatches((_, p) => expectForm(plural, p, p))).toEqual([]);
  });

  it("singulars stay singular", () => {
    expect(mismatches((s) => expectForm(singular, s, s))).toEqual([]);
  });

  it("isPlural and isSingular agree", () => {
    expect(
      mismatches((s, p) => (isPlural(p) && isSingular(s) && !isPlural(s) && !isSingular(p) ? undefined : `${s} / ${p}`)),
    ).toEqual([]);
  });

  it.each(SAME)("%s is the same in both forms", (w) => {
    expect(plural(w)).toBe(w);
    expect(singular(w)).toBe(w);
    expect(isPlural(w) && isSingular(w)).toBe(true);
  });
});
