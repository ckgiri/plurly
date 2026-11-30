import { describe, expect, it } from "vitest";
import { plural, singular } from "../src/index.js";
import { BASIC, DIFFERENCES, PLURAL_ONLY, SINGULAR_ONLY } from "./pluralize-list.js";

// Checks plurly against every pair in the pluralize package's own test suite.
// Each case must match, except the documented DIFFERENCES.
describe("pluralize's test list", () => {
  const pluralCases = [...BASIC, ...PLURAL_ONLY];
  const singularCases = [...BASIC, ...SINGULAR_ONLY];

  it("plural: every pair matches, apart from documented differences", () => {
    const wrong = pluralCases
      .filter(([s, p]) => !(`plural ${s}` in DIFFERENCES) && plural(s) !== p)
      .map(([s, p]) => `plural(${s}) → ${plural(s)}, expected ${p}`);
    expect(wrong).toEqual([]);
  });

  it("singular: every pair matches, apart from documented differences", () => {
    const wrong = singularCases
      .filter(([s, p]) => !(`singular ${p}` in DIFFERENCES) && singular(p) !== s)
      .map(([s, p]) => `singular(${p}) → ${singular(p)}, expected ${s}`);
    expect(wrong).toEqual([]);
  });

  it("every documented difference is still a difference", () => {
    // Keeps the list honest: remove an entry once plurly agrees.
    const stale = Object.keys(DIFFERENCES).filter((key) => {
      const [dir, word] = [key.slice(0, key.indexOf(" ")), key.slice(key.indexOf(" ") + 1)];
      const cases = dir === "plural" ? pluralCases.filter(([s]) => s === word) : singularCases.filter(([, p]) => p === word);
      return cases.length === 0 || cases.every(([s, p]) => (dir === "plural" ? plural(s) === p : singular(p) === s));
    });
    expect(stale).toEqual([]);
  });

  it("agrees on at least 97% of cases", () => {
    const total = pluralCases.length + singularCases.length;
    const same =
      pluralCases.filter(([s, p]) => plural(s) === p).length + singularCases.filter(([s, p]) => singular(p) === s).length;
    expect(same / total).toBeGreaterThanOrEqual(0.97);
  });
});
