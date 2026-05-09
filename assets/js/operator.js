const params = new URLSearchParams(window.location.search);
const operator = operatorBySlug(params.get("operator") || "");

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

function renderOperator() {
  if (!operator) {
    document.body.innerHTML = `<main class="page"><h1>Operator not found</h1><p><a href="index.html">Return to home</a></p></main>`;
    return;
  }

  const market = marketByCountry(operator.country);
  const region = regionByKey(operator.regionKey);

  document.title = `${operator.operator} Operator Profile`;
  document.getElementById("countryBackLink").href = countryUrl(operator.country);
  document.getElementById("countryBackLink").textContent = `${operator.country} profile`;
  document.getElementById("operatorTitle").textContent = operator.operator;
  document.getElementById("operatorSubtitle").textContent = `${operator.country} · ${operator.regulator}`;
  document.getElementById("operatorStatus").innerHTML = `<strong>${escapeHtml(operator.licenceStatus)}</strong><span>${escapeHtml(operator.notes)}</span>`;
  document.getElementById("legalEntity").textContent = operator.operator;
  document.getElementById("operatorCountry").textContent = `${operator.country} · ${region.name}`;
  document.getElementById("operatorLicence").textContent = operator.licenceType;
  document.getElementById("operatorConfidence").textContent = operator.confidence;
  document.getElementById("operatorBrands").innerHTML = renderTags(operator.brands);
  document.getElementById("operatorDomains").innerHTML = renderTags(operator.domains, "domain");

  document.getElementById("companyFields").innerHTML = `
    <dt>Parent / holding company</dt><dd>${escapeHtml(operator.parent)}</dd>
    <dt>Finance lead</dt><dd>${escapeHtml(operator.cfo)}</dd>
    <dt>Contact email</dt><dd>${escapeHtml(operator.contactEmail)}</dd>
    <dt>Licence number</dt><dd>${escapeHtml(operator.licenceNumber)}</dd>
  `;

  document.getElementById("operatorSource").innerHTML = `
    <article class="source-card">
      <div>
        <span class="status ${statusClass(operator.confidence)}">${escapeHtml(operator.confidence)}</span>
        <h3>${escapeHtml(market.regulator)}</h3>
        <p>${escapeHtml(operator.country)}</p>
      </div>
      ${String(operator.sourceUrl).startsWith("http") ? `<a href="${escapeHtml(operator.sourceUrl)}" target="_blank" rel="noopener">${escapeHtml(operator.sourceUrl)}</a>` : `<span>${escapeHtml(operator.sourceUrl)}</span>`}
      <small>${escapeHtml(operator.notes)}</small>
    </article>
  `;
}

renderOperator();
