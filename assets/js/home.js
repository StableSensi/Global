const els = {
  regionGrid: document.getElementById("regionGrid"),
  priorityList: document.getElementById("priorityList"),
  confidenceGrid: document.getElementById("confidenceGrid"),
  searchInput: document.getElementById("globalSearch"),
  searchResults: document.getElementById("searchResults"),
  marketCount: document.getElementById("marketCount"),
  operatorCount: document.getElementById("operatorCount"),
  sourceCount: document.getElementById("sourceCount"),
  pendingCount: document.getElementById("pendingCount")
};

function pendingMarketCount(regionKey) {
  return marketsByRegion(regionKey).filter((market) => market.dataStatus.includes("Pending")).length;
}

function renderSummary() {
  els.marketCount.textContent = MARKET_OVERVIEW.length;
  els.operatorCount.textContent = knownOperators().length;
  els.sourceCount.textContent = new Set(MARKET_OVERVIEW.map((market) => market.sourceUrl)).size;
  els.pendingCount.textContent = MARKET_OVERVIEW.filter((market) => market.dataStatus.includes("Pending")).length;
}

function renderRegions() {
  els.regionGrid.innerHTML = REGIONS.map((region) => {
    const markets = marketsByRegion(region.key);
    const operatorCount = knownOperators(operatorsByRegion(region.key)).length;
    const sourceCount = new Set(markets.map((market) => market.sourceUrl)).size;
    const status = operatorCount > 0 ? "Live coverage" : "Source mapped";

    return `
      <a class="region-card product-card" href="${region.page}">
        <div>
          <span class="status ${operatorCount > 0 ? "seed" : "pending"}">${escapeHtml(status)}</span>
          <h3>${escapeHtml(region.name)}</h3>
          <p>${markets.length} markets · ${operatorCount} operators · ${sourceCount} source registers</p>
        </div>
        <span class="card-cta">View workspace</span>
      </a>
    `;
  }).join("");
}

function renderPriorityMarkets() {
  const priority = ["United Kingdom", "Denmark", "Sweden", "Malta", "Germany", "Netherlands"]
    .map((country) => marketByCountry(country))
    .filter(Boolean);

  els.priorityList.innerHTML = priority.map((market, index) => {
    const region = regionByKey(market.regionKey);
    const operators = operatorsByCountry(market.country);
    const seeded = knownOperators(operators).length;

    return `
      <a class="priority-row" href="${countryUrl(market.country)}">
        <span>${index + 1}</span>
        <div>
          <strong>${escapeHtml(market.country)}</strong>
          <small>${escapeHtml(region.name)} · ${seeded ? `${seeded} operator records` : "Source review required"}</small>
        </div>
        <em>${escapeHtml(market.dataStatus)}</em>
      </a>
    `;
  }).join("");
}

function renderConfidence() {
  const sourceMapped = MARKET_OVERVIEW.length;
  const seeded = knownOperators().length;
  const pending = MARKET_OVERVIEW.filter((market) => market.dataStatus.includes("Pending")).length;
  const domains = OPERATORS.reduce((total, row) => total + row.domains.filter((domain) => domain !== "To verify").length, 0);

  const items = [
    ["Markets indexed", sourceMapped, "Each market has a regulator or source pathway attached."],
    ["Operator records", seeded, "Legal entities are organized by market, brand and licence model."],
    ["Brand/domain links", domains, "Known brand and domain relationships are searchable across the site."],
    ["Refresh queue", pending, "Markets flagged for official register refresh or source completion."]
  ];

  els.confidenceGrid.innerHTML = items.map(([label, value, note]) => `
    <article>
      <strong>${value}</strong>
      <span>${escapeHtml(label)}</span>
      <small>${escapeHtml(note)}</small>
    </article>
  `).join("");
}

function searchItems(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const marketResults = MARKET_OVERVIEW
    .filter((market) => [market.country, market.regulator, market.licenceType].join(" ").toLowerCase().includes(normalized))
    .map((market) => ({
      type: "Market",
      title: market.country,
      meta: `${regionByKey(market.regionKey).name} · ${market.regulator}`,
      url: countryUrl(market.country)
    }));

  const operatorResults = OPERATORS
    .filter((row) => [
      row.operator,
      row.country,
      row.regulator,
      row.brands.join(" "),
      row.domains.join(" "),
      row.licenceType
    ].join(" ").toLowerCase().includes(normalized))
    .slice(0, 8)
    .map((row) => ({
      type: row.operator === "To be extracted" ? "Market" : "Operator",
      title: row.operator === "To be extracted" ? `${row.country} market profile` : row.operator,
      meta: `${row.country} · ${row.licenceType}`,
      url: row.operator === "To be extracted" ? countryUrl(row.country) : operatorUrl(row)
    }));

  return [...operatorResults, ...marketResults].slice(0, 10);
}

function renderSearch() {
  const results = searchItems(els.searchInput.value);
  if (!els.searchInput.value.trim()) {
    els.searchResults.innerHTML = `<p>Search across operators, brands, domains, countries and regulators.</p>`;
    return;
  }

  if (!results.length) {
    els.searchResults.innerHTML = `<p>No matching market intelligence found.</p>`;
    return;
  }

  els.searchResults.innerHTML = results.map((result) => `
    <a href="${result.url}">
      <span>${escapeHtml(result.type)}</span>
      <strong>${escapeHtml(result.title)}</strong>
      <small>${escapeHtml(result.meta)}</small>
    </a>
  `).join("");
}

function bindSearch() {
  els.searchInput.addEventListener("input", renderSearch);
}

renderSummary();
renderRegions();
renderPriorityMarkets();
renderConfidence();
renderSearch();
bindSearch();
