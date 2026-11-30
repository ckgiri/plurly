// A corpus of common English nouns with their standard dictionary plurals (Merriam-Webster, Oxford).
// Each pair is tested both ways, and each form must stay the same when it is already the target form.
//
// Where a dictionary accepts two plurals, plurly keeps the one it already gave, and the pair is marked
// "also": index → indices (also indexes), cactus → cacti (also cactuses).

type Pairs = ReadonlyArray<readonly [string, string]>;

const everyday: Pairs = [
  ["apple", "apples"], ["banana", "bananas"], ["book", "books"], ["bag", "bags"], ["bed", "beds"],
  ["bird", "birds"], ["boat", "boats"], ["bottle", "bottles"], ["bowl", "bowls"], ["boy", "boys"],
  ["girl", "girls"], ["brother", "brothers"], ["sister", "sisters"], ["mother", "mothers"], ["father", "fathers"],
  ["cake", "cakes"], ["car", "cars"], ["card", "cards"], ["chair", "chairs"], ["table", "tables"],
  ["desk", "desks"], ["door", "doors"], ["window", "windows"], ["floor", "floors"], ["wall", "walls"],
  ["room", "rooms"], ["garden", "gardens"], ["tree", "trees"], ["flower", "flowers"], ["plant", "plants"],
  ["river", "rivers"], ["lake", "lakes"], ["mountain", "mountains"], ["road", "roads"], ["street", "streets"],
  ["bridge", "bridges"], ["building", "buildings"], ["town", "towns"], ["village", "villages"], ["friend", "friends"],
  ["teacher", "teachers"], ["student", "students"], ["doctor", "doctors"], ["nurse", "nurses"], ["farmer", "farmers"],
  ["driver", "drivers"], ["cup", "cups"], ["plate", "plates"], ["spoon", "spoons"], ["fork", "forks"],
  ["pen", "pens"], ["pencil", "pencils"], ["bell", "bells"], ["ball", "balls"], ["toy", "toys"],
  ["game", "games"], ["song", "songs"], ["hand", "hands"], ["arm", "arms"], ["leg", "legs"],
  ["eye", "eyes"], ["ear", "ears"], ["nose", "noses"], ["head", "heads"], ["face", "faces"],
  ["finger", "fingers"], ["hat", "hats"], ["shoe", "shoes"], ["sock", "socks"], ["shirt", "shirts"],
  ["coat", "coats"], ["button", "buttons"], ["ring", "rings"], ["coin", "coins"], ["clock", "clocks"],
  ["phone", "phones"], ["camera", "cameras"], ["lamp", "lamps"], ["candle", "candles"], ["egg", "eggs"],
  ["orange", "oranges"], ["lemon", "lemons"], ["onion", "onions"], ["carrot", "carrots"], ["nut", "nuts"],
  ["bean", "beans"], ["seed", "seeds"], ["cow", "cows"], ["horse", "horses"], ["dog", "dogs"],
  ["pig", "pigs"], ["goat", "goats"], ["hen", "hens"], ["duck", "ducks"], ["lion", "lions"],
  ["tiger", "tigers"], ["bear", "bears"], ["snake", "snakes"], ["frog", "frogs"], ["ant", "ants"],
  ["bee", "bees"], ["spider", "spiders"], ["star", "stars"], ["planet", "planets"], ["cloud", "clouds"],
  ["storm", "storms"], ["week", "weeks"], ["month", "months"], ["year", "years"], ["hour", "hours"],
  ["minute", "minutes"], ["second", "seconds"], ["moment", "moments"], ["idea", "ideas"], ["word", "words"],
  ["name", "names"], ["letter", "letters"], ["house", "houses"], ["home", "homes"], ["school", "schools"],
  ["hospital", "hospitals"], ["market", "markets"], ["shop", "shops"], ["train", "trains"], ["plane", "planes"],
  ["bike", "bikes"], ["bicycle", "bicycles"], ["truck", "trucks"], ["van", "vans"], ["jacket", "jackets"],
  ["glove", "gloves"], ["umbrella", "umbrellas"], ["pillow", "pillows"], ["blanket", "blankets"], ["towel", "towels"],
  ["mirror", "mirrors"], ["kitchen", "kitchens"], ["bathroom", "bathrooms"], ["bedroom", "bedrooms"], ["garage", "garages"],
  ["sofa", "sofas"], ["cushion", "cushions"], ["picture", "pictures"], ["painting", "paintings"], ["poem", "poems"],
  ["novel", "novels"], ["magazine", "magazines"], ["newspaper", "newspapers"], ["holiday", "holidays"], ["birthday", "birthdays"],
  ["gift", "gifts"], ["smile", "smiles"], ["voice", "voices"], ["noise", "noises"], ["dream", "dreams"],
  ["problem", "problems"], ["question", "questions"], ["answer", "answers"], ["reason", "reasons"], ["choice", "choices"],
  ["chance", "chances"], ["mistake", "mistakes"], ["lesson", "lessons"], ["exam", "exams"], ["grade", "grades"],
  ["price", "prices"], ["office", "offices"], ["service", "services"], ["notice", "notices"], ["slice", "slices"],
  ["spice", "spices"], ["juice", "juices"], ["piece", "pieces"], ["place", "places"], ["case", "cases"],
  ["phase", "phases"], ["vase", "vases"], ["course", "courses"], ["purse", "purses"], ["verse", "verses"],
  ["license", "licenses"], ["expense", "expenses"], ["rose", "roses"], ["valve", "valves"], ["curve", "curves"],
  ["nerve", "nerves"], ["groove", "grooves"], ["drive", "drives"], ["wave", "waves"], ["stove", "stoves"],
  ["dove", "doves"], ["cave", "caves"], ["sleeve", "sleeves"], ["toe", "toes"], ["canoe", "canoes"],
  ["oboe", "oboes"], ["foe", "foes"], ["prize", "prizes"], ["size", "sizes"], ["breeze", "breezes"],
  ["human", "humans"], ["shaman", "shamans"], ["talisman", "talismans"], ["specimen", "specimens"], ["omen", "omens"],
  ["abdomen", "abdomens"], ["regimen", "regimens"], ["German", "Germans"], ["Roman", "Romans"], ["Monday", "Mondays"],
];

const withEs: Pairs = [
  ["box", "boxes"], ["fox", "foxes"], ["tax", "taxes"], ["fax", "faxes"], ["bush", "bushes"],
  ["brush", "brushes"], ["dish", "dishes"], ["flash", "flashes"], ["crash", "crashes"], ["match", "matches"],
  ["patch", "patches"], ["batch", "batches"], ["lunch", "lunches"], ["bench", "benches"], ["beach", "beaches"],
  ["coach", "coaches"], ["peach", "peaches"], ["sandwich", "sandwiches"], ["witch", "witches"], ["watch", "watches"],
  ["kiss", "kisses"], ["glass", "glasses"], ["boss", "bosses"], ["dress", "dresses"], ["pass", "passes"],
  ["wish", "wishes"], ["church", "churches"], ["branch", "branches"], ["inch", "inches"], ["ditch", "ditches"],
  ["switch", "switches"], ["sketch", "sketches"], ["speech", "speeches"], ["torch", "torches"], ["wrench", "wrenches"],
  ["rash", "rashes"], ["splash", "splashes"], ["marsh", "marshes"], ["crutch", "crutches"], ["clutch", "clutches"],
  ["bunch", "bunches"], ["punch", "punches"], ["couch", "couches"], ["pouch", "pouches"], ["ranch", "ranches"],
  ["stitch", "stitches"], ["mix", "mixes"], ["hoax", "hoaxes"], ["lynx", "lynxes"], ["buzz", "buzzes"],
  ["waltz", "waltzes"], ["blitz", "blitzes"], ["loss", "losses"], ["business", "businesses"], ["success", "successes"],
  ["witness", "witnesses"], ["princess", "princesses"], ["mattress", "mattresses"], ["compass", "compasses"], ["actress", "actresses"],
  // -ch said like k
  ["stomach", "stomachs"], ["epoch", "epochs"], ["monarch", "monarchs"], ["patriarch", "patriarchs"], ["oligarch", "oligarchs"],
  ["tech", "techs"], ["fintech", "fintechs"],
  // -che and -sse
  ["cache", "caches"], ["niche", "niches"], ["ache", "aches"], ["headache", "headaches"], ["avalanche", "avalanches"],
  ["moustache", "moustaches"], ["mustache", "mustaches"], ["quiche", "quiches"], ["cliche", "cliches"], ["tranche", "tranches"],
  ["posse", "posses"], ["crevasse", "crevasses"], ["impasse", "impasses"], ["finesse", "finesses"],
];

const endingInY: Pairs = [
  ["city", "cities"], ["baby", "babies"], ["lady", "ladies"], ["party", "parties"], ["story", "stories"],
  ["country", "countries"], ["army", "armies"], ["body", "bodies"], ["copy", "copies"], ["enemy", "enemies"],
  ["fly", "flies"], ["cherry", "cherries"], ["berry", "berries"], ["strawberry", "strawberries"], ["puppy", "puppies"],
  ["penny", "pennies"], ["duty", "duties"], ["factory", "factories"], ["battery", "batteries"], ["library", "libraries"],
  ["memory", "memories"], ["ability", "abilities"], ["activity", "activities"], ["facility", "facilities"], ["property", "properties"],
  ["utility", "utilities"], ["entity", "entities"], ["identity", "identities"], ["strategy", "strategies"], ["territory", "territories"],
  ["inventory", "inventories"], ["delivery", "deliveries"], ["salary", "salaries"], ["boundary", "boundaries"], ["registry", "registries"],
  ["capability", "capabilities"], ["vulnerability", "vulnerabilities"], ["reply", "replies"], ["retry", "retries"], ["proxy", "proxies"],
  ["soliloquy", "soliloquies"], ["day", "days"], ["key", "keys"], ["way", "ways"], ["monkey", "monkeys"],
  ["donkey", "donkeys"], ["turkey", "turkeys"], ["valley", "valleys"], ["alley", "alleys"], ["chimney", "chimneys"],
  ["attorney", "attorneys"], ["journey", "journeys"], ["survey", "surveys"], ["display", "displays"], ["array", "arrays"],
  ["delay", "delays"], ["relay", "relays"], ["essay", "essays"], ["tray", "trays"], ["ray", "rays"],
  ["guy", "guys"], ["play", "plays"], ["jockey", "jockeys"], ["alloy", "alloys"], ["gateway", "gateways"],
];

const endingInO: Pairs = [
  ["hero", "heroes"], ["superhero", "superheroes"], ["potato", "potatoes"], ["tomato", "tomatoes"], ["echo", "echoes"],
  ["veto", "vetoes"], ["torpedo", "torpedoes"], ["embargo", "embargoes"], ["domino", "dominoes"],
  ["volcano", "volcanoes"], // also volcanos
  ["mosquito", "mosquitoes"], // also mosquitos
  ["photo", "photos"], ["video", "videos"], ["piano", "pianos"], ["radio", "radios"], ["studio", "studios"],
  ["zoo", "zoos"], ["kangaroo", "kangaroos"], ["tattoo", "tattoos"], ["shampoo", "shampoos"], ["igloo", "igloos"],
  ["kilo", "kilos"], ["logo", "logos"], ["memo", "memos"], ["demo", "demos"], ["ego", "egos"],
  ["typo", "typos"], ["avocado", "avocados"], ["auto", "autos"], ["casino", "casinos"], ["cello", "cellos"],
  ["combo", "combos"], ["condo", "condos"], ["disco", "discos"], ["euro", "euros"], ["patio", "patios"],
  ["ratio", "ratios"], ["portfolio", "portfolios"], ["scenario", "scenarios"], ["stereo", "stereos"], ["solo", "solos"],
  ["soprano", "sopranos"], ["rhino", "rhinos"], ["hippo", "hippos"], ["cameo", "cameos"], ["rodeo", "rodeos"],
  ["burrito", "burritos"], ["taco", "tacos"], ["repo", "repos"], ["todo", "todos"], ["macro", "macros"],
  ["metro", "metros"], ["intro", "intros"], ["promo", "promos"], ["silo", "silos"],
  ["zero", "zeros"], // also zeroes
];

const endingInF: Pairs = [
  ["leaf", "leaves"], ["loaf", "loaves"], ["thief", "thieves"], ["knife", "knives"], ["wife", "wives"],
  ["life", "lives"], ["wolf", "wolves"], ["half", "halves"], ["self", "selves"], ["shelf", "shelves"],
  ["elf", "elves"], ["calf", "calves"], ["sheaf", "sheaves"],
  ["scarf", "scarves"], // also scarfs
  ["housewife", "housewives"], ["midwife", "midwives"], ["penknife", "penknives"], ["bookshelf", "bookshelves"],
  ["werewolf", "werewolves"],
  ["roof", "roofs"], ["chief", "chiefs"], ["belief", "beliefs"], ["proof", "proofs"], ["cliff", "cliffs"],
  ["chef", "chefs"], ["safe", "safes"], ["giraffe", "giraffes"], ["reef", "reefs"], ["gulf", "gulfs"],
  ["brief", "briefs"], ["motif", "motifs"], ["handkerchief", "handkerchiefs"], ["tariff", "tariffs"], ["sheriff", "sheriffs"],
  ["plaintiff", "plaintiffs"], ["cuff", "cuffs"], ["puff", "puffs"], ["bluff", "bluffs"], ["spoof", "spoofs"],
  ["gaffe", "gaffes"], ["carafe", "carafes"], ["layoff", "layoffs"], ["payoff", "payoffs"], ["kickoff", "kickoffs"],
  ["handoff", "handoffs"], ["standoff", "standoffs"], ["playoff", "playoffs"], ["takeoff", "takeoffs"], ["cutoff", "cutoffs"],
  ["olive", "olives"], ["archive", "archives"],
];

const endingInIe: Pairs = [
  ["movie", "movies"], ["cookie", "cookies"], ["rookie", "rookies"], ["zombie", "zombies"], ["selfie", "selfies"],
  ["calorie", "calories"], ["pie", "pies"], ["tie", "ties"], ["lie", "lies"], ["hoodie", "hoodies"],
  ["techie", "techies"], ["foodie", "foodies"], ["newbie", "newbies"], ["indie", "indies"], ["veggie", "veggies"],
  ["bookie", "bookies"], ["junkie", "junkies"], ["groupie", "groupies"], ["genie", "genies"], ["birdie", "birdies"],
  ["necktie", "neckties"], ["magpie", "magpies"], ["sortie", "sorties"], ["cutie", "cuties"], ["beanie", "beanies"],
  ["pixie", "pixies"], ["budgie", "budgies"], ["collie", "collies"], ["reverie", "reveries"], ["menagerie", "menageries"],
  ["coterie", "coteries"], ["rotisserie", "rotisseries"], ["walkie-talkie", "walkie-talkies"],
];

const endingInIOrU: Pairs = [
  ["taxi", "taxis"], ["ski", "skis"], ["alibi", "alibis"], ["safari", "safaris"], ["kiwi", "kiwis"],
  ["wiki", "wikis"], ["bikini", "bikinis"], ["martini", "martinis"], ["tsunami", "tsunamis"], ["salami", "salamis"],
  ["khaki", "khakis"], ["yeti", "yetis"], ["deli", "delis"],
  ["menu", "menus"], ["submenu", "submenus"], ["guru", "gurus"], ["emu", "emus"], ["gnu", "gnus"], ["tutu", "tutus"],
  ["bureau", "bureaus"], // also bureaux
  ["plateau", "plateaus"], // also plateaux
];

const greekAndLatin: Pairs = [
  // -is → -es
  ["analysis", "analyses"], ["basis", "bases"], ["crisis", "crises"], ["diagnosis", "diagnoses"], ["thesis", "theses"],
  ["hypothesis", "hypotheses"], ["parenthesis", "parentheses"], ["synopsis", "synopses"], ["prognosis", "prognoses"], ["axis", "axes"],
  ["oasis", "oases"], ["emphasis", "emphases"], ["paralysis", "paralyses"], ["ellipsis", "ellipses"], ["synthesis", "syntheses"],
  ["neurosis", "neuroses"], ["psychosis", "psychoses"], ["metamorphosis", "metamorphoses"], ["nemesis", "nemeses"], ["genesis", "geneses"],
  ["dialysis", "dialyses"], ["prosthesis", "prostheses"], ["antithesis", "antitheses"],
  // -is → -ises
  ["iris", "irises"], ["metropolis", "metropolises"], ["trellis", "trellises"],
  // -us → -i
  ["cactus", "cacti"], // also cactuses
  ["focus", "foci"], // also focuses
  ["fungus", "fungi"], // also funguses
  ["nucleus", "nuclei"], // also nucleuses
  ["radius", "radii"], // also radiuses
  ["syllabus", "syllabi"], // also syllabuses
  ["stimulus", "stimuli"], ["alumnus", "alumni"], ["bacillus", "bacilli"], ["locus", "loci"],
  ["genus", "genera"], ["corpus", "corpora"],
  ["octopus", "octopuses"], // also octopi
  // -us → -uses
  ["campus", "campuses"], ["bus", "buses"], ["minibus", "minibuses"], ["virus", "viruses"], ["bonus", "bonuses"],
  ["census", "censuses"], ["status", "statuses"], ["chorus", "choruses"], ["circus", "circuses"], ["genius", "geniuses"],
  ["walrus", "walruses"], ["prospectus", "prospectuses"], ["surplus", "surpluses"], ["sinus", "sinuses"], ["fetus", "fetuses"],
  ["lotus", "lotuses"], ["caucus", "caucuses"],
  ["thesaurus", "thesauruses"], // also thesauri
  ["alias", "aliases"], ["atlas", "atlases"], ["bias", "biases"], ["gas", "gases"], ["lens", "lenses"],
  ["canvas", "canvases"],
  // -ix / -ex
  ["matrix", "matrices"], ["appendix", "appendices"], ["vertex", "vertices"], ["codex", "codices"],
  ["index", "indices"], // also indexes
  ["apex", "apexes"], // also apices
  ["prefix", "prefixes"], ["suffix", "suffixes"], ["complex", "complexes"], ["reflex", "reflexes"], ["annex", "annexes"],
  ["duplex", "duplexes"], ["remix", "remixes"],
  // -on → -a
  ["criterion", "criteria"], ["phenomenon", "phenomena"],
  // -um → -a
  ["bacterium", "bacteria"], ["quantum", "quanta"], ["erratum", "errata"], ["addendum", "addenda"], ["ovum", "ova"],
  ["curriculum", "curricula"], // also curriculums
  ["memorandum", "memoranda"], // also memorandums
  ["stadium", "stadiums"], // also stadia
  ["millennium", "millenniums"], // also millennia
  ["album", "albums"], ["premium", "premiums"], ["museum", "museums"], ["forum", "forums"], ["vacuum", "vacuums"],
  // -a → -ae
  ["alga", "algae"], ["larva", "larvae"], ["alumna", "alumnae"],
  ["formula", "formulas"], // also formulae
  ["schema", "schemas"], // also schemata
];

const irregularAndCompound: Pairs = [
  ["person", "people"], ["man", "men"], ["woman", "women"], ["child", "children"], ["tooth", "teeth"],
  ["foot", "feet"], ["goose", "geese"], ["mouse", "mice"], ["louse", "lice"], ["ox", "oxen"],
  ["die", "dice"], ["mongoose", "mongooses"], ["blouse", "blouses"], ["quiz", "quizzes"],
  ["salesperson", "salespeople"], ["grandchild", "grandchildren"], ["stepchild", "stepchildren"], ["godchild", "godchildren"],
  ["schoolchild", "schoolchildren"], ["businesswoman", "businesswomen"], ["chairwoman", "chairwomen"],
  ["policewoman", "policewomen"], ["dormouse", "dormice"], ["passerby", "passersby"],
  ["businessman", "businessmen"], ["chairman", "chairmen"], ["fireman", "firemen"], ["policeman", "policemen"],
  ["salesman", "salesmen"], ["spokesman", "spokesmen"], ["gentleman", "gentlemen"], ["fisherman", "fishermen"],
  ["craftsman", "craftsmen"], ["postman", "postmen"], ["sportsman", "sportsmen"], ["cameraman", "cameramen"],
  ["foreman", "foremen"], ["workman", "workmen"], ["freshman", "freshmen"], ["layman", "laymen"],
  ["middleman", "middlemen"], ["horseman", "horsemen"], ["snowman", "snowmen"], ["caveman", "cavemen"],
  ["milkman", "milkmen"], ["doorman", "doormen"], ["repairman", "repairmen"], ["handyman", "handymen"],
  ["congressman", "congressmen"], ["statesman", "statesmen"], ["watchman", "watchmen"], ["nobleman", "noblemen"],
  ["Englishman", "Englishmen"], ["Frenchman", "Frenchmen"], ["Irishman", "Irishmen"], ["Scotsman", "Scotsmen"],
  ["toothbrush", "toothbrushes"], ["footstep", "footsteps"], ["cupful", "cupfuls"], ["spoonful", "spoonfuls"],
  ["handful", "handfuls"], ["sunflower", "sunflowers"], ["notebook", "notebooks"],
];

const software: Pairs = [
  ["server", "servers"], ["client", "clients"], ["request", "requests"], ["response", "responses"], ["header", "headers"],
  ["token", "tokens"], ["session", "sessions"], ["user", "users"], ["account", "accounts"], ["password", "passwords"],
  ["username", "usernames"], ["database", "databases"], ["codebase", "codebases"], ["row", "rows"], ["column", "columns"],
  ["query", "queries"], ["commit", "commits"], ["merge", "merges"], ["tag", "tags"], ["release", "releases"],
  ["build", "builds"], ["bug", "bugs"], ["issue", "issues"], ["ticket", "tickets"], ["sprint", "sprints"],
  ["epic", "epics"], ["task", "tasks"], ["repository", "repositories"], ["package", "packages"], ["module", "modules"],
  ["plugin", "plugins"], ["dependency", "dependencies"], ["framework", "frameworks"], ["component", "components"], ["widget", "widgets"],
  ["dialog", "dialogs"], ["modal", "modals"], ["tooltip", "tooltips"], ["tab", "tabs"], ["page", "pages"],
  ["layout", "layouts"], ["template", "templates"], ["theme", "themes"], ["font", "fonts"], ["icon", "icons"],
  ["image", "images"], ["pixel", "pixels"], ["shader", "shaders"], ["buffer", "buffers"], ["thread", "threads"],
  ["process", "processes"], ["queue", "queues"], ["stack", "stacks"], ["list", "lists"], ["tuple", "tuples"],
  ["set", "sets"], ["map", "maps"], ["hash", "hashes"], ["regex", "regexes"], ["callback", "callbacks"],
  ["promise", "promises"], ["closure", "closures"], ["function", "functions"], ["method", "methods"], ["class", "classes"],
  ["interface", "interfaces"], ["enum", "enums"], ["struct", "structs"], ["object", "objects"], ["instance", "instances"],
  ["attribute", "attributes"], ["parameter", "parameters"], ["argument", "arguments"], ["variable", "variables"], ["constant", "constants"],
  ["expression", "expressions"], ["statement", "statements"], ["loop", "loops"], ["iteration", "iterations"], ["exception", "exceptions"],
  ["error", "errors"], ["warning", "warnings"], ["log", "logs"], ["metric", "metrics"], ["alert", "alerts"],
  ["dashboard", "dashboards"], ["chart", "charts"], ["graph", "graphs"], ["node", "nodes"], ["edge", "edges"],
  ["cluster", "clusters"], ["container", "containers"], ["pod", "pods"], ["namespace", "namespaces"], ["volume", "volumes"],
  ["secret", "secrets"], ["config", "configs"], ["environment", "environments"], ["endpoint", "endpoints"], ["route", "routes"],
  ["router", "routers"], ["firewall", "firewalls"], ["hotfix", "hotfixes"], ["diff", "diffs"], ["byte", "bytes"],
  ["bit", "bits"], ["kilobyte", "kilobytes"], ["chip", "chips"], ["laptop", "laptops"], ["desktop", "desktops"],
  ["keyboard", "keyboards"], ["monitor", "monitors"], ["printer", "printers"], ["tablet", "tablets"], ["device", "devices"],
  ["sensor", "sensors"], ["bot", "bots"], ["crawler", "crawlers"], ["webhook", "webhooks"], ["daemon", "daemons"],
  ["kernel", "kernels"], ["shell", "shells"], ["script", "scripts"], ["compiler", "compilers"], ["linter", "linters"],
  ["file", "files"], ["folder", "folders"], ["directory", "directories"], ["path", "paths"], ["email", "emails"],
  ["inbox", "inboxes"], ["mailbox", "mailboxes"], ["sandbox", "sandboxes"], ["checkbox", "checkboxes"], ["toolbox", "toolboxes"],
  ["screenshot", "screenshots"], ["workspace", "workspaces"], ["lambda", "lambdas"], ["persona", "personas"], ["quota", "quotas"],
  ["agenda", "agendas"], ["model", "models"], ["dataset", "datasets"], ["prompt", "prompts"],
  ["embedding", "embeddings"], ["vector", "vectors"], ["setting", "settings"], ["notification", "notifications"], ["message", "messages"],
];

const business: Pairs = [
  ["invoice", "invoices"], ["receipt", "receipts"], ["payment", "payments"], ["refund", "refunds"], ["loan", "loans"],
  ["mortgage", "mortgages"], ["asset", "assets"], ["liability", "liabilities"], ["equity", "equities"], ["share", "shares"],
  ["stock", "stocks"], ["bond", "bonds"], ["fund", "funds"], ["dividend", "dividends"], ["fee", "fees"],
  ["budget", "budgets"], ["forecast", "forecasts"], ["quarter", "quarters"], ["profit", "profits"],
  ["margin", "margins"], ["wage", "wages"], ["employee", "employees"], ["employer", "employers"], ["manager", "managers"],
  ["director", "directors"], ["partner", "partners"], ["investor", "investors"], ["shareholder", "shareholders"], ["stakeholder", "stakeholders"],
  ["customer", "customers"], ["vendor", "vendors"], ["supplier", "suppliers"], ["contract", "contracts"], ["deal", "deals"],
  ["lease", "leases"], ["merger", "mergers"], ["acquisition", "acquisitions"], ["subsidiary", "subsidiaries"], ["warehouse", "warehouses"],
  ["company", "companies"], ["enterprise", "enterprises"], ["startup", "startups"], ["currency", "currencies"], ["dollar", "dollars"],
  ["pound", "pounds"], ["cent", "cents"], ["audit", "audits"], ["report", "reports"], ["ledger", "ledgers"],
  ["balance", "balances"], ["debit", "debits"], ["credit", "credits"], ["cheque", "cheques"], ["check", "checks"],
  ["transaction", "transactions"], ["commission", "commissions"], ["policy", "policies"], ["claim", "claims"], ["broker", "brokers"],
  ["agency", "agencies"], ["franchise", "franchises"], ["commodity", "commodities"], ["hedge", "hedges"], ["option", "options"],
  ["category", "categories"], ["address", "addresses"], ["family", "families"], ["meeting", "meetings"], ["deadline", "deadlines"],
];

const indianEnglish: Pairs = [
  ["rupee", "rupees"], ["paisa", "paise"], ["lakh", "lakhs"], ["crore", "crores"], ["batsman", "batsmen"],
  ["sari", "saris"], ["dhoti", "dhotis"], ["kurta", "kurtas"], ["chapati", "chapatis"], ["roti", "rotis"],
  ["samosa", "samosas"], ["dosa", "dosas"], ["idli", "idlis"], ["yogi", "yogis"], ["swami", "swamis"],
  ["sadhu", "sadhus"], ["rickshaw", "rickshaws"], ["tiffin", "tiffins"], ["bungalow", "bungalows"], ["panchayat", "panchayats"],
  ["mantra", "mantras"], ["pundit", "pundits"], ["ashram", "ashrams"], ["chutney", "chutneys"], ["verandah", "verandahs"],
  ["almirah", "almirahs"], ["dupatta", "dupattas"], ["godown", "godowns"], ["bindi", "bindis"], ["rangoli", "rangolis"],
  ["jalebi", "jalebis"], ["thali", "thalis"], ["tabla", "tablas"], ["sitar", "sitars"], ["ghat", "ghats"],
  ["nawab", "nawabs"], ["maharaja", "maharajas"], ["raja", "rajas"], ["rani", "ranis"], ["pandal", "pandals"],
  ["dhaba", "dhabas"], ["paratha", "parathas"], ["challan", "challans"], ["mela", "melas"], ["bhajan", "bhajans"],
  ["chappal", "chappals"], ["wicketkeeper", "wicketkeepers"], ["all-rounder", "all-rounders"],
];

/** Nouns whose plural is the same as the singular. */
export const SAME: readonly string[] = [
  "sheep", "deer", "fish", "moose", "series", "species", "aircraft", "spacecraft", "hovercraft", "offspring",
  "salmon", "trout", "swine", "bison", "shrimp", "cod", "headquarters", "means", "barracks", "crossroads",
  "innings", "chassis", "corps", "hertz", "yen", "rendezvous",
];

export const CORPUS: ReadonlyArray<readonly [string, string]> = [
  ...everyday, ...withEs, ...endingInY, ...endingInO, ...endingInF, ...endingInIe, ...endingInIOrU,
  ...greekAndLatin, ...irregularAndCompound, ...software, ...business, ...indianEnglish,
];
