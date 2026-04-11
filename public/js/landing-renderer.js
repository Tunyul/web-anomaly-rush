const getLanguage = () => {
  const language = (window.i18next && i18next.language) || document.documentElement.lang || 'id';
  return language.split('-')[0] === 'en' ? 'en' : 'id';
};

const localize = (value) => {
  if (value == null) {
    return '';
  }

  if (typeof value === 'string') {
    return value;
  }

  const language = getLanguage();
  return value[language] || value.id || value.en || '';
};

const HERO_PARALLAX_LAYERS = [
  { className: 'hero-bg-sky', asset: 'Sky' },
  { className: 'hero-bg-mountain-1', asset: 'Mountain_1' },
  { className: 'hero-bg-mountain-2', asset: 'Mountain_2' },
  { className: 'hero-bg-mountain-3', asset: 'Mountain_3' },
  { className: 'hero-bg-mountain-4', asset: 'Mountain_4' },
  { className: 'hero-bg-hills-2', asset: 'Hills_2' },
  {
    className: 'hero-bg-hills-1',
    asset: 'Hills_1',
    debugSlots: {
      a: 'hero-bg-tile--debug-red',
      b: 'hero-bg-tile--debug-blue',
    },
  },
];

const renderParallaxLayer = ({ className, asset, debugSlots = {} }) => `
  <div class="hero-bg-layer ${className}" data-parallax-layer="${asset}">
    ${['a', 'b', 'c']
      .map(
        (slot) => `
          <img
            src="/assets/hero/background/${asset}.png"
            alt=""
            aria-hidden="true"
            class="${['hero-bg-tile', `hero-bg-tile-${slot}`, debugSlots[slot]].filter(Boolean).join(' ')}"
            data-loop-slot="${slot}"
            decoding="async"
          />
        `,
      )
      .join('')}
  </div>
`;

const renderHeroSection = () => {
  const section = document.getElementById('heroSection');

  if (!section) {
    return;
  }

  section.innerHTML = `
    <div class="container">
      <section class="hero-shell reveal" data-landing-section="hero">
        <div class="hero-parallax-container" aria-hidden="true">
          ${HERO_PARALLAX_LAYERS.map(renderParallaxLayer).join('')}
        </div>
        <div class="hero-overlay" aria-hidden="true"></div>
        <div class="hero-layout hero-layout--downloads">
          <div class="hero-logo-container">
            <img
              src="/assets/brand/title_game.png"
              alt="Anomaly Rush"
              class="hero-logo"
              loading="eager"
              decoding="async"
            />
          </div>
          <div class="hero-copy hero-copy--downloads">
            <div class="store-links" aria-label="${getLanguage() === 'en' ? 'Download links' : 'Tautan download'}">
              <a
                href="https://play.google.com/store"
                class="store-btn"
                target="_blank"
                rel="external noopener noreferrer"
              >
                <img
                  src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                  alt="Get it on Google Play"
                  loading="eager"
                  decoding="async"
                />
              </a>
              <a
                href="https://apps.apple.com/"
                class="store-btn"
                target="_blank"
                rel="external noopener noreferrer"
              >
                <img
                  src="https://toolbox.marketingtools.apple.com/api/badges/download-on-the-app-store/black/en-us?size=250x83"
                  alt="Download on the App Store"
                  loading="eager"
                  decoding="async"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
};

const renderSectionHead = (sectionData) => `
  <div class="section-head">
    <div>
      <span class="section-label">${localize(sectionData.kicker)}</span>
      <h2 class="section-title">${localize(sectionData.title)}</h2>
    </div>
    <p class="section-copy">${localize(sectionData.body)}</p>
  </div>
`;

const renderPortalLanes = () => {
  const section = document.getElementById('lanesSection');
  const laneData = window.landingData?.portalLanes;

  if (!section || !laneData) {
    return;
  }

  section.innerHTML = `
    <div class="container">
      <section class="content-shell reveal" data-landing-section="lanes">
        ${renderSectionHead(laneData)}
        <div class="lane-grid">
          ${laneData.lanes
            .map(
              (lane) => `
                <article class="lane-card lane-card--${lane.accent}">
                  <div class="lane-card-head">
                    <div>
                      <span class="lane-eyebrow">${localize(lane.eyebrow)}</span>
                      <h3>${localize(lane.title)}</h3>
                    </div>
                    <span class="lane-icon"><i class="${lane.icon}" aria-hidden="true"></i></span>
                  </div>
                  <p>${localize(lane.body)}</p>
                  <ul class="lane-points">
                    ${lane.points
                      .map(
                        (point) => `
                          <li>${localize(point)}</li>
                        `,
                      )
                      .join('')}
                  </ul>
                  <a class="lane-link" href="${lane.action.href}">
                    <span>${localize(lane.action.label)}</span>
                    <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                  </a>
                </article>
              `,
            )
            .join('')}
        </div>
      </section>
    </div>
  `;
};

const renderLiveCatalog = () => {
  const section = document.getElementById('packsSection');
  const catalog = window.landingData?.liveCatalog;

  if (!section || !catalog) {
    return;
  }

  section.innerHTML = `
    <div class="container">
      <section class="content-shell reveal" data-landing-section="catalog">
        ${renderSectionHead(catalog)}
        <div class="catalog-layout">
          <div class="live-pack-grid">
            ${catalog.cards
              .map(
                (pack) => `
                  <article class="live-pack-card live-pack-card--${pack.accent}">
                    <div class="live-pack-top">
                      <div class="live-pack-heading">
                        <span class="live-pack-art">
                          <img src="/${pack.asset}" alt="${pack.display}" loading="lazy" decoding="async" />
                        </span>
                        <div>
                          <span class="pack-state">${localize(catalog.liveLabel)}</span>
                          <h3>${pack.display}</h3>
                        </div>
                      </div>
                      <strong class="pack-price">${pack.price}</strong>
                    </div>
                    <p class="live-pack-body">${localize(pack.body)}</p>
                    <div class="live-pack-stats">
                      ${pack.stats
                        .map(
                          (stat) => `
                            <div class="pack-stat">
                              <span class="section-label">${localize(stat.label)}</span>
                              <strong>${localize(stat.value)}</strong>
                            </div>
                          `,
                        )
                        .join('')}
                    </div>
                    <p class="pack-note">${localize(pack.note)}</p>
                    <a class="hero-panel-link" href="/topup?sku=${pack.name}">
                      <span>${getLanguage() === 'en' ? 'Open checkout' : 'Buka checkout'}</span>
                      <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </a>
                  </article>
                `,
              )
              .join('')}
          </div>
          <aside class="roadmap-shell">
            <div class="roadmap-head">
              <div>
                <span class="roadmap-kicker">${localize(catalog.sideLabel)}</span>
                <h3>${getLanguage() === 'en' ? 'Official bundle lane' : 'Jalur bundle resmi'}</h3>
              </div>
              <span class="roadmap-state">${getLanguage() === 'en' ? 'Stage 1 live' : 'Stage 1 live'}</span>
            </div>
            <div class="roadmap-grid">
              ${catalog.side
                .map(
                  (item) => `
                    <article class="roadmap-card">
                      <div class="roadmap-card-top">
                        <span class="roadmap-icon">
                          <img src="/${item.icon}" alt="${item.name}" loading="lazy" decoding="async" />
                        </span>
                        <div>
                          <span class="roadmap-state">${localize(catalog.sideLabel)}</span>
                          <h3>${item.name}</h3>
                        </div>
                      </div>
                      <p>${localize(item.detail)}</p>
                    </article>
                  `,
                )
                .join('')}
            </div>
            <div class="catalog-footer">
              <p>${localize(catalog.footer.body)}</p>
              <a class="btn btn-primary" href="${catalog.footer.action.href}">
                ${localize(catalog.footer.action.label)}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  `;
};

const renderOfficialFlow = () => {
  const section = document.getElementById('signalSection');
  const flow = window.landingData?.officialFlow;

  if (!section || !flow) {
    return;
  }

  section.innerHTML = `
    <div class="container">
      <section class="content-shell reveal" data-landing-section="flow">
        ${renderSectionHead(flow)}
        <div class="flow-layout">
          <div class="flow-step-grid">
            ${flow.steps
              .map(
                (step) => `
                  <article class="flow-step-card">
                    <span class="flow-step-number">${step.number}</span>
                    <h3>${localize(step.title)}</h3>
                    <p>${localize(step.body)}</p>
                  </article>
                `,
              )
              .join('')}
          </div>
          <aside class="flow-status-panel">
            <div class="flow-status-head">
              <div>
                <span class="flow-status-kicker">${getLanguage() === 'en' ? 'Visible order states' : 'State order terlihat'}</span>
                <strong>${getLanguage() === 'en' ? 'Status stays explicit from create-order to settlement' : 'Status tetap eksplisit dari create-order sampai settlement'}</strong>
              </div>
            </div>
            <div class="status-chip-grid">
              ${flow.statuses
                .map(
                  (status) => `
                    <span class="status-chip status-chip--${status.key}">${localize(status.label)}</span>
                  `,
                )
                .join('')}
            </div>
            <ul class="flow-note-list">
              ${flow.notes
                .map(
                  (note) => `
                    <li>
                      <span class="hero-panel-dot" aria-hidden="true"></span>
                      <span>${localize(note)}</span>
                    </li>
                  `,
                )
                .join('')}
            </ul>
          </aside>
        </div>
      </section>
    </div>
  `;
};

const renderUpdateHub = () => {
  const section = document.getElementById('updateSection');
  const updateHub = window.landingData?.updateHub;

  if (!section || !updateHub) {
    return;
  }

  section.innerHTML = `
    <div class="container">
      <section class="content-shell reveal" data-landing-section="update">
        ${renderSectionHead(updateHub)}
        <div class="update-layout">
          <article class="release-card">
            <div class="release-card-top">
              <span class="release-badge">${localize(updateHub.releaseCard.badge)}</span>
              <span class="release-date">${window.landingData?.release?.date || ''}</span>
            </div>
            <h3>${localize(updateHub.releaseCard.title)}</h3>
            <p>${localize(updateHub.releaseCard.body)}</p>
            <strong class="release-version">${window.landingData?.release?.version || ''}</strong>
            <div class="release-metrics">
              ${updateHub.releaseCard.metrics
                .map(
                  (metric) => `
                    <div class="release-metric">
                      <span class="section-label">${localize(metric.label)}</span>
                      <strong>${localize(metric.value)}</strong>
                    </div>
                  `,
                )
                .join('')}
            </div>
          </article>
          <div class="update-feed">
            ${updateHub.updates
              .map(
                (update) => `
                  <article class="update-card">
                    <span class="update-tag">${localize(update.tag)}</span>
                    <h3>${localize(update.title)}</h3>
                    <p>${localize(update.body)}</p>
                  </article>
                `,
              )
              .join('')}
          </div>
          <div class="trust-grid">
            ${updateHub.trustCards
              .map(
                (card) => `
                  <article class="trust-card">
                    <h3>${localize(card.title)}</h3>
                    <p>${localize(card.body)}</p>
                  </article>
                `,
              )
              .join('')}
          </div>
        </div>
      </section>
    </div>
  `;
};

const renderCtaSection = () => {
  const section = document.getElementById('ctaSection');
  const cta = window.landingData?.cta;

  if (!section || !cta) {
    return;
  }

  section.innerHTML = `
    <div class="container">
      <section class="cta-banner reveal" data-landing-section="cta">
        <div class="cta-copy">
          <span class="section-label">${localize(cta.kicker)}</span>
          <h2>${localize(cta.title)}</h2>
          <p>${localize(cta.body)}</p>
        </div>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${cta.primary.href}">${localize(cta.primary.label)}</a>
          <a class="btn btn-secondary" href="${cta.secondary.href}">${localize(cta.secondary.label)}</a>
        </div>
      </section>
    </div>
  `;
};

const renderFooter = () => {
  const footer = document.getElementById('landingFooter');

  if (typeof window.renderSharedFooter === 'function') {
    window.renderSharedFooter(footer);
  }
};

const observeRevealItems = () => {
  if (landingState.observer) {
    landingState.observer.disconnect();
  }

  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const revealImmediately =
    (typeof window.prefersReducedMotion === 'function' ? window.prefersReducedMotion() : false) ||
    window.innerWidth <= 768 ||
    revealItems.length <= 10;

  if (revealImmediately) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  landingState.observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          landingState.observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: '0px 0px -50px 0px',
    },
  );

  const initialRevealLimit = window.innerHeight * 2.2;

  revealItems.forEach((item) => {
    if (item.getBoundingClientRect().top <= initialRevealLimit) {
      item.classList.add('is-visible');
      return;
    }

    landingState.observer.observe(item);
  });
};

window.renderLanding = () => {
  renderHeroSection();
  if (window.initHeroParallax) {
    window.initHeroParallax();
  }
  if (window.initHeroMcAnimation) {
    window.initHeroMcAnimation();
  }
  renderPortalLanes();
  renderLiveCatalog();
  renderOfficialFlow();
  renderUpdateHub();
  renderCtaSection();
  renderFooter();
  observeRevealItems();
};
