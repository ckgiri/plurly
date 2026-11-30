import { describe, expect, it } from "vitest";
import plurly, { count, createPlurly, isPlural, isSingular, plural, plurals, singular } from "../src/index.js";

const PAIRS: [string, string][] = [
  ["cat", "cats"], ["box", "boxes"], ["church", "churches"], ["class", "classes"], ["wish", "wishes"],
  ["buzz", "buzzes"], ["bus", "buses"], ["status", "statuses"], ["alias", "aliases"], ["virus", "viruses"],
  ["gas", "gases"], ["lens", "lenses"], ["city", "cities"], ["query", "queries"], ["day", "days"], ["key", "keys"],
  ["person", "people"], ["child", "children"], ["man", "men"], ["woman", "women"], ["mouse", "mice"],
  ["tooth", "teeth"], ["foot", "feet"], ["ox", "oxen"], ["knife", "knives"], ["wife", "wives"], ["life", "lives"],
  ["wolf", "wolves"], ["leaf", "leaves"], ["shelf", "shelves"], ["roof", "roofs"], ["chief", "chiefs"],
  ["belief", "beliefs"], ["hero", "heroes"], ["potato", "potatoes"], ["photo", "photos"], ["video", "videos"],
  ["piano", "pianos"], ["repo", "repos"], ["todo", "todos"], ["cactus", "cacti"], ["focus", "foci"],
  ["analysis", "analyses"], ["crisis", "crises"], ["thesis", "theses"], ["axis", "axes"], ["matrix", "matrices"],
  ["index", "indices"], ["vertex", "vertices"], ["appendix", "appendices"], ["criterion", "criteria"],
  ["phenomenon", "phenomena"], ["quiz", "quizzes"], ["movie", "movies"], ["cookie", "cookies"],
  ["salesperson", "salespeople"], ["grandchild", "grandchildren"], ["human", "humans"], ["album", "albums"],
  ["premium", "premiums"], ["schema", "schemas"], ["user", "users"], ["house", "houses"], ["cause", "causes"],
  ["olive", "olives"], ["archive", "archives"], ["family", "families"], ["policy", "policies"],
  ["category", "categories"], ["address", "addresses"], ["process", "processes"], ["branch", "branches"],
  ["commit", "commits"], ["file", "files"], ["directory", "directories"], ["entry", "entries"],
  ["company", "companies"], ["rupee", "rupees"], ["crore", "crores"], ["lakh", "lakhs"], ["blouse", "blouses"],
];

describe("plural and singular", () => {
  it.each(PAIRS)("%s ↔ %s", (s, p) => {
    expect(plural(s)).toBe(p);
    expect(singular(p)).toBe(s);
  });

  it.each(PAIRS)("leaves %s / %s alone when already in that form", (s, p) => {
    expect(plural(p)).toBe(p);
    expect(singular(s)).toBe(s);
  });
});

describe("uncountable words", () => {
  it.each(["sheep", "fish", "news", "data", "software", "metadata", "feedback", "equipment", "series", "species"])("%s", (w) => {
    expect(plural(w)).toBe(w);
    expect(singular(w)).toBe(w);
    expect(isPlural(w) && isSingular(w)).toBe(true);
  });

  it("doesn't treat words that merely end the same way as uncountable", () => {
    expect(plural("selfish")).toBe("selfishes");
    expect(plural("catfish")).toBe("catfishes");
  });
});

describe("case", () => {
  it.each([
    ["Person", "People"],
    ["PERSON", "PEOPLE"],
    ["userProfile", "userProfiles"],
    ["salesPerson", "salesPeople"],
    ["user_category", "user_categories"],
    ["blog post", "blog posts"],
    ["Blog Post", "Blog Posts"],
    ["order-item", "order-items"],
  ])("%s → %s", (s, p) => {
    expect(plural(s)).toBe(p);
    expect(singular(p)).toBe(s);
  });
});

describe("acronyms", () => {
  it.each([["API", "APIs"], ["URL", "URLs"], ["ID", "IDs"], ["CPU", "CPUs"], ["MyAPI", "MyAPIs"], ["user ID", "user IDs"]])("%s → %s", (s, p) => {
    expect(plural(s)).toBe(p);
    expect(singular(p)).toBe(s);
  });
});

describe("count", () => {
  it.each([
    [1, "file", {}, "1 file"],
    [3, "file", {}, "3 files"],
    [0, "file", {}, "0 files"],
    [0, "file", { zero: "no" }, "no files"],
    [-1, "degree", {}, "-1 degree"],
    [1.5, "hour", {}, "1.5 hours"],
    [1200, "person", { locale: "en-US" }, "1,200 people"],
    [120000, "rupee", { locale: "en-IN" }, "1,20,000 rupees"],
    [3, "child", { number: false }, "children"],
  ] as const)("count(%s, %s)", (n, word, options, expected) => {
    expect(count(n, word, options)).toBe(expected);
  });
});

describe("pluralize-style default export", () => {
  it("works like pluralize(word, count, inclusive)", () => {
    expect(plurly("test")).toBe("tests");
    expect(plurly("test", 1)).toBe("test");
    expect(plurly("test", 0)).toBe("tests");
    expect(plurly("test", 5, true)).toBe("5 tests");
    expect(plurly("test", 1, true)).toBe("1 test");
    expect(plurly.singular("tests")).toBe("test");
    expect(plurly.isPlural("tests")).toBe(true);
  });
});

describe("custom rules", () => {
  it("irregular", () => {
    const p = createPlurly();
    p.addIrregularRule("index", "indexes");
    expect(p.plural("index")).toBe("indexes");
    expect(p.singular("indexes")).toBe("index");
    expect(plural("index")).toBe("indices"); // other instances unchanged
  });

  it("plural and singular rules", () => {
    const p = createPlurly();
    p.addPluralRule(/(octop)us$/i, "$1i");
    p.addSingularRule(/(octop)i$/i, "$1us");
    expect(p.plural("octopus")).toBe("octopi");
    expect(p.singular("octopi")).toBe("octopus");
    p.addPluralRule("gex", "gexen");
    expect(p.plural("gex")).toBe("gexen");
    expect(p.plural("regex")).toBe("regexes");
  });

  it("uncountable", () => {
    const p = createPlurly();
    p.addUncountableRule("kubernetes");
    p.addUncountableRule(/pok[eé]mon$/i);
    expect(p.plural("kubernetes")).toBe("kubernetes");
    expect(p.plural("Pokemon")).toBe("Pokemon");
  });

  it("irregular overrides an uncountable word", () => {
    const p = createPlurly();
    p.addIrregularRule("staff", "staffs");
    expect(p.plural("staff")).toBe("staffs");
  });
});

describe("odd input", () => {
  it.each(["", "123", "!!!", " "])("%j stays the same", (w) => {
    expect(plural(w)).toBe(w);
    expect(singular(w)).toBe(w);
  });

  it("never throws", () => {
    for (const w of [undefined, null, 42, {}] as unknown as string[]) {
      expect(() => plural(w)).not.toThrow();
      expect(() => singular(w)).not.toThrow();
    }
    expect(plural(undefined as unknown as string)).toBe("");
  });

  // Best of 3 runs: ignores one-off pauses (GC, a busy machine) but still catches slow algorithms.
  const best = (fn: () => void) => {
    let min = Infinity;
    for (let run = 0; run < 3; run++) {
      const start = performance.now();
      fn();
      min = Math.min(min, performance.now() - start);
    }
    return min;
  };

  it("is fast", () => {
    expect(best(() => {
      for (let i = 0; i < 20000; i++) plural(PAIRS[i % PAIRS.length]![0]);
    })).toBeLessThan(500);
    const long = "a".repeat(100000) + "!";
    expect(best(() => {
      plural(long);
      singular(long);
    })).toBeLessThan(200);
  });
});

describe("phrases where the first word changes", () => {
  it.each([
    ["mother-in-law", "mothers-in-law"],
    ["brother-in-law", "brothers-in-law"],
    ["son in law", "sons in law"],
    ["Daughter-In-Law", "Daughters-In-Law"],
    ["my sister-in-law", "my sisters-in-law"],
    ["editor-in-chief", "editors-in-chief"],
    ["commander in chief", "commanders in chief"],
    ["passer-by", "passers-by"],
    ["runner-up", "runners-up"],
    ["hanger-on", "hangers-on"],
    ["looker-on", "lookers-on"],
    ["man-of-war", "men-of-war"],
    ["man-at-arms", "men-at-arms"],
    ["lady-in-waiting", "ladies-in-waiting"],
    ["president-elect", "presidents-elect"],
  ])("%s ↔ %s", (s, p) => {
    expect(plural(s)).toBe(p);
    expect(singular(p)).toBe(s);
    expect(plural(p)).toBe(p);
    expect(singular(s)).toBe(s);
  });

  it.each([
    ["follow-up", "follow-ups"],
    ["pin-up", "pin-ups"],
    ["add-on", "add-ons"],
    ["log in", "log ins"],
    ["warm-up", "warm-ups"],
  ])("leaves other phrases to the last word: %s → %s", (s, p) => {
    expect(plural(s)).toBe(p);
    expect(singular(p)).toBe(s);
  });
});

describe("near misses", () => {
  it.each([
    ["slice", "slices"], ["splice", "splices"], ["accomplice", "accomplices"], ["teach", "teaches"],
    ["reach", "reaches"], ["arch", "arches"], ["march", "marches"], ["specimen", "specimens"],
    ["human", "humans"], ["abuse", "abuses"], ["database", "databases"], ["base", "bases"],
  ])("plural(%s) → %s", (s, p) => {
    expect(plural(s)).toBe(p);
  });

  it.each([
    ["teaches", "teach"], ["reaches", "reach"], ["arches", "arch"], ["beaches", "beach"],
    ["coaches", "coach"], ["abuses", "abuse"], ["causes", "cause"], ["clauses", "clause"],
    ["olives", "olive"], ["puppies", "puppy"], ["cities", "city"], ["bases", "basis"],
  ])("singular(%s) → %s", (p, s) => {
    expect(singular(p)).toBe(s);
  });
});

describe("count options", () => {
  it.each([
    [0, "file", { words: true }, "no files"],
    [1, "file", { words: true }, "one file"],
    [2, "file", { words: true }, "two files"],
    [10, "person", { words: true }, "ten people"],
    [11, "file", { words: true }, "11 files"],
    [2.5, "hour", { words: true }, "2.5 hours"],
    [-2, "degree", { words: true }, "-2 degrees"],
    [0, "file", { words: true, zero: "zero" }, "zero files"],
    [1200, "person", { compact: true }, "1.2K people"],
    [1500000, "user", { compact: true }, "1.5M users"],
    [1, "user", { compact: true }, "1 user"],
    [120000, "rupee", { compact: true, locale: "en-IN" }, "1.2L rupees"],
    [3, "file", { words: true, compact: true }, "three files"],
    [1200, "file", { locale: "not a locale!" }, "1200 files"],
    [1200, "file", { compact: true, locale: "not a locale!" }, "1200 files"],
  ] as const)("count(%s, %s, %o)", (n, word, options, expected) => {
    expect(count(n, word, options)).toBe(expected);
  });

  it("never throws on odd options", () => {
    expect(count(3, "file", null as unknown as undefined)).toBe("3 files");
    expect(count(3, "file", "x" as unknown as undefined)).toBe("3 files");
  });
});

describe("plurals template tag", () => {
  const n = 3;
  it.each([
    [plurals`You have ${3} new message`, "You have 3 new messages"],
    [plurals`You have ${1} new messages`, "You have 1 new message"],
    [plurals`${0} file`, "0 files"],
    [plurals`${1} person`, "1 person"],
    [plurals`${n} person`, "3 people"],
    [plurals`${2} item selected`, "2 items selected"],
    [plurals`${5} file in ${1} folder`, "5 files in 1 folder"],
    [plurals`${2} day ago`, "2 days ago"],
    [plurals`${4} task left.`, "4 tasks left."],
    [plurals`${2} mother-in-law`, "2 mothers-in-law"],
    [plurals`Found ${2} API`, "Found 2 APIs"],
    [plurals`${3}% done`, "3% done"],
    [plurals`${2} of the file`, "2 of the file"],
    [plurals`${BigInt(2)} byte`, "2 bytes"],
    [plurals`${"3"} file`, "3 file"],
  ])("%s", (actual, expected) => {
    expect(actual).toBe(expected);
  });

  it("explicit forms", () => {
    expect(plurals`${3} {person|people}`).toBe("3 people");
    expect(plurals`${1} {person|people}`).toBe("1 person");
    expect(plurals`${2} file {was|were} deleted`).toBe("2 files were deleted");
    expect(plurals`There {is|are} ${1} file`).toBe("There is 1 file");
    expect(plurals`There {is|are} ${4} file`).toBe("There are 4 files");
    expect(plurals`{a|b} and no number`).toBe("{a|b} and no number");
  });

  it("formats numbers for a locale", () => {
    expect(plurals.locale("en-IN")`${120000} rupee`).toBe("1,20,000 rupees");
    expect(plurals.locale("en-US")`${1200} person`).toBe("1,200 people");
    expect(plurals.locale("not a locale!")`${1200} person`).toBe("1200 people");
  });

  it("uses the instance's own rules", () => {
    const p = createPlurly();
    p.addIrregularRule("index", "indexes");
    expect(p.plurals`${2} index`).toBe("2 indexes");
  });

  it("never throws", () => {
    const bad = { toString: () => { throw new Error("no"); } };
    expect(() => plurals`${bad} ${2} file`).not.toThrow();
    expect(plurals`${bad} ${2} file`).toBe(" 2 files");
    expect(() => (plurals as unknown as (x: unknown) => string)(undefined)).not.toThrow();
    const long = "word ".repeat(50000);
    const t = performance.now();
    (plurals as unknown as (s: string[], v: number) => string)(["", long], 2);
    expect(performance.now() - t).toBeLessThan(500);
  });
});
