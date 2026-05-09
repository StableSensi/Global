const REGIONS = [
  { key: "uk", name: "UK", page: "uk.html" },
  { key: "nordics", name: "Nordics", page: "nordics.html" },
  { key: "western-europe", name: "Western Europe", page: "western-europe.html" },
  { key: "central-europe", name: "Central Europe", page: "central-europe.html" },
  { key: "southern-europe", name: "Southern Europe", page: "southern-europe.html" }
];

const MARKET_OVERVIEW = [
  {
    regionKey: "uk",
    country: "United Kingdom",
    regulator: "UK Gambling Commission",
    licenceType: "Remote casino, betting, bingo, poker and software licences",
    sourceUrl: "https://www.gamblingcommission.gov.uk/public-register",
    dataStatus: "Pending extraction",
    notes: "Use public register to extract remote operating licence holders, activities and trading names."
  },
  {
    regionKey: "nordics",
    country: "Denmark",
    regulator: "Spillemyndigheden",
    licenceType: "Online casino, betting, limited online casino",
    sourceUrl: "https://www.spillemyndigheden.dk/en/licence-holders",
    dataStatus: "Source coverage added",
    notes: "Initial operator and domain rows added. Licence numbers and financial contacts remain to verify."
  },
  {
    regionKey: "nordics",
    country: "Sweden",
    regulator: "Spelinspektionen",
    licenceType: "Commercial online gambling, betting, gaming software",
    sourceUrl: "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    dataStatus: "Pending extraction",
    notes: "Extract licensed companies and covered licence categories from official licence-holder page."
  },
  {
    regionKey: "southern-europe",
    country: "Malta",
    regulator: "Malta Gaming Authority",
    licenceType: "B2C gaming services, B2B critical gaming supply",
    sourceUrl: "https://www.mga.org.mt/licensee-hub/licensee-register/",
    dataStatus: "Pending extraction",
    notes: "Use MGA register to map legal entity, approved domains, licence type and status."
  },
  {
    regionKey: "british-isles",
    country: "Gibraltar",
    regulator: "Gibraltar Gambling Division",
    licenceType: "Remote gambling licences",
    sourceUrl: "https://www.gibraltar.gov.gi/finance-gaming-and-regulations/remote-gambling",
    dataStatus: "Pending extraction",
    notes: "Regulator page is the source hub. Confirm whether a current downloadable operator list is available."
  },
  {
    regionKey: "british-isles",
    country: "Isle of Man",
    regulator: "Gambling Supervision Commission",
    licenceType: "Online gambling licences",
    sourceUrl: "https://www.gov.im/categories/business-and-industries/gambling-and-e-gaming/gambling-supervision-commission/licence-holders/",
    dataStatus: "Pending extraction",
    notes: "Extract licence holder names and licence class from official Isle of Man list."
  },
  {
    regionKey: "western-europe",
    country: "Netherlands",
    regulator: "Kansspelautoriteit",
    licenceType: "Remote games of chance",
    sourceUrl: "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    dataStatus: "Pending extraction",
    notes: "Use legal online games of chance page and KSA register references for operator/domain validation."
  },
  {
    regionKey: "southern-europe",
    country: "Spain",
    regulator: "DGOJ",
    licenceType: "Online gambling general and singular licences",
    sourceUrl: "https://www.ordenacionjuego.es/es/operadores/buscar",
    dataStatus: "Pending extraction",
    notes: "Use official operator search to extract entities, licence modalities and domain details."
  },
  {
    regionKey: "southern-europe",
    country: "Italy",
    regulator: "ADM",
    licenceType: "Remote gambling concessions",
    sourceUrl: "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    dataStatus: "Pending extraction",
    notes: "Extract remote gambling concessionaires and authorized sites from ADM lists."
  },
  {
    regionKey: "central-europe",
    country: "Germany",
    regulator: "GGL",
    licenceType: "Online slots, poker, betting and licensed gambling offers",
    sourceUrl: "https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist",
    dataStatus: "Pending extraction",
    notes: "Use GGL whitelist to identify permitted online operators and covered verticals."
  },
  {
    regionKey: "southern-europe",
    country: "Portugal",
    regulator: "SRIJ",
    licenceType: "Online games and betting licences",
    sourceUrl: "https://www.srij.turismodeportugal.pt/pt/jogo-online/entidades-licenciadas/",
    dataStatus: "Pending extraction",
    notes: "Extract licensed entities, websites and licence categories from official SRIJ page."
  },
  {
    regionKey: "western-europe",
    country: "Belgium",
    regulator: "Belgian Gaming Commission",
    licenceType: "A+, B+ and F1+ online licences",
    sourceUrl: "https://gamingcommission.be/en",
    dataStatus: "Pending extraction",
    notes: "Use Belgian Gaming Commission licence-holder sections and verify online licence extensions."
  },
  {
    regionKey: "western-europe",
    country: "France",
    regulator: "ANJ",
    licenceType: "Online sports betting, horse betting and poker",
    sourceUrl: "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    dataStatus: "Pending extraction",
    notes: "France does not license online casino in the same way as some markets. Separate verticals carefully."
  },
  {
    regionKey: "central-europe",
    country: "Switzerland",
    regulator: "ESBK / Gespa",
    licenceType: "Online casino extensions, lotteries and sports betting",
    sourceUrl: "https://www.esbk.admin.ch/esbk/en/home.html",
    dataStatus: "Pending extraction",
    notes: "Use ESBK for online casino extensions and Gespa for lotteries/sports betting where relevant."
  },
  {
    regionKey: "baltics",
    country: "Estonia",
    regulator: "EMTA",
    licenceType: "Remote gambling activity licences and operating permits",
    sourceUrl: "https://www.emta.ee/en/business-client/registration-business/gambling/licences-and-operating-permits",
    dataStatus: "Pending extraction",
    notes: "Extract operators from activity licence and operating permit lists."
  },
  {
    regionKey: "baltics",
    country: "Latvia",
    regulator: "IAUI",
    licenceType: "Interactive gambling licences",
    sourceUrl: "https://www.iaui.gov.lv/en/licensed-companies",
    dataStatus: "Pending extraction",
    notes: "Use licensed companies list and identify interactive gambling operators/domains."
  },
  {
    regionKey: "baltics",
    country: "Lithuania",
    regulator: "Gaming Control Authority",
    licenceType: "Remote gambling licences and permits",
    sourceUrl: "https://lpt.lrv.lt/en/",
    dataStatus: "Pending extraction",
    notes: "Use official authority lists for companies permitted to organise remote gambling."
  },
  {
    regionKey: "eastern-europe",
    country: "Romania",
    regulator: "ONJN",
    licenceType: "Online gambling class 1 and related licences",
    sourceUrl: "https://onjn.gov.ro/",
    dataStatus: "Pending extraction",
    notes: "Extract from ONJN approved operator lists and confirm class/category fields."
  },
  {
    regionKey: "eastern-europe",
    country: "Bulgaria",
    regulator: "NRA",
    licenceType: "Online gambling licences",
    sourceUrl: "https://nra.bg/wps/portal/nra/registers-i-spisaci/hazard",
    dataStatus: "Pending extraction",
    notes: "Use NRA gambling registers and separate online licences from land-based permissions."
  },
  {
    regionKey: "southern-europe",
    country: "Greece",
    regulator: "Hellenic Gaming Commission",
    licenceType: "Online betting and other online games of chance",
    sourceUrl: "https://www.gamingcommission.gov.gr/index.php/en/",
    dataStatus: "Pending extraction",
    notes: "Use HGC licence-holder lists and validate current licence status before use."
  }
];

const DENMARK_OPERATORS = [
  ["25syv A/S", ["25syv"], ["bet25.dk", "casinoGo.dk", "derby25.dk", "rod25.dk", "roed25.dk", "rød25.dk"], "Online casino, Betting"],
  ["888 Denmark Limited", ["888"], ["888.dk", "888casino.dk", "888poker.dk", "888sport.dk"], "Online casino, Betting"],
  ["Apollo Entertainment Limited", ["Casino Action"], ["casinoaction.dk"], "Online casino"],
  ["Betfair International Plc", ["Betfair"], ["betfair.com", "betfair.dk"], "Online casino, Betting"],
  ["Bingo.dk ApS", ["Bingo.dk"], ["bingo.dk"], "Online casino limited"],
  ["Blueberry Denmark Limited", ["Mr Vegas", "Videoslots", "Mega Riches"], ["mrvegas.com/da", "mrvegas.dk", "videoslots.com", "megariches.dk", "megariches.com"], "Online casino"],
  ["BM Solutions DK Ltd", ["Betmaster"], ["betmaster.dk"], "Online casino, Betting"],
  ["Danske Licens Spil A/S", ["Danske Spil", "Tivoli Casino"], ["danskespil.dk", "tivolicasino.dk"], "Online casino, Betting"],
  ["Denix Limited", ["Betinia", "Campobet", "Betoro", "Swiper", "Quick Casino"], ["betinia.dk", "campobet.dk", "betoro.dk", "swiper.dk", "quickcasino.dk"], "Online casino, Betting"],
  ["ElectraWorks Limited", ["Bwin", "PartyCasino", "PartyPoker"], ["bwin.dk", "partycasino.com", "partypoker.com"], "Online casino, Betting"],
  ["Hillside New Media Malta Plc", ["Bet365"], ["bet365.dk"], "Online casino, Betting"],
  ["Infiton Limited", ["Casino999", "Spilleboden"], ["casino999.dk", "spilleboden.dk"], "Online casino, Betting"],
  ["Insipia Limited", ["Betano"], ["betano.dk"], "Online casino, Betting"]
].map(([operator, brands, domains, licenceType]) => ({
  country: "Denmark",
  regionKey: "nordics",
  regulator: "Spillemyndigheden",
  operator,
  brands,
  domains,
  licenceType,
  licenceNumber: "Not yet enriched",
  licenceStatus: "Source refresh required",
  parent: "Not yet enriched",
  cfo: "Not yet enriched",
  contactEmail: "Not yet enriched",
  sourceUrl: "https://www.spillemyndigheden.dk/en/licence-holders",
  confidence: "Medium",
  notes: "Validate legal entity, domains and current status against the official regulator register before commercial use."
}));

const PLACEHOLDER_OPERATORS = MARKET_OVERVIEW
  .filter((market) => market.country !== "Denmark")
  .map((market) => ({
    country: market.country,
    regionKey: market.regionKey,
    regulator: market.regulator,
    operator: "To be extracted",
    brands: ["Not yet enriched"],
    domains: ["Not yet enriched"],
    licenceType: market.licenceType,
    licenceNumber: "Not yet enriched",
    licenceStatus: "Pending extraction",
    parent: "Not yet enriched",
    cfo: "Not yet enriched",
    contactEmail: "Not yet enriched",
    sourceUrl: market.sourceUrl,
    confidence: "Pending",
    notes: `Placeholder row. Extract licensed online operators from ${market.regulator} source.`
  }));

const OPERATORS = [...DENMARK_OPERATORS, ...PLACEHOLDER_OPERATORS];

function slugify(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function regionByKey(key) {
  return REGIONS.find((region) => region.key === key);
}

function marketByCountry(country) {
  return MARKET_OVERVIEW.find((market) => market.country === country);
}

function marketSlug(market) {
  return slugify(market.country);
}

function marketBySlug(slug) {
  return MARKET_OVERVIEW.find((market) => marketSlug(market) === slug);
}

function marketsByRegion(key) {
  return MARKET_OVERVIEW.filter((market) => market.regionKey === key);
}

function operatorsByRegion(key) {
  return OPERATORS.filter((operator) => operator.regionKey === key);
}

function operatorsByCountry(country) {
  return OPERATORS.filter((operator) => operator.country === country);
}

function operatorSlug(operator) {
  return operator.id || `${slugify(operator.country)}-${slugify(operator.operator)}`;
}

function operatorBySlug(slug) {
  return OPERATORS.find((operator) => operatorSlug(operator) === slug);
}

function countryUrl(country) {
  return `country.html?market=${encodeURIComponent(slugify(country))}`;
}

function operatorUrl(operator) {
  return `operator.html?operator=${encodeURIComponent(operatorSlug(operator))}`;
}

function knownOperators(rows = OPERATORS) {
  return rows.filter((row) => row.operator !== "To be extracted");
}

function knownBrandDomainCount(rows = OPERATORS) {
  return rows.reduce((total, row) => {
    const brands = row.brands.filter((item) => item !== "Not yet enriched").length;
    const domains = row.domains.filter((item) => item !== "Not yet enriched").length;
    return total + brands + domains;
  }, 0);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
