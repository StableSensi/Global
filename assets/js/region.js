const region = regionByKey(window.REGION_KEY);
const markets = marketsByRegion(window.REGION_KEY);
const regionOperators = operatorsByRegion(window.REGION_KEY);

const els = {
  title: document.getElementById("regionTitle"),
  subtitle: document.getElementById("regionSubtitle"),
  status: document.getElementById("regionStatus"),
  marketCount: document.getElementById("marketCount"),
  operatorCount: document.getElementById("operatorCount"),
  brandDomainCount: document.getElementById("brandDomainCount"),
  pendingCount: document.getElementById("pendingCount"),
  countryCards: document.getElementById("countryCards"),
  priorityQueue: document.getElementById("priorityQueue"),
  operatorPreview: document.getElementById("operatorPreview"),
  marketRows: document.getElementById("marketRows"),
  marketTableCount: document.getElementById("marketTableCount"),
  operatorRows: document.getElementById("operatorRows"),
  operatorTableCount: document.getElementById("operatorTableCount"),
  searchInput: document.getElementById("searchInput"),
  countryFilter: document.getElementById("countryFilter"),
  licenceFilter: document.getElementById("licenceFilter"),
  confidenceFilter: document.getElementById("confidenceFilter"),
  statusFilter: document.getElementById("statusFilter"),
  emptyState: document.getElementById("emptyState"),
  sourceCount: document.getElementById("sourceCount"),
  sourceList: document.getElementById("sourceList"),
  workflowGrid: document.getElementById("workflowGrid"),
  rulesGrid: document.getElementById("rulesGrid")
};

const workflowSteps = [
  "Start with the official regulator source",
  "Capture licensed legal entities",
  "Map brands and approved domains",
  "Connect operators to ownership context",
  "Enrich leadership and finance contacts only when sourced",
  "Refresh licence status before commercial use",
  "Record confidence and source quality",
  "Keep unresolved fields clearly marked"
];

const dataQualityRules = [
  "Do not include unlicensed brands",
  "Do not infer CFO names without a source",
  "Do not mix land-based casino properties with online operators",
  "Always separate brand name from legal operator",
  "Use regulator source as primary validation",
  "Use LinkedIn only as secondary enrichment",
  "Mark missing data as not yet enriched instead of guessing"
];

function statusClass(value) {
  const normalized = String(value).toLowerCase();
  if (normalized.includes("seed") || normalized.includes("high")) return "seed";
  if (normalized.includes("medium")) return "medium";
  if (normalized.includes("low")) return "low";
  if (normalized.includes("pending")) return "pending";
  return "verify";
}

function renderTags(values, extraClass = "") {
  return values.map((value) => `<span class="tag ${extraClass}">${escapeHtml(value)}</span>`).join("");
}

function renderSource(url) {
  if (!String(url).startsWith("http")) {
    return `<span class="source-link">${escapeHtml(url)}</span>`;
  }
  return `<a class="source-link" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(url)}</a>`;
}

function appendOptions(select, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function renderHeader() {
  const countries = markets.map((market) => market.country).join(", ");
  const nextMarket = markets.find((market) => !String(market.sourceUrl).startsWith("http"))?.country || markets[0]?.country;

  document.title = `${region.name} iGaming Operators | Market Intelligence`;
  els.title.textContent = `${region.name} Market Intelligence`;
  els.subtitle.textContent = `Country coverage for ${countries}. Drill into market profiles, source pathways and operator entity records.`;
  els.status.innerHTML = `<strong>Recommended review</strong><span>Refresh ${escapeHtml(nextMarket)} against the latest official register before commercial use.</span>`;
}

function renderSummary() {
  els.marketCount.textContent = markets.length;
  els.operatorCount.textContent = knownOperators(regionOperators).length;
  els.brandDomainCount.textContent = knownBrandDomainCount(regionOperators);
  els.pendingCount.textContent = markets.filter((market) => market.dataStatus.includes("Pending")).length;
}

function renderCountryCards() {
  els.countryCards.innerHTML = markets.map((market) => {
    const operators = operatorsByCountry(market.country);
    const seeded = knownOperators(operators).length;
    const domains = operators.reduce((total, row) => total + row.domains.filter((domain) => domain !== "To verify").length, 0);

    return `
      <a class="country-card" href="${countryUrl(market.country)}">
        <div>
          <span class="status ${statusClass(market.dataStatus)}">${escapeHtml(market.dataStatus)}</span>
          <h3>${escapeHtml(market.country)}</h3>
          <p>${escapeHtml(market.regulator)}</p>
        </div>
        <div class="mini-metrics">
          <span><strong>${seeded}</strong> records</span>
          <span><strong>${domains}</strong> domains</span>
        </div>
      </a>
    `;
  }).join("");
}

function renderPriorityQueue() {
  els.priorityQueue.innerHTML = [...markets]
    .sort((a, b) => Number(a.country === "Denmark") - Number(b.country === "Denmark"))
    .map((market, index) => {
      const operators = knownOperators(operatorsByCountry(market.country)).length;
      return `
        <a class="priority-row" href="${countryUrl(market.country)}">
          <span>${index + 1}</span>
          <div>
            <strong>${escapeHtml(market.country)}</strong>
            <small>${operators ? `${operators} operator records` : "Source review required"}</small>
          </div>
          <em>${escapeHtml(market.dataStatus)}</em>
        </a>
      `;
    }).join("");
}

function operatorCard(row) {
  const isTask = row.operator === "To be extracted";
  const href = isTask ? countryUrl(row.country) : operatorUrl(row);
  return `
    <a class="operator-card" href="${href}">
      <div>
        <span class="status ${statusClass(row.confidence)}">${escapeHtml(row.confidence)}</span>
        <h3>${escapeHtml(isTask ? `${row.country} market profile` : row.operator)}</h3>
        <p>${escapeHtml(row.country)} · ${escapeHtml(row.licenceType)}</p>
      </div>
      <div class="stack">${renderTags(row.brands.slice(0, 4))}</div>
    </a>
  `;
}

function renderOperatorPreview() {
  els.operatorPreview.innerHTML = regionOperators.slice(0, 8).map(operatorCard).join("");
}

function renderMarketRows() {
  els.marketRows.innerHTML = markets.map((market) => `
    <tr>
      <td><a href="${countryUrl(market.country)}"><strong>${escapeHtml(market.country)}</strong></a></td>
      <td>${escapeHtml(market.regulator)}</td>
      <td>${escapeHtml(market.licenceType)}</td>
      <td>${renderSource(market.sourceUrl)}</td>
      <td><span class="status ${statusClass(market.dataStatus)}">${escapeHtml(market.dataStatus)}</span></td>
      <td>${escapeHtml(market.notes)}</td>
    </tr>
  `).join("");

  els.marketTableCount.textContent = `${markets.length} markets`;
}

function populateFilters() {
  appendOptions(els.countryFilter, [...new Set(regionOperators.map((row) => row.country))].sort());
  appendOptions(els.licenceFilter, [...new Set(regionOperators.flatMap((row) => row.licenceType.split(",").map((item) => item.trim())))].sort());
  appendOptions(els.confidenceFilter, [...new Set(regionOperators.map((row) => row.confidence))].sort());
  appendOptions(els.statusFilter, [...new Set(regionOperators.map((row) => row.licenceStatus))].sort());
}

function rowMatchesFilters(row) {
  const search = els.searchInput.value.trim().toLowerCase();
  const country = els.countryFilter.value;
  const licence = els.licenceFilter.value;
  const confidence = els.confidenceFilter.value;
  const status = els.statusFilter.value;

  const searchable = [
    row.country,
    row.regulator,
    row.operator,
    row.brands.join(" "),
    row.domains.join(" "),
    row.licenceType,
    row.licenceNumber,
    row.licenceStatus,
    row.parent,
    row.cfo,
    row.contactEmail,
    row.sourceUrl,
    row.confidence,
    row.notes
  ].join(" ").toLowerCase();

  return (!search || searchable.includes(search))
    && (!country || row.country === country)
    && (!licence || row.licenceType.split(",").map((item) => item.trim()).includes(licence))
    && (!confidence || row.confidence === confidence)
    && (!status || row.licenceStatus === status);
}

function renderOperatorRows() {
  const visibleRows = regionOperators.filter(rowMatchesFilters);
  els.operatorRows.innerHTML = visibleRows.map((row) => {
    const isTask = row.operator === "To be extracted";
    return `
      <tr>
        <td><a href="${countryUrl(row.country)}"><strong>${escapeHtml(row.country)}</strong></a></td>
        <td>${escapeHtml(row.regulator)}</td>
        <td><a href="${isTask ? countryUrl(row.country) : operatorUrl(row)}"><strong>${escapeHtml(row.operator)}</strong></a></td>
        <td><div class="stack">${renderTags(row.brands)}</div></td>
        <td><div class="stack">${renderTags(row.domains, "domain")}</div></td>
        <td>${escapeHtml(row.licenceType)}</td>
        <td>${escapeHtml(row.licenceNumber)}</td>
        <td><span class="status ${statusClass(row.licenceStatus)}">${escapeHtml(row.licenceStatus)}</span></td>
        <td>${escapeHtml(row.parent)}</td>
        <td>${escapeHtml(row.cfo)}</td>
        <td>${escapeHtml(row.contactEmail)}</td>
        <td>${renderSource(row.sourceUrl)}</td>
        <td><span class="status ${statusClass(row.confidence)}">${escapeHtml(row.confidence)}</span></td>
        <td>${escapeHtml(row.notes)}</td>
      </tr>
    `;
  }).join("");

  els.emptyState.classList.toggle("visible", visibleRows.length === 0);
  els.operatorTableCount.textContent = `${visibleRows.length} of ${regionOperators.length} rows shown`;
}

function renderSources() {
  els.sourceCount.textContent = `${markets.length} sources`;
  els.sourceList.innerHTML = markets.map((market) => `
    <article class="source-card">
      <div>
        <span class="status ${statusClass(market.dataStatus)}">${escapeHtml(market.dataStatus)}</span>
        <h3>${escapeHtml(market.country)}</h3>
        <p>${escapeHtml(market.regulator)}</p>
      </div>
      ${String(market.sourceUrl).startsWith("http") ? `<a href="${escapeHtml(market.sourceUrl)}" target="_blank" rel="noopener">${escapeHtml(market.sourceUrl)}</a>` : `<span>${escapeHtml(market.sourceUrl)}</span>`}
      <small>${escapeHtml(market.notes)}</small>
    </article>
  `).join("");
}

function renderWorkflow() {
  els.workflowGrid.innerHTML = workflowSteps.map((step, index) => `
    <article class="step">
      <div class="step-number">${index + 1}</div>
      <h3>${escapeHtml(step)}</h3>
      <p>${index === 0 ? "Primary-source validation comes before enrichment." : "Keep every record traceable, current and source-backed."}</p>
    </article>
  `).join("");
}

function renderRules() {
  els.rulesGrid.innerHTML = dataQualityRules.map((rule) => `
    <article class="rule">
      <h3>${escapeHtml(rule)}</h3>
      <p>Apply this rule before publishing or using enriched market data.</p>
    </article>
  `).join("");
}

function bindFilters() {
  [els.searchInput, els.countryFilter, els.licenceFilter, els.confidenceFilter, els.statusFilter]
    .forEach((control) => control.addEventListener("input", renderOperatorRows));
}

function bindTabs() {
  document.querySelectorAll(".workspace-tabs button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".workspace-tabs button").forEach((tab) => tab.classList.remove("is-active"));
      document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.add("hidden-panel"));
      button.classList.add("is-active");
      document.getElementById(`tab-${button.dataset.tab}`).classList.remove("hidden-panel");
    });
  });
}

if (!region) {
  window.location.href = "index.html";
} else {
  renderHeader();
  renderSummary();
  renderCountryCards();
  renderPriorityQueue();
  renderOperatorPreview();
  renderMarketRows();
  populateFilters();
  renderOperatorRows();
  renderSources();
  renderWorkflow();
  renderRules();
  bindFilters();
  bindTabs();
}
