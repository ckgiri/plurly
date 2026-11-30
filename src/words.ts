// Built-in English data. Rules are tried in order; the first that matches wins.

export type Rule = readonly [RegExp, string];

/** singular → plural */
export const IRREGULAR: ReadonlyArray<readonly [string, string]> = [
  ["person", "people"], ["man", "men"], ["woman", "women"], ["child", "children"], ["tooth", "teeth"],
  ["foot", "feet"], ["goose", "geese"], ["mongoose", "mongooses"], ["mouse", "mice"], ["louse", "lice"],
  ["blouse", "blouses"], ["ox", "oxen"], ["die", "dice"], ["criterion", "criteria"], ["phenomenon", "phenomena"],
  ["medium", "media"], ["bacterium", "bacteria"], ["curriculum", "curricula"], ["memorandum", "memoranda"],
  ["datum", "data"], ["genus", "genera"], ["corpus", "corpora"], ["octopus", "octopuses"],
  ["leaf", "leaves"], ["loaf", "loaves"], ["thief", "thieves"], ["knife", "knives"], ["wife", "wives"],
  ["life", "lives"], ["wolf", "wolves"], ["half", "halves"], ["self", "selves"], ["shelf", "shelves"],
  ["elf", "elves"], ["calf", "calves"], ["scarf", "scarves"], ["movie", "movies"], ["cookie", "cookies"],
  ["rookie", "rookies"], ["zombie", "zombies"], ["selfie", "selfies"], ["smoothie", "smoothies"],
  ["calorie", "calories"], ["brownie", "brownies"], ["goalie", "goalies"], ["freebie", "freebies"],
  ["hippie", "hippies"], ["prairie", "prairies"], ["pie", "pies"], ["tie", "ties"], ["lie", "lies"],
  ["quiz", "quizzes"], ["axis", "axes"], ["passerby", "passersby"], ["canvas", "canvases"],
  ["this", "these"], ["that", "those"], ["is", "are"], ["was", "were"], ["has", "have"],
];

/** Irregular words that also end longer words: salesperson → salespeople, grandchild → grandchildren. */
export const COMPOUND = new Set(["person", "woman", "child", "tooth", "foot", "goose", "mouse", "movie", "cookie"]);

/** Words with no separate plural form. */
export const UNCOUNTABLE: readonly string[] = [
  "advice", "aircraft", "baggage", "bison", "cattle", "chassis", "clothing", "corps", "deer", "equipment",
  "fish", "furniture", "homework", "information", "jewelry", "knowledge", "luggage", "means", "moose",
  "money", "music", "news", "offspring", "police", "rice", "salmon", "series", "sheep", "shrimp", "species",
  "staff", "swine", "traffic", "trout", "weather", "wildlife", "headquarters", "mathematics", "physics",
  "economics", "athletics", "gymnastics", "pants", "scissors", "jeans", "research", "evidence", "progress",
  "health", "pollution", "garbage", "water", "chess", "aid", "bream", "carp", "cod", "elk", "pike", "tuna",
  // software words
  "data", "metadata", "software", "hardware", "firmware", "middleware", "malware", "spyware", "ransomware",
  "feedback", "analytics", "telemetry", "documentation", "bandwidth", "storage", "infrastructure", "tooling",
  "auth", "debris", "sms", "media", "pokemon", "emoji", "kudos",
];

export const PLURAL_RULES: readonly Rule[] = [
  [/(matr|append)ix$/i, "$1ices"],
  [/(vert|ind)ex$/i, "$1ices"],
  [/(alumn|cact|foc|fung|nucle|radi|stimul|syllab|bacill|hippopotam)us$/i, "$1i"],
  [/(her|potat|tomat|ech|vet|torped|embarg|volcan|mosquit|domin)o$/i, "$1oes"],
  [/(analy|ba|diagno|parenthe|progno|synop|the|cri|hypothe|ellip|oa|empha|paraly)sis$/i, "$1ses"],
  [/(m|l)ouse$/i, "$1ice"],
  [/(quiz)$/i, "$1zes"],
  [/([^aeiouy]|qu)y$/i, "$1ies"],
  [/(x|ch|ss|sh|zz|s)$/i, "$1es"],
  [/$/, "s"],
];

const S_ENDINGS =
  "alias|status|campus|bus|virus|bonus|census|lens|gas|bias|atlas|plus|prospectus|apparatus|nexus|surplus|minus|chorus|circus|genius|walrus|iris|tennis|cosmos|ethos|thermos|asbestos";

export const SINGULAR_RULES: readonly Rule[] = [
  [/(matr|append)ices$/i, "$1ix"],
  [/(vert|ind)ices$/i, "$1ex"],
  [/(alumn|cact|foc|fung|nucle|radi|stimul|syllab|bacill|hippopotam)i$/i, "$1us"],
  [/(her|potat|tomat|ech|vet|torped|embarg|volcan|mosquit|domin)oes$/i, "$1o"],
  [/(analy|ba|diagno|parenthe|progno|synop|the|cri|hypothe|ellip|oa|empha|paraly)ses$/i, "$1sis"],
  [/(m|l)ice$/i, "$1ouse"],
  [/(quiz)zes$/i, "$1"],
  [/([^aeiouy]|qu)ies$/i, "$1y"],
  [new RegExp(`(${S_ENDINGS})(es)?$`, "i"), "$1"],
  [/(x|ch|ss|sh|zz)es$/i, "$1"],
  [/(ss|us|is)$/i, "$1"],
  [/s$/i, ""],
];
