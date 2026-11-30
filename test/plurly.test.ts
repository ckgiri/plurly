import { describe, expect, it } from "vitest";
import plurly, { count, createPlurly, isPlural, isSingular, plural, singular } from "../src/index.js";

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

  it("is fast", () => {
    const start = performance.now();
    for (let i = 0; i < 20000; i++) plural(PAIRS[i % PAIRS.length]![0]);
    expect(performance.now() - start).toBeLessThan(500);
    const long = "a".repeat(100000) + "!";
    const t = performance.now();
    plural(long);
    singular(long);
    expect(performance.now() - t).toBeLessThan(200);
  });
});
