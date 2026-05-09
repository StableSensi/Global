document.body.innerHTML = `
  <main class="page product-page">
    <nav class="home-topbar" aria-label="Site navigation">
      <a class="brand-mark" href="index.html">RegIntel</a>
      <a href="index.html">Market overview</a>
    </nav>

    <header class="region-hero product-hero">
      <div class="hero-copy">
        <p class="eyebrow">Regional intelligence</p>
        <h1 id="regionTitle">iGaming Research Workspace</h1>
        <p class="subtitle" id="regionSubtitle"></p>
      </div>
      <aside class="region-status" id="regionStatus"></aside>
    </header>

    <section class="kpi-strip elevated-strip" aria-label="Region summary">
      <article><strong id="marketCount">0</strong><span>Markets</span></article>
      <article><strong id="operatorCount">0</strong><span>Operator records</span></article>
      <article><strong id="brandDomainCount">0</strong><span>Brands/domains</span></article>
      <article><strong id="pendingCount">0</strong><span>Refresh queue</span></article>
    </section>

    <nav class="workspace-tabs" aria-label="Region sections">
      <button class="is-active" type="button" data-tab="overview">Overview</button>
      <button type="button" data-tab="markets">Markets</button>
      <button type="button" data-tab="operators">Operators</button>
      <button type="button" data-tab="sources">Sources</button>
      <button type="button" data-tab="workflow">Workflow</button>
    </nav>

    <section class="tab-panel" id="tab-overview">
      <div class="executive-grid">
        <article class="insight-panel">
          <div class="section-header compact-header"><div><h2>Country Coverage</h2><p>Open a market profile for regulator, source and operator detail.</p></div></div>
          <div class="country-grid" id="countryCards"></div>
        </article>
        <article class="insight-panel">
          <div class="section-header compact-header"><div><h2>Priority Queue</h2><p>Markets to review first when refreshing this region.</p></div></div>
          <div class="priority-list compact-list" id="priorityQueue"></div>
        </article>
      </div>
      <section class="section">
        <div class="section-header"><div><h2>Operator Preview</h2><p>Key operator records surfaced as mobile-friendly cards.</p></div></div>
        <div class="operator-card-grid" id="operatorPreview"></div>
      </section>
    </section>

    <section class="tab-panel hidden-panel" id="tab-markets">
      <div class="section-header"><div><h2>Market Matrix</h2><p>Regulator, licence model and source coverage by country.</p></div><div class="table-count" id="marketTableCount"></div></div>
      <div class="panel"><div class="table-wrap"><table><thead><tr><th>Country / market</th><th>Regulator</th><th>Relevant licence type</th><th>Register/source URL</th><th>Data status</th><th>Notes</th></tr></thead><tbody id="marketRows"></tbody></table></div></div>
    </section>

    <section class="tab-panel hidden-panel" id="tab-operators">
      <div class="section-header"><div><h2>Operator Master Table</h2><p>Legal entities, brands, domains and licence models for this region.</p></div><div class="table-count" id="operatorTableCount"></div></div>
      <div class="panel">
        <div class="filters" aria-label="Operator filters">
          <div class="field"><label for="searchInput">Search</label><input id="searchInput" type="search" placeholder="Search operator, brand, domain, parent or source" /></div>
          <div class="field"><label for="countryFilter">Country</label><select id="countryFilter"><option value="">All countries</option></select></div>
          <div class="field"><label for="licenceFilter">Licence type</label><select id="licenceFilter"><option value="">All licence types</option></select></div>
          <div class="field"><label for="confidenceFilter">Confidence</label><select id="confidenceFilter"><option value="">All confidence levels</option></select></div>
          <div class="field"><label for="statusFilter">Status</label><select id="statusFilter"><option value="">All statuses</option></select></div>
        </div>
        <div class="table-wrap"><table class="operator-table"><thead><tr><th>Country / market</th><th>Regulator</th><th>Operator / legal entity</th><th>Brand name(s)</th><th>Approved domain(s)</th><th>Licence type</th><th>Licence number</th><th>Licence status</th><th>Parent / holding company</th><th>CFO / financial responsible</th><th>Contact email</th><th>Source URL</th><th>Confidence</th><th>Notes</th></tr></thead><tbody id="operatorRows"></tbody></table></div>
        <div class="empty-state" id="emptyState">No operators match the selected filters.</div>
      </div>
    </section>

    <section class="tab-panel hidden-panel" id="tab-sources">
      <div class="section-header"><div><h2>Source Register</h2><p>Primary regulator pathways and source coverage notes.</p></div><div class="table-count" id="sourceCount">0 sources</div></div>
      <div class="source-list" id="sourceList"></div>
    </section>

    <section class="tab-panel hidden-panel" id="tab-workflow">
      <div class="section-header"><div><h2>Research Workflow</h2><p>Source-first process for maintaining regional market intelligence.</p></div></div>
      <div class="workflow-grid" id="workflowGrid"></div>
      <div class="section-header rules-heading"><div><h2>Data Quality Rules</h2><p>Minimum rules for keeping this region reliable and auditable.</p></div></div>
      <div class="rules-grid" id="rulesGrid"></div>
    </section>
  </main>
`;
