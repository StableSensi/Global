const IMPORTED_MARKETS = [
  {
    "regionKey": "nordics",
    "country": "Denmark",
    "regulator": "Spillemyndigheden",
    "licenceType": "Online casino + betting",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "nordics",
    "country": "Sweden",
    "regulator": "Spelinspektionen",
    "licenceType": "Commercial online games + betting",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "nordics",
    "country": "Finland",
    "regulator": "National Police Board / Finnish gambling authority",
    "licenceType": "Finnish monopoly operator; partial licence model from 2027",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "nordics",
    "country": "Aland",
    "regulator": "Government of Aland / local gambling authority",
    "licenceType": "Aland-regulated online gambling operator",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "nordics",
    "country": "Norway",
    "regulator": "Norwegian Gambling and Foundation Authority",
    "licenceType": "Norwegian national monopoly operator",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "nordics",
    "country": "Iceland",
    "regulator": "Icelandic lottery / public-benefit authority",
    "licenceType": "Lottery/public-benefit operator; not a normal online casino licence model",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "western-europe",
    "country": "Austria",
    "regulator": "Austrian Ministry of Finance",
    "licenceType": "Online casino / electronic lotteries platform",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "western-europe",
    "country": "Belgium",
    "regulator": "Belgian Gaming Commission",
    "licenceType": "Belgian A+8104 online casino licence",
    "sourceUrl": "https://gamingcommission.be/en",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "western-europe",
    "country": "France",
    "regulator": "ANJ",
    "licenceType": "ANJ sports betting",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "western-europe",
    "country": "Germany",
    "regulator": "GGL",
    "licenceType": "GGL whitelist, sports betting + virtual slots",
    "sourceUrl": "https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "western-europe",
    "country": "Netherlands",
    "regulator": "Kansspelautoriteit",
    "licenceType": "KSA remote gambling licence",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "western-europe",
    "country": "Switzerland",
    "regulator": "ESBK / Gespa",
    "licenceType": "Swiss licensed online casino platform",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "central-europe",
    "country": "Poland",
    "regulator": "Polish Ministry of Finance",
    "licenceType": "State monopoly online casino",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "central-europe",
    "country": "Czechia",
    "regulator": "Ministry of Finance of the Czech Republic",
    "licenceType": "Licensed online casino",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "central-europe",
    "country": "Slovakia",
    "regulator": "URHH",
    "licenceType": "URHH online casino licence",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "central-europe",
    "country": "Hungary",
    "regulator": "Hungarian gambling supervisory authority",
    "licenceType": "Licensed online casino",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "central-europe",
    "country": "Slovenia",
    "regulator": "Slovenian concession / gambling authority",
    "licenceType": "Slovenian concession model, lottery / e-games",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "southern-europe",
    "country": "Portugal",
    "regulator": "SRIJ",
    "licenceType": "SRIJ online betting + casino games",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "southern-europe",
    "country": "Spain",
    "regulator": "DGOJ",
    "licenceType": "DGOJ betting + poker, slots, blackjack, roulette",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "southern-europe",
    "country": "Italy",
    "regulator": "ADM",
    "licenceType": "ADM gioco a distanza concession",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "southern-europe",
    "country": "Greece",
    "regulator": "Hellenic Gaming Commission",
    "licenceType": "HGC licensed online betting / casino",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "southern-europe",
    "country": "Cyprus",
    "regulator": "National Betting Authority / OPAP Cyprus model",
    "licenceType": "Exclusive licence for certain games of chance, 2024-2039",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "southern-europe",
    "country": "Malta",
    "regulator": "Malta Gaming Authority",
    "licenceType": "MGA B2C remote gaming framework",
    "sourceUrl": "https://www.mga.org.mt/licensee-hub/licensee-register/",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "southern-europe",
    "country": "Gibraltar",
    "regulator": "Gibraltar Gambling Division",
    "licenceType": "Gibraltar remote gambling framework",
    "sourceUrl": "https://www.gibraltar.gov.gi/finance-gaming-and-regulations/remote-gambling",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "southern-europe",
    "country": "Croatia",
    "regulator": "Croatian Ministry of Finance / gambling authority",
    "licenceType": "Croatian lottery / online gambling model",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "southern-europe",
    "country": "Serbia",
    "regulator": "Serbian Games of Chance Administration",
    "licenceType": "Serbia regulated online casino + online betting model",
    "sourceUrl": "Official register refresh required",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  },
  {
    "regionKey": "uk",
    "country": "United Kingdom",
    "regulator": "UK Gambling Commission",
    "licenceType": "Remote casino + bingo + betting",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "dataStatus": "Source refresh required",
    "notes": "Coverage imported from the latest master list and prepared for regulator refresh."
  }
];

const IMPORTED_OPERATORS = [
  {
    "id": "denmark-25syv-a-s",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "25syv A/S",
    "brands": [
      "25syv",
      "rod25 variants"
    ],
    "domains": [
      "bet25.dk",
      "casinoGo.dk",
      "derby25.dk",
      "rod25.dk",
      "roed25.dk",
      "roed25.dk / roed"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-888-denmark-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "888 Denmark Limited",
    "brands": [
      "888"
    ],
    "domains": [
      "888.dk",
      "888casino.dk",
      "888poker.dk",
      "888sport.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-apollo-entertainment-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Apollo Entertainment Limited",
    "brands": [
      "casinoaction.dk"
    ],
    "domains": [
      "casinoaction.dk"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-betfair-international-plc",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Betfair International Plc",
    "brands": [
      "Betfair"
    ],
    "domains": [
      "betfair.com",
      "betfair.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-bingo-dk-aps",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Bingo.dk ApS",
    "brands": [
      "Bingo.dk"
    ],
    "domains": [
      "Bingo.dk",
      "bingo.dk"
    ],
    "licenceType": "Limited online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-blueberry-denmark-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Blueberry (Denmark) Limited",
    "brands": [
      "Mr Vegas",
      "Videoslots",
      "Mega Riches"
    ],
    "domains": [
      "mrvegas.com/da",
      "mrvegas.dk",
      "videoslots.com",
      "megariches.dk",
      "megariches.com"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-bm-solutions-dk-ltd",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "BM Solutions DK Ltd",
    "brands": [
      "Betmaster"
    ],
    "domains": [
      "betmaster.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-danske-licens-spil-a-s",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Danske Licens Spil A/S",
    "brands": [
      "Danske Spil",
      "Tivoli Casino"
    ],
    "domains": [
      "danskespil.dk",
      "tivolicasino.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-denix-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Denix Limited",
    "brands": [
      "Betinia",
      "Campobet",
      "Betoro",
      "Swiper",
      "Quick Casino"
    ],
    "domains": [
      "betinia.dk",
      "campobet.dk",
      "betoro.dk",
      "swiper.dk",
      "quickcasino.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-dreambox-games-ou",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Dreambox Games OU",
    "brands": [
      "Chanz"
    ],
    "domains": [
      "chanz.com"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-electraworks-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "ElectraWorks Limited",
    "brands": [
      "Bwin",
      "PartyCasino",
      "PartyPoker"
    ],
    "domains": [
      "bwin.dk",
      "da.partycasino.com",
      "da.partypoker.com",
      "partycasino.dk",
      "partypoker.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-hillside-new-media-malta-plc",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Hillside (New Media Malta) Plc",
    "brands": [
      "Bet365"
    ],
    "domains": [
      "bet365.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-infiton-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Infiton Limited",
    "brands": [
      "spilleboden.dk"
    ],
    "domains": [
      "spilleboden.dk",
      "casongo.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-insipia-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Insipia Limited",
    "brands": [
      "Betano"
    ],
    "domains": [
      "betano.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-jackpotbet-a-s",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Jackpotbet A/S",
    "brands": [
      "Jackpotbet"
    ],
    "domains": [
      "jackpotbet.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-leovegas-gaming-plc",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "LeoVegas Gaming Plc",
    "brands": [
      "LeoVegas",
      "Expekt"
    ],
    "domains": [
      "leovegas.com",
      "leovegas.dk",
      "expekt.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-loofers-aps",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Loofers ApS",
    "brands": [
      "Loofers"
    ],
    "domains": [
      "loofers.dk"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-marathonbet-denmark-aps",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Marathonbet Denmark ApS",
    "brands": [
      "Marathonbet"
    ],
    "domains": [
      "marathonbet.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-mr-green-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Mr Green Limited",
    "brands": [
      "Mr Green"
    ],
    "domains": [
      "mrgreen.dk",
      "mrgreen.com"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-nordic-spil-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Nordic Spil Limited",
    "brands": [
      "Betsson",
      "NordicBet"
    ],
    "domains": [
      "betsson.dk",
      "nordicbet.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-omnigame-aps",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Omnigame ApS",
    "brands": [
      "PIP"
    ],
    "domains": [
      "pip.dk"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-one-casino-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "One Casino Limited",
    "brands": [
      "One Casino"
    ],
    "domains": [
      "onecasino.com"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-reel-denmark-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Reel Denmark Limited",
    "brands": [
      "PokerStars",
      "BetStars"
    ],
    "domains": [
      "pokerstars.dk",
      "pokerstarscasino.dk",
      "pokerstarssports.dk",
      "betstars.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-royalcasino-com-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "RoyalCasino.com Limited",
    "brands": [
      "RoyalCasino",
      "Kapow Casino",
      "Valhalla Casino"
    ],
    "domains": [
      "royalcasino.dk",
      "kapowcasino.dk",
      "valhallacasino.dk"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-scgo-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "SCGO Limited",
    "brands": [
      "VBET"
    ],
    "domains": [
      "vbet.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-sifa-samvirkende-idraets-foreninger-aalborg",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "SIFA, Samvirkende Idraets-Foreninger Aalborg",
    "brands": [
      "SIFA"
    ],
    "domains": [
      "sifa-online.dk",
      "tvbingo.dk"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-skg-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "SKG Limited",
    "brands": [
      "Casino House"
    ],
    "domains": [
      "casinohouse.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-skill-on-net-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Skill On Net Limited",
    "brands": [
      "PlayOJO",
      "LuckyNiki",
      "SlotsMagic",
      "QueenVegas",
      "EU Casino",
      "Winlandia",
      "MegaCasino",
      "Genting Casino",
      "others"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-spilhuset-dk-a-s",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Spilhuset.dk A/S",
    "brands": [
      "Spilhuset"
    ],
    "domains": [
      "spilhuset.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-spillehallen-dk-aps",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Spillehallen.dk ApS",
    "brands": [
      "CompuGame",
      "Spillehallen"
    ],
    "domains": [
      "spillehallen.dk"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-spilnu-dk-a-s",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "SPILNU.DK A/S",
    "brands": [
      "SpilNu"
    ],
    "domains": [
      "spilnu.dk",
      "spinking.dk"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-stake-denmark-a-s",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Stake Denmark A/S",
    "brands": [
      "Stake",
      "VinderCasino"
    ],
    "domains": [
      "stake.dk",
      "vindercasino.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-syreni-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Syreni Limited",
    "brands": [
      "ComeOn",
      "GetLucky",
      "Casinostuen"
    ],
    "domains": [
      "comeon.com",
      "comeon.dk",
      "getlucky.com",
      "getlucky.dk",
      "casinostuen.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-thweb-games-aps",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "THWeb Games ApS",
    "brands": [
      "vindstort.dk"
    ],
    "domains": [
      "vindstort.dk"
    ],
    "licenceType": "Limited online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-tipwin-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Tipwin Limited",
    "brands": [
      "Tipwin"
    ],
    "domains": [
      "tipwin.com",
      "tipwin.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-tombola-international-plc",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Tombola (International) Plc",
    "brands": [
      "Tombola"
    ],
    "domains": [
      "tombola.dk"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-unibet-denmark-limited",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Unibet (Denmark) Limited",
    "brands": [
      "Unibet",
      "Maria Casino"
    ],
    "domains": [
      "unibet.dk",
      "mariacasino.dk"
    ],
    "licenceType": "Online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "denmark-winteq-aps",
    "country": "Denmark",
    "regionKey": "nordics",
    "regulator": "Spillemyndigheden",
    "operator": "Winteq ApS",
    "brands": [
      "spildansknu.dk"
    ],
    "domains": [
      "spildansknu.dk",
      "spilleautomaten.dk"
    ],
    "licenceType": "Online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spillemyndigheden.dk/tilladelsesindehavere",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-ab-trav-och-galopp",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "AB Trav och Galopp",
    "brands": [
      "ATG"
    ],
    "domains": [
      "atg.se"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-888-sweden-limited",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "888 Sweden Limited",
    "brands": [
      "888"
    ],
    "domains": [
      "888casino.se",
      "888.se"
    ],
    "licenceType": "Commercial online games",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-hillside-europe-enc",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "Hillside (Europe) ENC",
    "brands": [
      "Bet365"
    ],
    "domains": [
      "bet365.com"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-leoex-ltd",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "LeoEx Ltd",
    "brands": [
      "Expekt"
    ],
    "domains": [
      "expekt.se"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-scgo-limited",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "SCGO Limited",
    "brands": [
      "VBET"
    ],
    "domains": [
      "vbet.se"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-northix-limited",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "Northix Limited",
    "brands": [
      "Lodur"
    ],
    "domains": [
      "lodur.se"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-moa-gaming-sweden-ltd",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "MOA Gaming Sweden Ltd",
    "brands": [
      "Lyllo"
    ],
    "domains": [
      "lyllocasino.com"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-alpix-limited",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "Alpix Limited",
    "brands": [
      "Swiper"
    ],
    "domains": [
      "swiper.se"
    ],
    "licenceType": "Commercial online games",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-cherry-online-ltd",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "Cherry Online Ltd",
    "brands": [
      "Cherry"
    ],
    "domains": [
      "cherry.com"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-dbet-ltd",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "DBET Ltd",
    "brands": [
      "DBET"
    ],
    "domains": [
      "dbet.com"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-myntet-limited",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "Myntet Limited",
    "brands": [
      "Klirr"
    ],
    "domains": [
      "klirr.com"
    ],
    "licenceType": "Commercial online games",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-bs-nordic-ltd",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "BS Nordic Ltd",
    "brands": [
      "Betsafe"
    ],
    "domains": [
      "betsafe.com"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-forseti-services-limited",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "Forseti Services Limited",
    "brands": [
      "Happy Casino"
    ],
    "domains": [
      "happycasino.se"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-glitstar-limited",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "Glitstar Limited",
    "brands": [
      "Flax Casino"
    ],
    "domains": [
      "flaxcasino.se"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-kungaslottet-ltd",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "Kungaslottet Ltd",
    "brands": [
      "Kungaslottet"
    ],
    "domains": [
      "kungaslottet.se"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-cointoss-limited",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "CoinToss Limited",
    "brands": [
      "Jubla"
    ],
    "domains": [
      "jubla.se"
    ],
    "licenceType": "Commercial online games + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "sweden-svenska-spel-sport-casino-ab",
    "country": "Sweden",
    "regionKey": "nordics",
    "regulator": "Spelinspektionen",
    "operator": "Svenska Spel Sport & Casino AB",
    "brands": [
      "Svenska Spel",
      "Momang Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Commercial online games; state-owned operator",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.spelinspektionen.se/licensansokan/bolag-med-spellicens/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "finland-veikkaus-oy",
    "country": "Finland",
    "regionKey": "nordics",
    "regulator": "National Police Board / Finnish gambling authority",
    "operator": "Veikkaus Oy",
    "brands": [
      "Veikkaus"
    ],
    "domains": [
      "veikkaus.fi"
    ],
    "licenceType": "Finnish monopoly operator; partial licence model from 2027",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "aland-alands-penningautomatforening-paf",
    "country": "Aland",
    "regionKey": "nordics",
    "regulator": "Government of Aland / local gambling authority",
    "operator": "Alands Penningautomatforening / Paf",
    "brands": [
      "Paf"
    ],
    "domains": [
      "paf.com"
    ],
    "licenceType": "Aland-regulated online gambling operator",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "norway-norsk-tipping-as",
    "country": "Norway",
    "regionKey": "nordics",
    "regulator": "Norwegian Gambling and Foundation Authority",
    "operator": "Norsk Tipping AS",
    "brands": [
      "Norsk Tipping"
    ],
    "domains": [
      "norsk-tipping.no"
    ],
    "licenceType": "Norwegian national monopoly operator",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "norway-stiftelsen-norsk-rikstoto",
    "country": "Norway",
    "regionKey": "nordics",
    "regulator": "Norwegian Gambling and Foundation Authority",
    "operator": "Stiftelsen Norsk Rikstoto",
    "brands": [
      "Norsk Rikstoto"
    ],
    "domains": [
      "rikstoto.no"
    ],
    "licenceType": "Norwegian horse-racing betting monopoly",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "iceland-islensk-getspa",
    "country": "Iceland",
    "regionKey": "nordics",
    "regulator": "Icelandic lottery / public-benefit authority",
    "operator": "Islensk getspa",
    "brands": [
      "Lotto"
    ],
    "domains": [
      "lotto.is"
    ],
    "licenceType": "Lottery/public-benefit operator; not a normal online casino licence model",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "austria-osterreichische-lotterien",
    "country": "Austria",
    "regionKey": "western-europe",
    "regulator": "Austrian Ministry of Finance",
    "operator": "Osterreichische Lotterien",
    "brands": [
      "win2day.at"
    ],
    "domains": [
      "win2day.at"
    ],
    "licenceType": "Online casino / electronic lotteries platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "belgium-casino-de-spa-nv",
    "country": "Belgium",
    "regionKey": "western-europe",
    "regulator": "Belgian Gaming Commission",
    "operator": "Casino de Spa NV",
    "brands": [
      "Casino777"
    ],
    "domains": [
      "casino777.be"
    ],
    "licenceType": "Belgian A+8104 online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://gamingcommission.be/en",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "belgium-gambling-management-nv-circus-belgium",
    "country": "Belgium",
    "regionKey": "western-europe",
    "regulator": "Belgian Gaming Commission",
    "operator": "Gambling Management NV / Circus Belgium",
    "brands": [
      "Circus"
    ],
    "domains": [
      "circus.be"
    ],
    "licenceType": "Belgian A+20635 online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://gamingcommission.be/en",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-bcfr2",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "BCFR2",
    "brands": [
      "circusbet.fr"
    ],
    "domains": [
      "circusbet.fr"
    ],
    "licenceType": "ANJ sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-bcfr3",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "BCFR3",
    "brands": [
      "vibrez.fr"
    ],
    "domains": [
      "vibrez.fr"
    ],
    "licenceType": "ANJ sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-bcfr4",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "BCFR4",
    "brands": [
      "daznbet.fr"
    ],
    "domains": [
      "daznbet.fr"
    ],
    "licenceType": "ANJ sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-b-e-s-sas",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "B.E.S. SAS",
    "brands": [
      "bwin.fr"
    ],
    "domains": [
      "bwin.fr",
      "partypoker.fr"
    ],
    "licenceType": "ANJ sports betting + poker",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-betclic-enterprises-limited",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "Betclic Enterprises Limited",
    "brands": [
      "betclic.fr"
    ],
    "domains": [
      "betclic.fr"
    ],
    "licenceType": "ANJ sports betting + horse betting + poker",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-betsson-france-sa",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "BETSSON FRANCE SA",
    "brands": [
      "betsson.fr"
    ],
    "domains": [
      "betsson.fr"
    ],
    "licenceType": "ANJ sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-fdj-online-betting-and-gaming-france",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "Fdj Online Betting and Gaming France",
    "brands": [
      "parionsweb.fr"
    ],
    "domains": [
      "parionsweb.fr",
      "parionsweb.fdj.fr",
      "enligne.parionssport.fdj.fr",
      "zeturf.fr"
    ],
    "licenceType": "ANJ sports betting + horse betting + poker",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-feeling-publishing",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "Feeling Publishing",
    "brands": [
      "feelingbet.fr"
    ],
    "domains": [
      "feelingbet.fr"
    ],
    "licenceType": "ANJ sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-fp-operateur",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "FP Operateur",
    "brands": [
      "olybet.fr"
    ],
    "domains": [
      "olybet.fr"
    ],
    "licenceType": "ANJ sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-genybet",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "GENYBET",
    "brands": [
      "genybet.fr"
    ],
    "domains": [
      "genybet.fr"
    ],
    "licenceType": "ANJ sports betting + horse betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-la-differenciation-evidente",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "La Differenciation Evidente",
    "brands": [
      "yesorno-jeu.fr"
    ],
    "domains": [
      "yesorno-jeu.fr"
    ],
    "licenceType": "ANJ sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-la-francaise-des-jeux",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "La Francaise des Jeux",
    "brands": [
      "parionsweb.fr"
    ],
    "domains": [
      "parionsweb.fr",
      "parionsweb.fdj.fr",
      "enligne.parionssport.fdj.fr"
    ],
    "licenceType": "ANJ poker / exclusive-rights context",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-netbet-fr-sas",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "Netbet FR SAS",
    "brands": [
      "netbet.fr"
    ],
    "domains": [
      "netbet.fr",
      "netbetsport.fr"
    ],
    "licenceType": "ANJ sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-pari-mutuel-urbain",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "Pari Mutuel Urbain",
    "brands": [
      "pmu.fr"
    ],
    "domains": [
      "pmu.fr"
    ],
    "licenceType": "ANJ sports betting + horse betting + poker",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-reel-malta-limited",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "Reel Malta Limited",
    "brands": [
      "pokerstars.fr"
    ],
    "domains": [
      "pokerstars.fr",
      "pokerstarsmobile.fr",
      "betstars.fr",
      "pokerstarssports.fr"
    ],
    "licenceType": "ANJ sports betting + poker",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-sps-betting-france-limited",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "SPS Betting France Limited",
    "brands": [
      "unibet.fr"
    ],
    "domains": [
      "unibet.fr"
    ],
    "licenceType": "ANJ sports betting + horse betting + poker",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-vbet-france",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "VBET France",
    "brands": [
      "vbet.fr"
    ],
    "domains": [
      "vbet.fr"
    ],
    "licenceType": "ANJ sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "france-winamax",
    "country": "France",
    "regionKey": "western-europe",
    "regulator": "ANJ",
    "operator": "Winamax",
    "brands": [
      "winamax.fr"
    ],
    "domains": [
      "winamax.fr"
    ],
    "licenceType": "ANJ sports betting + poker",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "germany-dzbt-operations-limited",
    "country": "Germany",
    "regionKey": "western-europe",
    "regulator": "GGL",
    "operator": "DZBT Operations Limited",
    "brands": [
      "daznbet.de"
    ],
    "domains": [
      "daznbet.de"
    ],
    "licenceType": "GGL whitelist, sports betting + virtual slots",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "germany-interwetten-gaming-limited",
    "country": "Germany",
    "regionKey": "western-europe",
    "regulator": "GGL",
    "operator": "Interwetten Gaming Limited",
    "brands": [
      "interwetten.de"
    ],
    "domains": [
      "interwetten.de",
      "lasmegas.de"
    ],
    "licenceType": "GGL whitelist, sports betting + virtual slots",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "germany-playcherry-limited",
    "country": "Germany",
    "regionKey": "western-europe",
    "regulator": "GGL",
    "operator": "PlayCherry Limited",
    "brands": [
      "sunmaker.de"
    ],
    "domains": [
      "sunmaker.de"
    ],
    "licenceType": "GGL whitelist, sports betting + virtual slots",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "germany-tipico-co-limited",
    "country": "Germany",
    "regionKey": "western-europe",
    "regulator": "GGL",
    "operator": "Tipico Co. Limited",
    "brands": [
      "tipico.de"
    ],
    "domains": [
      "tipico.de"
    ],
    "licenceType": "GGL whitelist, sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "germany-tipico-games-limited",
    "country": "Germany",
    "regionKey": "western-europe",
    "regulator": "GGL",
    "operator": "Tipico Games Limited",
    "brands": [
      "games.tipico.de"
    ],
    "domains": [
      "games.tipico.de",
      "goldrummel.de"
    ],
    "licenceType": "GGL whitelist, virtual slots",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "germany-tipico-karlsruhe-limited",
    "country": "Germany",
    "regionKey": "western-europe",
    "regulator": "GGL",
    "operator": "Tipico Karlsruhe Limited",
    "brands": [
      "games.tipico.de"
    ],
    "domains": [
      "games.tipico.de",
      "originalslots.de",
      "sh-games.tipico.de",
      "sh-goldrummel.de",
      "casino.tipico.de",
      "casino.goldrummel.de"
    ],
    "licenceType": "GGL whitelist, virtual slots / Schleswig-Holstein online casino games",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-toto-online-b-v",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "TOTO Online B.V.",
    "brands": [
      "TOTO",
      "TOTO Sport",
      "TOTO Casino",
      "Winnitt"
    ],
    "domains": [
      "casino.toto.nl",
      "extra.toto.nl",
      "sport.toto.nl",
      "winn-itt.nl"
    ],
    "licenceType": "KSA remote gambling licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-holland-casino-n-v",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "Holland Casino N.V.",
    "brands": [
      "Holland Casino Online"
    ],
    "domains": [
      "hollandcasino.nl"
    ],
    "licenceType": "KSA remote casino / online games licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-hillside-new-media-malta-plc",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "Hillside New Media Malta PLC",
    "brands": [
      "Bet365"
    ],
    "domains": [
      "bet365.nl"
    ],
    "licenceType": "KSA online casino, poker, horse betting + sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-optdeck-service-limited",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "Optdeck Service Limited",
    "brands": [
      "Unibet"
    ],
    "domains": [
      "unibet.nl"
    ],
    "licenceType": "KSA online casino, poker, horse betting + sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-711-b-v",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "711 B.V.",
    "brands": [
      "711"
    ],
    "domains": [
      "711.nl"
    ],
    "licenceType": "KSA online casino + sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-play-north-limited",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "Play North Limited",
    "brands": [
      "Kansino"
    ],
    "domains": [
      "kansino.nl"
    ],
    "licenceType": "KSA online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-one-casino-limited",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "One Casino Limited",
    "brands": [
      "One Casino"
    ],
    "domains": [
      "nl.onecasino.com",
      "onesports.nl"
    ],
    "licenceType": "KSA online casino + sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-joi-gaming-limited",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "JOI Gaming Limited",
    "brands": [
      "Jacks.nl"
    ],
    "domains": [
      "Jacks.nl",
      "jacks.nl"
    ],
    "licenceType": "KSA online casino + horse betting + sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-orange-gaming-b-v",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "Orange Gaming B.V.",
    "brands": [
      "winz.nl"
    ],
    "domains": [
      "winz.nl"
    ],
    "licenceType": "KSA online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-scgo-limited",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "SCGO Limited",
    "brands": [
      "Vbet"
    ],
    "domains": [
      "vbet.nl"
    ],
    "licenceType": "KSA online casino + sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-betent-b-v",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "Betent B.V.",
    "brands": [
      "BetCity"
    ],
    "domains": [
      "betcity.nl"
    ],
    "licenceType": "KSA online casino + sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-godwits-limited",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "Godwits Limited",
    "brands": [
      "888"
    ],
    "domains": [
      "888.nl"
    ],
    "licenceType": "KSA online casino + sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-fpo-nederland-b-v",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "FPO Nederland B.V.",
    "brands": [
      "Fair Play Online Casino"
    ],
    "domains": [
      "fairplaycasino.nl"
    ],
    "licenceType": "KSA online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-h-online-b-v",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "H-Online B.V.",
    "brands": [
      "Hommerson.nl"
    ],
    "domains": [
      "Hommerson.nl",
      "hommerson.nl"
    ],
    "licenceType": "KSA online casino + sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-bingoal-nederland-b-v",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "Bingoal Nederland B.V.",
    "brands": [
      "Bingoal"
    ],
    "domains": [
      "bingoal.nl"
    ],
    "licenceType": "KSA online casino, poker, horse betting + sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-nsus-malta-limited",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "NSUS Malta Limited",
    "brands": [
      "GGPoker.nl"
    ],
    "domains": [
      "GGPoker.nl",
      "ggpoker.nl"
    ],
    "licenceType": "KSA online casino / poker",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "netherlands-zebetting-gaming-nederland-b-v",
    "country": "Netherlands",
    "regionKey": "western-europe",
    "regulator": "Kansspelautoriteit",
    "operator": "ZEbetting & Gaming Nederland B.V.",
    "brands": [
      "ZEturf"
    ],
    "domains": [
      "Zebet.nl",
      "zeturf.nl",
      "zebet.nl"
    ],
    "licenceType": "KSA horse betting + sports betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://kansspelautoriteit.nl/veilig-spelen/legale-online-kansspelen/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "switzerland-grand-casino-baden-ag",
    "country": "Switzerland",
    "regionKey": "western-europe",
    "regulator": "ESBK / Gespa",
    "operator": "Grand Casino Baden AG",
    "brands": [
      "jackpots.ch"
    ],
    "domains": [
      "jackpots.ch"
    ],
    "licenceType": "Swiss licensed online casino platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "switzerland-casino-zurichsee-ag",
    "country": "Switzerland",
    "regionKey": "western-europe",
    "regulator": "ESBK / Gespa",
    "operator": "Casino Zurichsee AG",
    "brands": [
      "online.swisscasinos.ch"
    ],
    "domains": [
      "online.swisscasinos.ch"
    ],
    "licenceType": "Swiss licensed online casino platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "switzerland-casino-lugano-sa",
    "country": "Switzerland",
    "regionKey": "western-europe",
    "regulator": "ESBK / Gespa",
    "operator": "Casino Lugano SA",
    "brands": [
      "swiss4win.ch"
    ],
    "domains": [
      "swiss4win.ch"
    ],
    "licenceType": "Swiss licensed online casino platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "switzerland-casino-du-lac-meyrin-sa",
    "country": "Switzerland",
    "regionKey": "western-europe",
    "regulator": "ESBK / Gespa",
    "operator": "Casino du Lac Meyrin SA",
    "brands": [
      "pasino.ch"
    ],
    "domains": [
      "pasino.ch"
    ],
    "licenceType": "Swiss licensed online casino platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "switzerland-casino-de-montreux-sa",
    "country": "Switzerland",
    "regionKey": "western-europe",
    "regulator": "ESBK / Gespa",
    "operator": "Casino de Montreux SA",
    "brands": [
      "GAMRFIRST.ch"
    ],
    "domains": [
      "GAMRFIRST.ch"
    ],
    "licenceType": "Swiss licensed online casino platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "switzerland-grand-casino-luzern-ag",
    "country": "Switzerland",
    "regionKey": "western-europe",
    "regulator": "ESBK / Gespa",
    "operator": "Grand Casino Luzern AG",
    "brands": [
      "mycasino.ch"
    ],
    "domains": [
      "mycasino.ch"
    ],
    "licenceType": "Swiss licensed online casino platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "switzerland-grand-casino-kursaal-bern-ag",
    "country": "Switzerland",
    "regionKey": "western-europe",
    "regulator": "ESBK / Gespa",
    "operator": "Grand Casino Kursaal Bern AG",
    "brands": [
      "7melons.ch"
    ],
    "domains": [
      "7melons.ch"
    ],
    "licenceType": "Swiss licensed online casino platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "switzerland-casino-interlaken-ag",
    "country": "Switzerland",
    "regionKey": "western-europe",
    "regulator": "ESBK / Gespa",
    "operator": "Casino Interlaken AG",
    "brands": [
      "starvegas.ch"
    ],
    "domains": [
      "starvegas.ch"
    ],
    "licenceType": "Swiss licensed online casino platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "switzerland-casino-davos-ag",
    "country": "Switzerland",
    "regionKey": "western-europe",
    "regulator": "ESBK / Gespa",
    "operator": "Casino Davos AG",
    "brands": [
      "casino777.ch"
    ],
    "domains": [
      "casino777.ch"
    ],
    "licenceType": "Swiss licensed online casino platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "switzerland-casino-mendrisio-casino-admiral-sa",
    "country": "Switzerland",
    "regionKey": "western-europe",
    "regulator": "ESBK / Gespa",
    "operator": "Casino Mendrisio / Casino Admiral SA",
    "brands": [
      "admiral.ch"
    ],
    "domains": [
      "admiral.ch"
    ],
    "licenceType": "Swiss licensed online casino platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "switzerland-grand-casino-basel-ag",
    "country": "Switzerland",
    "regionKey": "western-europe",
    "regulator": "ESBK / Gespa",
    "operator": "Grand Casino Basel AG",
    "brands": [
      "goldengrand.ch"
    ],
    "domains": [
      "goldengrand.ch"
    ],
    "licenceType": "Swiss licensed online casino platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.esbk.admin.ch/esbk/en/home.html",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-totalizator-sportowy-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "Totalizator Sportowy Sp. z o.o.",
    "brands": [
      "totalcasino.pl"
    ],
    "domains": [
      "totalcasino.pl"
    ],
    "licenceType": "State monopoly online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-totalizator-sportowy-sp-z-o-o-2",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "Totalizator Sportowy Sp. z o.o.",
    "brands": [
      "lotto.pl"
    ],
    "domains": [
      "lotto.pl",
      "gierki.pl"
    ],
    "licenceType": "State lottery / money games",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-e-toto-zaklady-bukmacherskie-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "E-TOTO Zaklady Bukmacherskie Sp. z o.o.",
    "brands": [
      "etoto.pl"
    ],
    "domains": [
      "etoto.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-fortuna-online-zaklady-bukmacherskie-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "FORTUNA Online Zaklady Bukmacherskie Sp. z o.o.",
    "brands": [
      "efortuna.pl"
    ],
    "domains": [
      "efortuna.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-sts-s-a",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "STS S.A.",
    "brands": [
      "sts.pl"
    ],
    "domains": [
      "sts.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-traf-zaklady-wzajemne-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "Traf - Zaklady Wzajemne Sp. z o.o.",
    "brands": [
      "trafonline.pl"
    ],
    "domains": [
      "trafonline.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-lv-bet-zaklady-bukmacherskie-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "LV BET Zaklady Bukmacherskie Sp. z o.o.",
    "brands": [
      "lvbet.pl"
    ],
    "domains": [
      "lvbet.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-superbet-zaklady-bukmacherskie-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "SUPERBET Zaklady Bukmacherskie Sp. z o.o.",
    "brands": [
      "superbet.pl"
    ],
    "domains": [
      "superbet.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-totalbet-zaklady-bukmacherskie-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "TOTALBET Zaklady Bukmacherskie Sp. z o.o.",
    "brands": [
      "totalbet.pl"
    ],
    "domains": [
      "totalbet.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-forbet-zaklady-bukmacherskie-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "forBET Zaklady Bukmacherskie Sp. z o.o.",
    "brands": [
      "iforbet.pl"
    ],
    "domains": [
      "iforbet.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-cherry-online-polska-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "Cherry Online Polska Sp. z o.o.",
    "brands": [
      "pzbuk.pl"
    ],
    "domains": [
      "pzbuk.pl",
      "comeon.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-bem-operations-limited",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "BEM Operations Limited",
    "brands": [
      "betclic.pl"
    ],
    "domains": [
      "betclic.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-betfan-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "BetFan Sp. z o.o.",
    "brands": [
      "betfan.pl"
    ],
    "domains": [
      "betfan.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-betsport-zaklady-bukmacherskie-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "Betsport Zaklady Bukmacherskie Sp. z o.o.",
    "brands": [
      "betcris.pl"
    ],
    "domains": [
      "betcris.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-bukmacherska-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "Bukmacherska Sp. z o.o.",
    "brands": [
      "fuksiarz.pl"
    ],
    "domains": [
      "fuksiarz.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-fun-project-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "FUN PROJECT Sp. z o.o.",
    "brands": [
      "lebull.pl"
    ],
    "domains": [
      "lebull.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-silesia-entertainment-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "Silesia Entertainment Sp. z o.o.",
    "brands": [
      "betters.pl"
    ],
    "domains": [
      "betters.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-wett-arena-polska-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "Wett Arena Polska Sp. z o.o.",
    "brands": [
      "wettarena.pl"
    ],
    "domains": [
      "wettarena.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "poland-novobet-sp-z-o-o",
    "country": "Poland",
    "regionKey": "central-europe",
    "regulator": "Polish Ministry of Finance",
    "operator": "NOVOBET Sp. z o.o.",
    "brands": [
      "admiralbet.pl"
    ],
    "domains": [
      "admiralbet.pl"
    ],
    "licenceType": "Licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-fortuna-game-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "FORTUNA GAME a.s.",
    "brands": [
      "Fortuna Casino / Fortuna Vegas"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-tipsport-net-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "Tipsport.net a.s.",
    "brands": [
      "Tipsport Vegas"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-chance-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "CHANCE a.s.",
    "brands": [
      "Chance Vegas"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-sazka-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "SAZKA a.s.",
    "brands": [
      "Sazka Hry"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-synot-tip-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "SYNOT TIP, a.s.",
    "brands": [
      "SynotTip Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-kaizen-gaming-cz-ltd",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "Kaizen Gaming CZ Ltd.",
    "brands": [
      "Betano Vegas / Betano"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-apollo-line-s-r-o",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "Apollo Line s.r.o.",
    "brands": [
      "Apollo Games"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-merkur-xtip-cz-s-r-o-merkurxtip-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "MERKUR XTIP CZ s.r.o. / MerkurXtip a.s.",
    "brands": [
      "MerkurXtip Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-trelangen-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "TRELANGEN a.s.",
    "brands": [
      "Betor Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-gpc-win-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "GPC WIN a.s.",
    "brands": [
      "Grandwin Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-forbet-online-cz-s-r-o",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "forBET online CZ s.r.o.",
    "brands": [
      "fBET Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-onebet-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "onebet a.s.",
    "brands": [
      "LuckyBet"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-victoria-tip-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "Victoria-Tip, a.s.",
    "brands": [
      "Forbes Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-evona-electronic-spol-s-r-o",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "EVONA ELECTRONIC, spol. s r.o.",
    "brands": [
      "BetX Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-loterie-maxa-s-r-o",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "Loterie Maxa s.r.o.",
    "brands": [
      "Maxa Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-casino-kartac-group-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "CASINO KARTAC Group a.s.",
    "brands": [
      "Casino Kartac"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-mod-play-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "MOD PLAY, a.s.",
    "brands": [
      "Vsad a Hrej"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-69games-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "69GAMES a.s.",
    "brands": [
      "69Games Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-paradise-casino-admiral-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "Paradise Casino Admiral, a.s.",
    "brands": [
      "Casino Admiral"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-mp-on-line-s-r-o",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "MP on-line s.r.o.",
    "brands": [
      "Magic Planet Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-3e-projekt-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "3E Projekt, a.s.",
    "brands": [
      "Casino Tokyo"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-euro-queen-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "EURO QUEEN a.s.",
    "brands": [
      "eCasino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "czechia-kingsbet-cz-a-s",
    "country": "Czechia",
    "regionKey": "central-europe",
    "regulator": "Ministry of Finance of the Czech Republic",
    "operator": "kingsbet CZ a.s.",
    "brands": [
      "KingsBet Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-fortuna-sk-a-s",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "FORTUNA SK, a.s.",
    "brands": [
      "Fortuna Casino"
    ],
    "domains": [
      "ifortuna.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-tipsport-sk-a-s",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "TIPSPORT SK, a.s.",
    "brands": [
      "Tipsport Casino"
    ],
    "domains": [
      "tipsport.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-tipos-narodna-loteriova-spolocnost-a-s",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "TIPOS, narodna loteriova spolocnost, a.s.",
    "brands": [
      "Tipos Casino"
    ],
    "domains": [
      "etipos.sk"
    ],
    "licenceType": "URHH / national lottery online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-nike-spol-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "NIKE, spol. s r.o.",
    "brands": [
      "Svet hier Nike"
    ],
    "domains": [
      "nike.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-eurogold-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "EUROGOLD, s.r.o.",
    "brands": [
      "Eurogold Casino"
    ],
    "domains": [
      "eurogold.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-perix-spol-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "Perix, spol. s r.o.",
    "brands": [
      "Monacobet Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-slovak-games-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "Slovak Games, s.r.o.",
    "brands": [
      "Go4Games Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-synot-tip-a-s",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "SYNOT TIP, a.s.",
    "brands": [
      "SynotTip Casino"
    ],
    "domains": [
      "synottip.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-doxxbet-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "DOXXbet, s.r.o.",
    "brands": [
      "Doxxbet Casino"
    ],
    "domains": [
      "doxxbet.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-slov-matic-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "SLOV-MATIC, s.r.o.",
    "brands": [
      "Slovmatic Casino"
    ],
    "domains": [
      "casinoslovmatic.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-cbg-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "CBG s.r.o.",
    "brands": [
      "Admiral Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-program-spol-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "Program spol. s r.o.",
    "brands": [
      "Doublestar Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-k-bet7-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "K-BET7, s.r.o.",
    "brands": [
      "Kajot Intacto"
    ],
    "domains": [
      "kajotintacto.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-aureola-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "Aureola, s.r.o.",
    "brands": [
      "CardWin Casino"
    ],
    "domains": [
      "cardwin.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-gameworld-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "GameWorld, s.r.o.",
    "brands": [
      "GameWorldBet"
    ],
    "domains": [
      "gameworldbet.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-magnus-game-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "MAGNUS GAME, s.r.o.",
    "brands": [
      "MagnusBet"
    ],
    "domains": [
      "magnusbet.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-allwyn-slovensko-a-s",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "Allwyn Slovensko, a.s.",
    "brands": [
      "Sazka Hry Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-online-rebuy-stars-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "Online Rebuy Stars s.r.o.",
    "brands": [
      "Rebuy Stars Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-chance-sk-a-s",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "CHANCE SK, a.s.",
    "brands": [
      "Chance Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovakia-telbet-s-r-o",
    "country": "Slovakia",
    "regionKey": "central-europe",
    "regulator": "URHH",
    "operator": "Telbet, s.r.o.",
    "brands": [
      "Telbet"
    ],
    "domains": [
      "telbet.sk"
    ],
    "licenceType": "URHH online casino licence",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "hungary-lvc-diamond-jatekkaszino-uzemelteto-kft",
    "country": "Hungary",
    "regionKey": "central-europe",
    "regulator": "Hungarian gambling supervisory authority",
    "operator": "LVC Diamond Jatekkaszino Uzemelteto Kft.",
    "brands": [
      "vegas.hu"
    ],
    "domains": [
      "vegas.hu"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "hungary-lvc-diamond-jatekkaszino-uzemelteto-kft-2",
    "country": "Hungary",
    "regionKey": "central-europe",
    "regulator": "Hungarian gambling supervisory authority",
    "operator": "LVC Diamond Jatekkaszino Uzemelteto Kft.",
    "brands": [
      "kaszino.hu"
    ],
    "domains": [
      "kaszino.hu"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "hungary-lvc-diamond-jatekkaszino-uzemelteto-kft-3",
    "country": "Hungary",
    "regionKey": "central-europe",
    "regulator": "Hungarian gambling supervisory authority",
    "operator": "LVC Diamond Jatekkaszino Uzemelteto Kft.",
    "brands": [
      "xcasino.hu"
    ],
    "domains": [
      "xcasino.hu"
    ],
    "licenceType": "Licensed online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "hungary-szerencsejatek-zrt",
    "country": "Hungary",
    "regionKey": "central-europe",
    "regulator": "Hungarian gambling supervisory authority",
    "operator": "Szerencsejatek Zrt.",
    "brands": [
      "tippmixpro.hu"
    ],
    "domains": [
      "tippmixpro.hu"
    ],
    "licenceType": "Licensed remote gambling / betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovenia-loterija-slovenije-d-d",
    "country": "Slovenia",
    "regionKey": "central-europe",
    "regulator": "Slovenian concession / gambling authority",
    "operator": "Loterija Slovenije d.d.",
    "brands": [
      "loterija.si"
    ],
    "domains": [
      "loterija.si"
    ],
    "licenceType": "Slovenian concession model, lottery / e-games",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovenia-sportna-loterija-d-d",
    "country": "Slovenia",
    "regionKey": "central-europe",
    "regulator": "Slovenian concession / gambling authority",
    "operator": "Sportna Loterija d.d.",
    "brands": [
      "sportna-loterija.si"
    ],
    "domains": [
      "sportna-loterija.si"
    ],
    "licenceType": "Slovenian concession model, sports betting / e-games",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-bem-operations-limited",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "BEM OPERATIONS LIMITED",
    "brands": [
      "Betclic"
    ],
    "domains": [
      "betclic.pt"
    ],
    "licenceType": "SRIJ online betting + casino games",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-bwin-entain-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "Bwin / Entain entity",
    "brands": [
      "Bwin"
    ],
    "domains": [
      "bwin.pt"
    ],
    "licenceType": "SRIJ online betting + casino games",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-esc-online-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "ESC Online entity",
    "brands": [
      "ESCOnline"
    ],
    "domains": [
      "esconline.pt"
    ],
    "licenceType": "SRIJ online gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-reel-europe-pokerstars-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "REEL Europe / PokerStars entity",
    "brands": [
      "PokerStars"
    ],
    "domains": [
      "pokerstars.pt"
    ],
    "licenceType": "SRIJ poker / online gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-sfp-online-s-a",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "SFP ONLINE S.A.",
    "brands": [
      "Casino Portugal"
    ],
    "domains": [
      "casinoportugal.pt"
    ],
    "licenceType": "SRIJ online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-solverde-pt-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "SOLVERDE.PT entity",
    "brands": [
      "Casino Solverde"
    ],
    "domains": [
      "solverde.pt"
    ],
    "licenceType": "SRIJ online casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-nossa-aposta-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "Nossa Aposta entity",
    "brands": [
      "Nossa Aposta"
    ],
    "domains": [
      "nossaaposta.pt"
    ],
    "licenceType": "SRIJ online betting / gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-scml-placard-pt",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "SCML / Placard.pt",
    "brands": [
      "Placard.pt"
    ],
    "domains": [
      "Placard.pt",
      "placard.pt"
    ],
    "licenceType": "SRIJ online betting / gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-luckia-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "Luckia entity",
    "brands": [
      "Luckia"
    ],
    "domains": [
      "luckia.pt"
    ],
    "licenceType": "SRIJ online betting / gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-888-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "888 entity",
    "brands": [
      "888"
    ],
    "domains": [
      "888.pt"
    ],
    "licenceType": "SRIJ online casino / poker",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-kaizen-gaming-betano-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "Kaizen Gaming / Betano entity",
    "brands": [
      "Betano"
    ],
    "domains": [
      "betano.pt"
    ],
    "licenceType": "SRIJ online betting + casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-moosh-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "Moosh entity",
    "brands": [
      "Moosh"
    ],
    "domains": [
      "moosh.pt"
    ],
    "licenceType": "SRIJ online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-vs-versus-bet-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "VS Versus Bet entity",
    "brands": [
      "VS Versus Bet"
    ],
    "domains": [
      "versus.pt"
    ],
    "licenceType": "SRIJ online casino / betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-bacanaplay-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "Bacanaplay entity",
    "brands": [
      "Bacanaplay"
    ],
    "domains": [
      "bacanaplay.pt"
    ],
    "licenceType": "SRIJ online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-lebull-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "LeBull entity",
    "brands": [
      "LeBull"
    ],
    "domains": [
      "lebull.pt"
    ],
    "licenceType": "SRIJ online betting + casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-goldenpark-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "GoldenPark entity",
    "brands": [
      "GoldenPark"
    ],
    "domains": [
      "goldenpark.pt"
    ],
    "licenceType": "SRIJ online gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "portugal-yobingo-entity",
    "country": "Portugal",
    "regionKey": "southern-europe",
    "regulator": "SRIJ",
    "operator": "YOBINGO entity",
    "brands": [
      "YOBINGO"
    ],
    "domains": [
      "yobingo.pt"
    ],
    "licenceType": "SRIJ online bingo / gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-888-online-games-espana-s-a",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "888 ONLINE GAMES ESPANA, S.A.",
    "brands": [
      "888"
    ],
    "domains": [
      "888casino.es",
      "888poker.es",
      "888sport.es",
      "888.es"
    ],
    "licenceType": "DGOJ betting + poker, slots, blackjack, roulette",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-8pe-espana-plc",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "8PE ESPANA, PLC",
    "brands": [
      "PlatinCasino",
      "Fuegocasino"
    ],
    "domains": [
      "platincasino.es",
      "fuegocasino.es"
    ],
    "licenceType": "DGOJ online gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-aconcagua-juegos-s-a",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "ACONCAGUA JUEGOS, S.A.",
    "brands": [
      "Aconcagua Poker"
    ],
    "domains": [
      "aconcaguapoker.es"
    ],
    "licenceType": "DGOJ online poker",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-artxibet-2022-s-a",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "ARTXIBET 2022, S.A.",
    "brands": [
      "Kirolbet"
    ],
    "domains": [
      "apuestas.kirolbet.es"
    ],
    "licenceType": "DGOJ online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-banegras-union-s-a",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "BANEGRAS UNION, S.A.",
    "brands": [
      "Juegging"
    ],
    "domains": [
      "juegging.es"
    ],
    "licenceType": "DGOJ online gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-beatya-online-s-a",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "BEATYA ONLINE, S.A.",
    "brands": [
      "AdmiralBet"
    ],
    "domains": [
      "admiralbet.es"
    ],
    "licenceType": "DGOJ online gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-bet-on-red-digital-s-a-u",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "BET ON RED DIGITAL, S.A.U.",
    "brands": [
      "Marca Apuestas",
      "Marca Casino"
    ],
    "domains": [
      "marcaapuestas.es",
      "marcacasino.es",
      "casinomarca.es"
    ],
    "licenceType": "DGOJ online betting + casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-betfair-international-spain-s-a",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "BETFAIR INTERNATIONAL SPAIN S.A.",
    "brands": [
      "Betfair"
    ],
    "domains": [
      "betfair.es",
      "apuestas.betfair.es"
    ],
    "licenceType": "DGOJ online betting / gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-betway-spain-s-a",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "BETWAY SPAIN, S.A.",
    "brands": [
      "Betway"
    ],
    "domains": [
      "betway.es"
    ],
    "licenceType": "DGOJ online gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-betwin360-spain-s-a",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "BETWIN360 SPAIN, S.A.",
    "brands": [
      "Betfred"
    ],
    "domains": [
      "betfred.es"
    ],
    "licenceType": "DGOJ online gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-bingo-soft-s-a-u",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "BINGO SOFT, S.A.U.",
    "brands": [
      "Yobingo"
    ],
    "domains": [
      "yobingo.es"
    ],
    "licenceType": "DGOJ online bingo / gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-casino-barcelona-interactivo-s-a",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "CASINO BARCELONA INTERACTIVO, S.A.",
    "brands": [
      "Casino Barcelona"
    ],
    "domains": [
      "casinobarcelona.es"
    ],
    "licenceType": "DGOJ online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "spain-casumo-spain-plc",
    "country": "Spain",
    "regionKey": "southern-europe",
    "regulator": "DGOJ",
    "operator": "CASUMO SPAIN PLC",
    "brands": [
      "Casumo"
    ],
    "domains": [
      "casumo.es"
    ],
    "licenceType": "DGOJ online casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.ordenacionjuego.es/es/operadores/buscar",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-32red-plc",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "32Red Plc",
    "brands": [
      "32red.it"
    ],
    "domains": [
      "32red.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-admiral-interactive-srl",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Admiral Interactive Srl",
    "brands": [
      "Admiral Sport",
      "BingoYes",
      "Casino Le Palme",
      "CasinoYes",
      "PokerYes",
      "SlotYes",
      "SportYes"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-ag-communications-limited",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "AG Communications Limited",
    "brands": [
      "Mondo Fortuna"
    ],
    "domains": [
      "mondofortuna.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-agenzia-ippica-luciano-giove-srl",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Agenzia Ippica Luciano Giove Srl",
    "brands": [
      "Giobet",
      "Snai"
    ],
    "domains": [
      "giobet.it",
      "snai.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-apollo-entertainment-ltd",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Apollo Entertainment Ltd",
    "brands": [
      "Casino Action"
    ],
    "domains": [
      "casinoaction.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-baldo-line-srl",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Baldo Line Srl",
    "brands": [
      "Spin and Win"
    ],
    "domains": [
      "spinandwin.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-best-in-game-srl",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Best In Game Srl",
    "brands": [
      "BIG",
      "Big Casino",
      "Big Poker",
      "Bingo Online",
      "Game Paradise"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-bet-class-italia-srl",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Bet Class Italia Srl",
    "brands": [
      "BetClass",
      "Totowinbet"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-bet-games-group-srl",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Bet Games Group Srl",
    "brands": [
      "BG365"
    ],
    "domains": [
      "bg365.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-betclic-ltd",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Betclic Ltd",
    "brands": [
      "Betclic"
    ],
    "domains": [
      "betclic.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-betfair-italia-srl",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Betfair Italia Srl",
    "brands": [
      "Betfair"
    ],
    "domains": [
      "betfair.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-betflag-spa",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Betflag Spa",
    "brands": [
      "Betflag"
    ],
    "domains": [
      "betflag.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-betpoint-srl",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Betpoint Srl",
    "brands": [
      "Betpoint"
    ],
    "domains": [
      "betpoint.it",
      "betpointplus.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-bpg-srl",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "BPG Srl",
    "brands": [
      "NetBet",
      "Casino777"
    ],
    "domains": [
      "netbet.it",
      "netbetcasino.it",
      "casino777.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-bwin-italia-srl",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Bwin Italia Srl",
    "brands": [
      "Bwin"
    ],
    "domains": [
      "bwin.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-bwin-italia-srl-2",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Bwin Italia Srl",
    "brands": [
      "Gioco Digitale",
      "GDPoker",
      "GDCasino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-casino-di-campione-spa",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Casino di Campione Spa",
    "brands": [
      "Casino Campione"
    ],
    "domains": [
      "casinocampione.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-casino-di-venezia-meeting-dining-services-s-r-l",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Casino di Venezia Meeting & Dining Services S.r.l.",
    "brands": [
      "Clickandplay",
      "Casino Venezia Online"
    ],
    "domains": [
      "casinoveneziaonline.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-casino-spa",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Casino SpA",
    "brands": [
      "Casino Sanremo"
    ],
    "domains": [
      "online.casinosanremo.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-domus-bet-srl",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "Domus Bet Srl",
    "brands": [
      "DomusBet",
      "BetStation"
    ],
    "domains": [
      "domusbet.it",
      "betstation.it"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "italy-e-play-24-ita-limited",
    "country": "Italy",
    "regionKey": "southern-europe",
    "regulator": "ADM",
    "operator": "E-play 24 Ita Limited",
    "brands": [
      "BetReal",
      "TWBet",
      "PlatinoBet",
      "DerbyBet",
      "ReSlot",
      "CasinoPlex",
      "RedSport",
      "TopMatch24"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "ADM gioco a distanza concession",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.adm.gov.it/portale/monopoli/giochi/gioco-a-distanza/concessionari-giochi-a-distanza",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-opap-pamestoixima",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "OPAP / Pamestoixima",
    "brands": [
      "Pamestoixima"
    ],
    "domains": [
      "pamestoixima.gr",
      "casino.pamestoixima.gr",
      "opap.gr",
      "opaponline.gr"
    ],
    "licenceType": "HGC licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-kaizen-gaming-stoiximan",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "Kaizen Gaming / Stoiximan",
    "brands": [
      "Stoiximan"
    ],
    "domains": [
      "stoiximan.gr"
    ],
    "licenceType": "HGC licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-bet365-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "Bet365 entity",
    "brands": [
      "Bet365"
    ],
    "domains": [
      "bet365.gr"
    ],
    "licenceType": "HGC licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-novibet-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "Novibet entity",
    "brands": [
      "Novibet"
    ],
    "domains": [
      "novibet.gr"
    ],
    "licenceType": "HGC licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-betsson-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "Betsson entity",
    "brands": [
      "Betsson"
    ],
    "domains": [
      "betsson.gr"
    ],
    "licenceType": "HGC licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-fonbet-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "Fonbet entity",
    "brands": [
      "Fonbet"
    ],
    "domains": [
      "fonbet.gr"
    ],
    "licenceType": "HGC licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-netbet-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "NetBet entity",
    "brands": [
      "NetBet"
    ],
    "domains": [
      "netbet.gr"
    ],
    "licenceType": "HGC licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-pokerstars-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "PokerStars entity",
    "brands": [
      "PokerStars"
    ],
    "domains": [
      "pokerstars.gr",
      "pokerstarscasino.gr",
      "pokerstarssports.gr"
    ],
    "licenceType": "HGC licensed poker / casino / betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-betshop-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "Betshop entity",
    "brands": [
      "Betshop"
    ],
    "domains": [
      "betshop.gr"
    ],
    "licenceType": "HGC licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-bwin-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "Bwin entity",
    "brands": [
      "Bwin"
    ],
    "domains": [
      "bwin.gr"
    ],
    "licenceType": "HGC licensed online betting / gambling",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-interwetten-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "Interwetten entity",
    "brands": [
      "Interwetten"
    ],
    "domains": [
      "interwetten.gr"
    ],
    "licenceType": "HGC licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-winmasters-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "Winmasters entity",
    "brands": [
      "Winmasters"
    ],
    "domains": [
      "winmasters.gr"
    ],
    "licenceType": "HGC licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-sportingbet-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "Sportingbet entity",
    "brands": [
      "Sportingbet"
    ],
    "domains": [
      "sportingbet.gr"
    ],
    "licenceType": "HGC licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "greece-vistabet-entity",
    "country": "Greece",
    "regionKey": "southern-europe",
    "regulator": "Hellenic Gaming Commission",
    "operator": "Vistabet entity",
    "brands": [
      "Vistabet"
    ],
    "domains": [
      "vistabet.gr"
    ],
    "licenceType": "HGC licensed online betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamingcommission.gov.gr/index.php/en/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "cyprus-opap-cyprus-limited",
    "country": "Cyprus",
    "regionKey": "southern-europe",
    "regulator": "National Betting Authority / OPAP Cyprus model",
    "operator": "OPAP Cyprus Limited",
    "brands": [
      "OPAP Cyprus"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Exclusive licence for certain games of chance, 2024-2039",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "cyprus-class-b-licensed-bookmakers",
    "country": "Cyprus",
    "regionKey": "southern-europe",
    "regulator": "National Betting Authority / OPAP Cyprus model",
    "operator": "Class B licensed bookmakers",
    "brands": [
      ".com.cy online betting operators"
    ],
    "domains": [
      ".com.cy online betting operators"
    ],
    "licenceType": "NBA Class B online betting model",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "malta-malta-gaming-authority-b2c-licensees",
    "country": "Malta",
    "regionKey": "southern-europe",
    "regulator": "Malta Gaming Authority",
    "operator": "Malta Gaming Authority B2C licensees",
    "brands": [
      "MGA Type 1 / Type 2 / Type 3 remote gaming operators"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "MGA B2C remote gaming framework",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.mga.org.mt/licensee-hub/licensee-register/",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "gibraltar-gibraltar-remote-gambling-licensees",
    "country": "Gibraltar",
    "regionKey": "southern-europe",
    "regulator": "Gibraltar Gambling Division",
    "operator": "Gibraltar remote gambling licensees",
    "brands": [
      "Gibraltar B2C remote gambling operators"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Gibraltar remote gambling framework",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gibraltar.gov.gi/finance-gaming-and-regulations/remote-gambling",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "croatia-hrvatska-lutrija",
    "country": "Croatia",
    "regionKey": "southern-europe",
    "regulator": "Croatian Ministry of Finance / gambling authority",
    "operator": "Hrvatska Lutrija",
    "brands": [
      "Hrvatska Lutrija"
    ],
    "domains": [
      "lutrija.hr"
    ],
    "licenceType": "Croatian lottery / online gambling model",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "croatia-supersport",
    "country": "Croatia",
    "regionKey": "southern-europe",
    "regulator": "Croatian Ministry of Finance / gambling authority",
    "operator": "SuperSport",
    "brands": [
      "SuperSport"
    ],
    "domains": [
      "supersport.hr"
    ],
    "licenceType": "Croatia licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "croatia-germania-sport",
    "country": "Croatia",
    "regionKey": "southern-europe",
    "regulator": "Croatian Ministry of Finance / gambling authority",
    "operator": "Germania Sport",
    "brands": [
      "Germania Sport"
    ],
    "domains": [
      "germaniasport.hr"
    ],
    "licenceType": "Croatia licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "croatia-favbet",
    "country": "Croatia",
    "regionKey": "southern-europe",
    "regulator": "Croatian Ministry of Finance / gambling authority",
    "operator": "Favbet",
    "brands": [
      "Favbet"
    ],
    "domains": [
      "favbet.hr"
    ],
    "licenceType": "Croatia licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "croatia-psk",
    "country": "Croatia",
    "regionKey": "southern-europe",
    "regulator": "Croatian Ministry of Finance / gambling authority",
    "operator": "PSK",
    "brands": [
      "PSK"
    ],
    "domains": [
      "psk.hr"
    ],
    "licenceType": "Croatia licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "croatia-admiral",
    "country": "Croatia",
    "regionKey": "southern-europe",
    "regulator": "Croatian Ministry of Finance / gambling authority",
    "operator": "Admiral",
    "brands": [
      "Admiral"
    ],
    "domains": [
      "admiral.hr"
    ],
    "licenceType": "Croatia licensed online betting / casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "serbia-serbian-games-of-chance-administration-licensed-operators",
    "country": "Serbia",
    "regionKey": "southern-europe",
    "regulator": "Serbian Games of Chance Administration",
    "operator": "Serbian Games of Chance Administration licensed operators",
    "brands": [
      "Local Serbian licensed betting / casino operators"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Serbia regulated online casino + online betting model",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovenia-loterija-slovenije-d-d-2",
    "country": "Slovenia",
    "regionKey": "southern-europe",
    "regulator": "Slovenian concession / gambling authority",
    "operator": "Loterija Slovenije d.d.",
    "brands": [
      "Loterija Slovenije"
    ],
    "domains": [
      "loterija.si"
    ],
    "licenceType": "Slovenian concession model, lottery / e-games",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "slovenia-sportna-loterija-d-d-2",
    "country": "Slovenia",
    "regionKey": "southern-europe",
    "regulator": "Slovenian concession / gambling authority",
    "operator": "Sportna Loterija d.d.",
    "brands": [
      "Sportna Loterija"
    ],
    "domains": [
      "sportna-loterija.si"
    ],
    "licenceType": "Slovenian concession model, sports betting / e-games",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "Official register refresh required",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-36gaming-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "36Gaming Limited",
    "brands": [
      "36vegas.co.uk"
    ],
    "domains": [
      "36vegas.co.uk"
    ],
    "licenceType": "Remote casino + bingo + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-888-uk-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "888 UK Limited",
    "brands": [
      "888",
      "888casino",
      "888poker",
      "888sport"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + poker + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-ag-communications-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "AG Communications Limited",
    "brands": [
      "Mr Play",
      "Karamba",
      "Hopa",
      "LuckLand",
      "Mr Mega",
      "Regent Play",
      "Griffon Casino",
      "MillionPot",
      "VegasLand",
      "ZetBet",
      "NeptunePlay",
      "PlayLuck",
      "PlazaRoyal",
      "Betiton",
      "QueenPlay",
      "others"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino / bingo / betting portfolio",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-anakatech-interactive-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Anakatech Interactive Limited",
    "brands": [
      "Anakatech casino brands"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-apollo-entertainment-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Apollo Entertainment Limited",
    "brands": [
      "Casino Action",
      "Apollo brands"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-betfair-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Betfair Limited",
    "brands": [
      "Betfair",
      "Betfair Casino",
      "Betfair Poker"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote betting + casino + poker",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-bonne-terre-gaming-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Bonne Terre Gaming Limited",
    "brands": [
      "Sky Vegas",
      "Sky Casino",
      "Sky Bingo",
      "Sky Poker"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-broadway-gaming-ireland-df-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Broadway Gaming Ireland DF Limited",
    "brands": [
      "Wink Slots",
      "Sing Bingo",
      "Costa Bingo",
      "888Ladies",
      "888Bingo"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-broadway-gaming-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Broadway Gaming Limited",
    "brands": [
      "Broadway bingo / casino brands"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-bv-gaming-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "BV Gaming Limited",
    "brands": [
      "BetVictor",
      "BetVictor Casino",
      "Heart Bingo"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-bxo-holdings-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "BXO Holdings Limited",
    "brands": [
      "bynton.com"
    ],
    "domains": [
      "bynton.com",
      "myarcade.co.uk",
      "myarkade.co.uk",
      "reelscasino.co.uk",
      "richmondslots.com",
      "seasideslots.com",
      "voodoslots.com"
    ],
    "licenceType": "Remote casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-eu-lotto-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "EU Lotto Limited",
    "brands": [
      "Lottoland"
    ],
    "domains": [
      "lottoland.co.uk"
    ],
    "licenceType": "Remote betting + casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-football-pools-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Football Pools Limited",
    "brands": [
      "footballpools.com"
    ],
    "domains": [
      "footballpools.com",
      "thepools.com",
      "rangerspools.com"
    ],
    "licenceType": "Remote casino + betting / pools",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-gamesys-operations-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Gamesys Operations Limited",
    "brands": [
      "Jackpotjoy",
      "Bally Casino",
      "Virgin Games",
      "Monopoly Casino",
      "Rainbow Riches Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-gamesys-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Gamesys Limited",
    "brands": [
      "Gamesys platform / software"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote gambling software / platform",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-grace-media-gibraltar-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Grace Media (Gibraltar) Limited",
    "brands": [
      "Grace Media white-label casino brands"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-hippodrome-casino-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Hippodrome Casino Limited",
    "brands": [
      "hippodromecasino.com"
    ],
    "domains": [
      "hippodromecasino.com"
    ],
    "licenceType": "Remote casino + bingo + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-hillside-uk-gaming-enc",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Hillside (UK Gaming) ENC",
    "brands": [
      "Bet365"
    ],
    "domains": [
      "bet365.com"
    ],
    "licenceType": "Remote casino / gaming",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-hillside-uk-sports-enc",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Hillside (UK Sports) ENC",
    "brands": [
      "Bet365"
    ],
    "domains": [
      "bet365.com"
    ],
    "licenceType": "Remote betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-jumpman-gaming-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Jumpman Gaming Limited",
    "brands": [
      "Jumpman white-label casino/bingo brands",
      "many others"
    ],
    "domains": [
      "slotsroyale.co.uk",
      "thesunplay.co.uk",
      "matchupcasino.com"
    ],
    "licenceType": "Remote casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-l-l-europe-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "L & L Europe Limited",
    "brands": [
      "Pub Casino",
      "All British Casino",
      "L&L brands"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-leovegas-gaming-plc",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "LeoVegas Gaming PLC",
    "brands": [
      "LeoVegas",
      "BetMGM UK",
      "Pink Casino",
      "BetUK"
    ],
    "domains": [
      "21.co.uk"
    ],
    "licenceType": "Remote casino + bingo + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-platinum-gaming-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Platinum Gaming Limited",
    "brands": [
      "Unibet",
      "32Red"
    ],
    "domains": [
      "Bingo.com",
      "unibet.co.uk",
      "32red.com"
    ],
    "licenceType": "Remote casino + bingo + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-playquarry-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Playquarry Limited",
    "brands": [
      "playquarry.com"
    ],
    "domains": [
      "playquarry.com",
      "mcbookie.com"
    ],
    "licenceType": "Remote casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-ppb-entertainment-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "PPB Entertainment Limited",
    "brands": [
      "Paddy Power",
      "Betfair"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo / betting group",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-progressplay-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "ProgressPlay Limited",
    "brands": [
      "ProgressPlay white-label casino/betting brands",
      "Stake Spin",
      "Rain Bet Splash",
      "Booming Casino",
      "others"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-scgo-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "SCGO Limited",
    "brands": [
      "VBET"
    ],
    "domains": [
      "vbet.co.uk",
      "highbet.co.uk",
      "arrowbet.co.uk"
    ],
    "licenceType": "Remote casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-sharedbet-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Sharedbet Limited",
    "brands": [
      "nrg.bet"
    ],
    "domains": [
      "nrg.bet"
    ],
    "licenceType": "Remote betting + casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-skill-on-net-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Skill On Net Limited",
    "brands": [
      "PlayOJO",
      "Genting Casino",
      "SpinGenie",
      "Slingo",
      "Zingo Bingo",
      "Prime Casino",
      "many others"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-small-screen-casinos-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Small Screen Casinos Limited",
    "brands": [
      "The Phone Casino",
      "Vegas Moose",
      "Red7 Slots",
      "Bingo TG",
      "Free Daily Spins"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-targetlocal-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Targetlocal Limited",
    "brands": [
      "messagebet.co.uk"
    ],
    "domains": [
      "messagebet.co.uk",
      "messagebets.com",
      "kenhowells.com"
    ],
    "licenceType": "Remote casino + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-vf2011-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "VF2011 Limited",
    "brands": [
      "The Sun Vegas",
      "Sun Bingo",
      "Fabulous Bingo"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo / white-label brands",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-videoslots-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Videoslots Limited",
    "brands": [
      "Videoslots",
      "Mr Vegas",
      "Mega Riches"
    ],
    "domains": [
      "videoslots.co.uk",
      "videoslots.com",
      "mrvegas.com",
      "megariches.com"
    ],
    "licenceType": "Remote casino + bingo + betting",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-whg-international-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "WHG (International) Limited",
    "brands": [
      "William Hill"
    ],
    "domains": [
      "williamhill.com"
    ],
    "licenceType": "Remote betting + casino / William Hill online",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-west-gaming-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "West Gaming Limited",
    "brands": [
      "City Casino"
    ],
    "domains": [
      "citycasino.bet"
    ],
    "licenceType": "Remote casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-betfred-technology-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Betfred Technology Limited",
    "brands": [
      "Betfred gaming platform / game host"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino game host + gambling software",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-amelco-uk-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Amelco UK Limited",
    "brands": [
      "amelco.co.uk"
    ],
    "domains": [
      "amelco.co.uk"
    ],
    "licenceType": "Remote casino game host + betting host + gambling software",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-arrise-solutions-malta-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Arrise Solutions (Malta) Limited",
    "brands": [
      "Pragmatic Play / Arrise B2B services"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote gambling software / B2B iGaming supplier",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-digital-gaming-solutions-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Digital Gaming Solutions Limited",
    "brands": [
      "Digital Gaming Solutions"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote gambling operator",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-swifty-global-uk-ltd",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Swifty Global (UK) Ltd",
    "brands": [
      "Swifty Sports"
    ],
    "domains": [
      "swiftysports.co.uk",
      "swiftypredictions.co.uk"
    ],
    "licenceType": "Remote betting + casino-style products",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-32red-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "32Red Limited",
    "brands": [
      "32Red"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "UKGC-licensed casino operator / Kindred-related brand history",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-netbet-enterprises-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Netbet Enterprises Limited",
    "brands": [
      "NetBet"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote sportsbook / casino operator",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-clarkson-bell-ltd",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Clarkson Bell Ltd",
    "brands": [
      "Multiple sportsbook / iGaming brands"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote betting / iGaming",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-dribble-media-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Dribble Media Limited",
    "brands": [
      "Midnite"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote betting + casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-mrq-operator-entity",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "MrQ operator entity",
    "brands": [
      "MrQ"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-casumo-services-limited-casumo-entity",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Casumo Services Limited / Casumo entity",
    "brands": [
      "Casumo"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-rank-digital-gaming-entity",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Rank Digital Gaming entity",
    "brands": [
      "Mecca Bingo",
      "Grosvenor Casino online"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino + bingo",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-virgin-bet-related-operator-entity",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Virgin Bet / related operator entity",
    "brands": [
      "Virgin Bet",
      "Virgin Games"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote betting + casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-ballys-related-uk-entity",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Ballys / related UK entity",
    "brands": [
      "Bally Casino"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  },
  {
    "id": "united-kingdom-onyx-gaming-limited",
    "country": "United Kingdom",
    "regionKey": "uk",
    "regulator": "UK Gambling Commission",
    "operator": "Onyx Gaming Limited",
    "brands": [
      "Onyx / transferred casino brands"
    ],
    "domains": [
      "Not yet enriched"
    ],
    "licenceType": "Remote casino / white-label history",
    "licenceNumber": "Not yet enriched",
    "licenceStatus": "Source refresh required",
    "parent": "Not yet enriched",
    "cfo": "Not yet enriched",
    "contactEmail": "Not yet enriched",
    "sourceUrl": "https://www.gamblingcommission.gov.uk/public-register/businesses",
    "confidence": "Source indexed",
    "notes": "Indexed from the latest master list. Confirm licence status against the official regulator register before commercial use."
  }
];

MARKET_OVERVIEW.length = 0;
MARKET_OVERVIEW.push(...IMPORTED_MARKETS);
OPERATORS.length = 0;
OPERATORS.push(...IMPORTED_OPERATORS);
