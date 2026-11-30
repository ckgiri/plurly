// Built-in English data. Rules are tried in order; the first that matches wins.

export type Rule = readonly [RegExp, string];

/** -ie words: hoodie → hoodies, not hoody. */
const IE_WORDS = [
  "hoodie", "techie", "foodie", "newbie", "indie", "veggie", "bookie", "junkie", "groupie", "genie", "birdie",
  "necktie", "magpie", "sortie", "cutie", "beanie", "pixie", "budgie", "collie", "reverie", "menagerie", "coterie",
  "rotisserie", "talkie", "goonie", "lassie", "faerie", "quickie", "porkpie", "hogtie", "footsie", "charlie", "auntie",
  "bourgeoisie", "zombie", "eyrie", "lingerie", "boogie", "kiddie", "sweetie", "bootie", "movie",
];

/** -man words with a -men plural: chairman → chairmen. A list, because human, shaman and talisman take -s. */
const MAN_WORDS = [
  "business", "chair", "fire", "police", "sales", "spokes", "gentle", "fisher", "crafts", "post", "sports",
  "camera", "fore", "work", "fresh", "lay", "middle", "horse", "snow", "cave", "milk", "door", "repair", "handy",
  "congress", "states", "watch", "noble", "bats", "English", "French", "Irish", "Scots", "Dutch", "country",
  "kins", "clergy", "journey", "marks", "boat", "lines", "ombuds", "weather", "anchor", "alder", "yeo", "trades",
  "super", "space", "frog", "news", "bogey", "sand", "snow", "sea", "air", "rag", "middle",
];

/** singular → plural */
export const IRREGULAR: ReadonlyArray<readonly [string, string]> = [
  ["person", "people"], ["man", "men"], ["woman", "women"], ["child", "children"], ["tooth", "teeth"],
  ["foot", "feet"], ["goose", "geese"], ["mongoose", "mongooses"], ["mouse", "mice"], ["louse", "lice"],
  ["blouse", "blouses"], ["ox", "oxen"], ["die", "dice"], ["criterion", "criteria"], ["phenomenon", "phenomena"],
  ["medium", "media"], ["bacterium", "bacteria"], ["curriculum", "curricula"], ["memorandum", "memoranda"],
  ["datum", "data"], ["genus", "genera"], ["corpus", "corpora"], ["octopus", "octopuses"],
  ["quantum", "quanta"], ["erratum", "errata"], ["addendum", "addenda"], ["ovum", "ova"], ["locus", "loci"],
  ["codex", "codices"], ["alga", "algae"], ["larva", "larvae"], ["alumna", "alumnae"], ["paisa", "paise"],
  ["leaf", "leaves"], ["loaf", "loaves"], ["thief", "thieves"], ["knife", "knives"], ["wife", "wives"],
  ["life", "lives"], ["wolf", "wolves"], ["half", "halves"], ["self", "selves"], ["shelf", "shelves"],
  ["elf", "elves"], ["calf", "calves"], ["scarf", "scarves"], ["sheaf", "sheaves"], ["movie", "movies"], ["cookie", "cookies"],
  ["rookie", "rookies"], ["zombie", "zombies"], ["selfie", "selfies"], ["smoothie", "smoothies"],
  ["calorie", "calories"], ["brownie", "brownies"], ["goalie", "goalies"], ["freebie", "freebies"],
  ["hippie", "hippies"], ["prairie", "prairies"], ["pie", "pies"], ["tie", "ties"], ["lie", "lies"],
  ["quiz", "quizzes"], ["axis", "axes"], ["passerby", "passersby"], ["canvas", "canvases"],
  ["this", "these"], ["that", "those"], ["is", "are"], ["was", "were"], ["has", "have"],
  ["yes", "yeses"], ["pickaxe", "pickaxes"], ["phobia", "phobias"], ["afterlife", "afterlives"], ["christmas", "christmases"],
  ["vertebra", "vertebrae"], ["stratum", "strata"], ["viscus", "viscera"], ["apex", "apexes"],
  ["uterus", "uteri"], ["stratus", "strati"], ["seraph", "seraphim"], ["cherub", "cherubim"],
  ["hoof", "hooves"], ["wharf", "wharves"],
  // pronouns
  ["i", "we"], ["me", "us"], ["you", "you"], ["he", "they"], ["she", "they"], ["it", "they"], ["him", "them"],
  ["myself", "ourselves"], ["yourself", "yourselves"], ["himself", "themselves"], ["herself", "themselves"],
  ["itself", "themselves"], ["themself", "themselves"], ["my", "our"], ["mine", "ours"], ["his", "their"],
  ...IE_WORDS.map((w) => [w, w + "s"] as const),
  ...MAN_WORDS.map((w) => [w.toLowerCase() + "man", w.toLowerCase() + "men"] as const),
];

/** Irregular words that also end longer words: salesperson → salespeople, housewife → housewives. */
export const COMPOUND = new Set([
  "person", "woman", "child", "tooth", "foot", "goose", "mouse", "movie", "cookie", "wife", "knife", "shelf", "wolf",
]);

/** Words with no separate plural form. */
export const UNCOUNTABLE: readonly string[] = [
  "advice", "aircraft", "baggage", "bison", "cattle", "chassis", "clothing", "corps", "deer", "equipment",
  "fish", "furniture", "homework", "information", "jewelry", "knowledge", "luggage", "means", "moose",
  "money", "music", "news", "offspring", "police", "rice", "salmon", "series", "sheep", "shrimp", "species",
  "staff", "swine", "traffic", "trout", "weather", "wildlife", "headquarters", "mathematics", "physics",
  "economics", "athletics", "gymnastics", "pants", "scissors", "jeans", "research", "evidence", "progress",
  "health", "pollution", "garbage", "water", "chess", "aid", "bream", "carp", "cod", "elk", "pike", "tuna",
  "spacecraft", "hovercraft", "watercraft", "barracks", "crossroads", "innings", "hertz", "yen", "rendezvous",
  "reindeer", "starfish", "shellfish", "swordfish", "shambles", "pliers", "tongs", "tennis", "golf", "measles", "mumps",
  "rabies", "diabetes", "herpes", "billiards", "darts", "pokémon", "pokemon", "sugar", "wheat", "corn",
  // software words
  "data", "metadata", "software", "hardware", "firmware", "middleware", "malware", "spyware", "ransomware",
  "feedback", "analytics", "telemetry", "documentation", "bandwidth", "storage", "infrastructure", "tooling",
  "auth", "debris", "sms", "media", "pokemon", "emoji", "kudos",
];

/** Patterns for words with no separate plural: smallpox, Chinese, adjectives like famous. */
export const UNCOUNTABLE_PATTERNS: readonly RegExp[] = [
  /pox$/,
  /^(chin|japan|portugu|vietnam|sinhal|nepal|burm|taiwan|congol|leban|malt|senegal|sudan|beng|faro|guyan|javan|balin|siam)ese$/,
  /(?<!y)ous$/,
];

/**
 * Other accepted plurals, read back to the singular (plurly writes the dictionary first choice):
 * strata → stratum, seraphim → seraph, hooves → hoof.
 */
export const ALTERNATIVE_PLURALS: ReadonlyArray<readonly [string, string]> = [
  ["polyhedra", "polyhedron"], ["millennia", "millennium"], ["dogmata", "dogma"], ["stigmata", "stigma"],
  ["schemata", "schema"], ["lemmata", "lemma"], ["anathemata", "anathema"], ["stratuses", "stratus"],
  ["seraphs", "seraph"], ["cherubs", "cherub"], ["automata", "automaton"], ["quora", "quorum"], ["uteruses", "uterus"],
  ["monies", "money"], ["moneys", "money"], ["smilies", "smiley"], ["dwarves", "dwarf"], ["hoofs", "hoof"],
  ["wharfs", "wharf"], ["lowlives", "lowlife"], ["bureaux", "bureau"], ["plateaux", "plateau"],
  ["ghettoes", "ghetto"], ["buffaloes", "buffalo"], ["zeroes", "zero"], ["mementoes", "memento"],
  ["mediums", "medium"], ["memorandums", "memorandum"], ["cactuses", "cactus"], ["funguses", "fungus"],
  ["octopi", "octopus"], ["indexes", "index"], ["appendixes", "appendix"], ["matrixes", "matrix"],
  ["vortices", "vortex"], ["formulae", "formula"], ["antennae", "antenna"], ["syllabuses", "syllabus"],
];

/**
 * Phrases whose first word takes the plural: mother-in-law → mothers-in-law, passer-by → passers-by.
 * [ending, the first words it applies to (null for any)]. Hyphens or spaces between the words.
 */
export const HEAD_FIRST: ReadonlyArray<readonly [RegExp, readonly string[] | null]> = [
  [/[- ]in[- ]law$/i, null],
  [/[- ]in[- ]chief$/i, null],
  [/-elect$/i, null],
  [/[- ]by$/i, ["passer", "passers"]],
  [/[- ]up$/i, ["runner", "runners"]],
  [/[- ]on$/i, ["hanger", "hangers", "looker", "lookers"]],
  [/[- ]of[- ]war$/i, ["man", "men"]],
  [/[- ]at[- ]arms$/i, ["man", "men"]],
  [/[- ]in[- ]waiting$/i, ["lady", "ladies"]],
];

// -sis → -ses. "ba" is anchored so database → databases → database.
const SIS = "^ba|analy|diagno|parenthe|progno|synop|the|cri|hypothe|ellip|oa|empha|paraly|neuro|psycho|metamorpho|neme|gene|dialy";

// -ch said like k: stomach → stomachs.
const CH_K = "stomach|epoch|monarch|patriarch|matriarch|oligarch|eunuch|tech|loch|triptych";

export const PLURAL_RULES: readonly Rule[] = [
  [/(matr|append)ix$/i, "$1ices"],
  [/(vert|ind)ex$/i, "$1ices"],
  [/(alumn|cact|foc|fung|nucle|radi|stimul|syllab|bacill|hippopotam)us$/i, "$1i"],
  [/(her|potat|tomat|ech|vet|torped|embarg|volcan|mosquit|domin|tornad|ding|mang|carg|grott|desperad)o$/i, "$1oes"],
  [new RegExp(`(${SIS})sis$`, "i"), "$1ses"],
  [/(m|l)ouse$/i, "$1ice"],
  [/(quiz)$/i, "$1zes"],
  [new RegExp(`(${CH_K})$`, "i"), "$1s"],
  [/([^aeiouy]|qu)y$/i, "$1ies"],
  [/(x|ch|ss|sh|zz|tz|s)$/i, "$1es"],
  [/$/, "s"],
];

const S_ENDINGS =
  "alias|status|campus|(?<!a)bus|syllabus|virus|bonus|census|lens|gas|(?<!o)bias|hippopotamus|platypus|abacus|callus|consensus|nucleus|zeus|octopus|atlas|plus|prospectus|apparatus|nexus|surplus|minus|chorus|circus|genius|walrus|iris|tennis|cosmos|ethos|thermos|asbestos|sinus|fetus|foetus|lotus|caucus|thesaurus|polis|trellis";

// Plurals of words that end in -i or -u: taxis → taxi, menus → menu (not "taxis" and "menus" as singulars).
const I_U_WORDS =
  "taxi|ski|alibi|safari|kiwi|wiki|bikini|martini|tsunami|salami|khaki|yeti|deli|sari|dhoti|chapati|roti|idli|yogi|swami|bindi|rangoli|jalebi|thali|rani|lathi|lungi|menu|guru|^emu|^gnu|tutu|hindu|sadhu";

// Words ending in -che and -sse: caches → cache, not cach.
const CHE_SSE =
  "cach|nich|avalanch|moustach|mustach|quich|clich|crech|tranch|pastich|brioch|ganach|panach|microfich|(?:^|head|tooth|heart|back|ear|stomach)ach|^poss|finess|crevass|impass|mouss";

export const SINGULAR_RULES: readonly Rule[] = [
  [/(matr|append)ices$/i, "$1ix"],
  [/(vert|ind)ices$/i, "$1ex"],
  [/(alumn|cact|foc|fung|nucle|radi|stimul|syllab|bacill|hippopotam)i$/i, "$1us"],
  [/(her|potat|tomat|ech|vet|torped|embarg|volcan|mosquit|domin|tornad|ding|mang|carg|grott|desperad)oes$/i, "$1o"],
  [new RegExp(`(${SIS})ses$`, "i"), "$1sis"],
  [/(^|dor|tit|wood|book|field)(m|l)ice$/i, "$1$2ouse"],
  [/(quiz)zes$/i, "$1"],
  [/([^aeiouy]|qu)ies$/i, "$1y"],
  [new RegExp(`(${CHE_SSE})es$`, "i"), "$1e"],
  [/(eau)s$/i, "$1"],
  [new RegExp(`(${I_U_WORDS})s$`, "i"), "$1"],
  [new RegExp(`(${S_ENDINGS})(es)?$`, "i"), "$1"],
  [/(x|ch|ss|sh|zz|tz)es$/i, "$1"],
  [/(au)s$/i, "$1"],
  [/(ss|us|is)$/i, "$1"],
  [/s$/i, ""],
];
