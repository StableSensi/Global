const params = new URLSearchParams(window.location.search);
const market = marketBySlug(params.get("market") || "");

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

function operatorCard(row) {
  const isTask = row.operator === "To be extracted";
  return `
    <a class="operator-card" href="${isTask ? countryUrl(row.country) : operatorUrl(row)}">
      <div>
        <span class="status ${statusClass(row.confidence)}">${escapeHtml(row.confidence)}</span>
        <h3>${escapeHtml(isTask ? "Market profile" : row.operator)}</h3>
        <p>${escapeHtml(row.licenceType)}</p>
      </div>
      <div class="stack">${renderTags(row.brands.slice(0, 5))}</div>
    </a>
  `;
}

function renderCountry() {
  if (!market) {
    document.body.innerHTML = `<main class="page"><h1>Market not found</h1><p><a href="index.html">Return to home</a></p></main>`;
    return;
  }

  const region = regionByKey(market.regionKey);
  const operators = operatorsByCountry(market.country);
  const seeded = knownOperators(operators).length;

  document.title = `${market.country} iGaming Market Profile`;
  document.getElementById("regionBackLink").href = region.page;
  document.getElementById("regionBackLink").textContent = `${region.name} workspace`;
  document.getElementById("countryTitle").textContent = `${market.country} Market Profile`;
  document.getElementById("countrySubtitle").textContent = `${region.name} · ${market.licenceType}`;
  document.getElementById("countryStatus").innerHTML = `<strong>${escapeHtml(market.dataStatus)}</strong><span>${escapeHtml(market.notes)}</span>`;
  document.getElementById("regulatorName").textContent = market.regulator;
  document.getElementById("licenceTypes").textContent = market.licenceType;
  document.getElementById("countryOperatorCount").textContent = seeded;
  document.getElementById("countryBrandDomainCount").textContent = knownBrandDomainCount(operators);

  document.getElementById("countrySource").innerHTML = `
    <article class="source-card">
      <div>
        <span class="status ${statusClass(market.dataStatus)}">${escapeHtml(market.dataStatus)}</span>
        <h3>${escapeHtml(market.regulator)}</h3>
        <p>${escapeHtml(market.country)}</p>
      </div>
      ${String(market.sourceUrl).startsWith("http") ? `<a href="${escapeHtml(market.sourceUrl)}" target="_blank" rel="noopener">${escapeHtml(market.sourceUrl)}</a>` : `<span>${escapeHtml(market.sourceUrl)}</span>`}
      <small>${escapeHtml(market.notes)}</small>
    </article>
  `;

  document.getElementById("countryOperators").innerHTML = operators.map(operatorCard).join("");
}

renderCountry();
