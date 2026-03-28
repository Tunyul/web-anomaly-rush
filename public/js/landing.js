const landingState = {
  heroIndex: 0,
  heroTimer: null,
  observer: null,
  navFrame: null,
  heroLayoutFrame: null,
  navIntentPath: '',
  navIntentUntil: 0,
  railHiddenForCta: false,
  pendingRouteSyncCount: 0,
};

const HOME_PATH = '/';
const SIGNAL_PATH = '/jalur';
const ANOMALY_PATH = '/anomali';
const SPOTLIGHT_PATH = '/sorotan';
const UPDATE_PATH = '/update';
const LANDING_ROUTE_MAP = new Map([
  [HOME_PATH, { selector: '#heroSection', navHref: HOME_PATH }],
  [SIGNAL_PATH, { selector: '#signalSection', navHref: UPDATE_PATH }],
  [ANOMALY_PATH, { selector: '#anomalySection', navHref: UPDATE_PATH }],
  [SPOTLIGHT_PATH, { selector: '#spotlightSection', navHref: UPDATE_PATH }],
  [UPDATE_PATH, { selector: '#updateSection', navHref: UPDATE_PATH }],
]);
const LEGACY_HASH_ROUTE_MAP = new Map([
  ['#heroSection', HOME_PATH],
  ['#signalSection', UPDATE_PATH],
  ['#anomalySection', UPDATE_PATH],
  ['#spotlightSection', UPDATE_PATH],
  ['#featureSection', UPDATE_PATH],
  ['#updateSection', UPDATE_PATH],
]);

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const normalizeLandingPath = (pathname = window.location.pathname) => {
  const normalized = String(pathname || HOME_PATH).replace(/\/+$/, '') || HOME_PATH;
  return LANDING_ROUTE_MAP.has(normalized) ? normalized : HOME_PATH;
};

const resolveLegacyHashPath = (hash = window.location.hash) =>
  LEGACY_HASH_ROUTE_MAP.get(hash) || '';

const resolveLandingPath = (pathname = window.location.pathname, hash = window.location.hash) => {
  const normalizedPath = normalizeLandingPath(pathname);

  if (normalizedPath !== HOME_PATH) {
    return normalizedPath;
  }

  return resolveLegacyHashPath(hash) || HOME_PATH;
};

const resolveLandingRequestPath = (request = '') => {
  if (!request || request === '#') {
    return HOME_PATH;
  }

  if (request.startsWith('#')) {
    return resolveLegacyHashPath(request) || HOME_PATH;
  }

  if (request.startsWith('/')) {
    return normalizeLandingPath(request);
  }

  try {
    return normalizeLandingPath(new URL(request, window.location.origin).pathname);
  } catch {
    return HOME_PATH;
  }
};

const isLandingRouteRequest = (request = '') => {
  if (!request || request === '#') {
    return false;
  }

  if (request.startsWith('#')) {
    return LEGACY_HASH_ROUTE_MAP.has(request);
  }

  if (request.startsWith('/')) {
    const normalized = String(request || HOME_PATH).replace(/\/+$/, '') || HOME_PATH;
    return LANDING_ROUTE_MAP.has(normalized);
  }

  try {
    const url = new URL(request, window.location.origin);
    const normalized = String(url.pathname || HOME_PATH).replace(/\/+$/, '') || HOME_PATH;
    return url.origin === window.location.origin && LANDING_ROUTE_MAP.has(normalized);
  } catch {
    return false;
  }
};

const getLandingRouteMeta = (request = window.location.pathname) =>
  LANDING_ROUTE_MAP.get(resolveLandingRequestPath(request)) || LANDING_ROUTE_MAP.get(HOME_PATH);

const getRequestedLandingPath = () =>
  resolveLandingPath(window.location.pathname, window.location.hash);

const getScrollY = () => {
  const lenis = window.__appLenis;

  if (lenis && Number.isFinite(lenis.animatedScroll)) {
    return lenis.animatedScroll;
  }

  return window.scrollY || window.pageYOffset || 0;
};

const resolveThresholdState = (isActive, value, enterAt, leaveAt) =>
  isActive ? value >= leaveAt : value >= enterAt;

const resolveCeilingState = (isActive, value, enterAt, leaveAt) =>
  isActive ? value <= leaveAt : value <= enterAt;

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

const renderPlatformButtons = () =>
  window.landingData.platforms
    .map(
      (platform) => `
        <a href="${platform.href}" class="platform-chip platform-chip--${platform.key}" target="_blank" rel="noopener noreferrer" aria-label="${localize(platform.label)}">
            <img src="${platform.badge}" alt="${localize(platform.label)}" class="platform-badge platform-badge--${platform.key}">
        </a>
    `,
    )
    .join('');

const renderHeroChips = (items, className) =>
  (items || [])
    .map(
      (item) => `
        <span class="${className}">${localize(item)}</span>
    `,
    )
    .join('');

const renderHeroBriefItems = (brief) =>
  brief
    .map(
      (item) => `
        <div class="hero-brief-item">
            <span>${localize(item.label)}</span>
            <strong>${localize(item.value)}</strong>
        </div>
    `,
    )
    .join('');

const renderSignalPills = (items) =>
  (items || [])
    .map(
      (item) => `
        <span class="signal-board-pill">${localize(item)}</span>
    `,
    )
    .join('');

const renderSignalMetrics = (items) =>
  (items || [])
    .map(
      (item) => `
        <div class="signal-metric-card">
            <span>${localize(item.label)}</span>
            <strong>${localize(item.value)}</strong>
        </div>
    `,
    )
    .join('');

const renderSignalItems = (items) =>
  (items || [])
    .map(
      (item) => `
        <li class="signal-list-item">
            <div class="signal-list-icon">
                <i class="${item.icon}"></i>
            </div>
            <div class="signal-list-copy">
                <span>${localize(item.label)}</span>
                <strong>${localize(item.value)}</strong>
            </div>
        </li>
    `,
    )
    .join('');

const renderAnomalyTags = (items) =>
  (items || [])
    .map(
      (item) => `
        <span class="anomaly-tag">${localize(item)}</span>
    `,
    )
    .join('');

const renderUpdateSpotlightMetrics = (items) =>
  (items || [])
    .map(
      (item) => `
        <div class="update-spotlight-metric">
            <span>${localize(item.label)}</span>
            <strong>${localize(item.value)}</strong>
        </div>
    `,
    )
    .join('');

const renderUpdateSpotlightPoints = (items) =>
  (items || [])
    .map(
      (item) => `
        <li class="update-spotlight-point">
            <i class="fa-solid fa-check"></i>
            <span>${localize(item)}</span>
        </li>
    `,
    )
    .join('');

const renderUpdateStatusCards = (items) =>
  (items || [])
    .map(
      (item) => `
        <article class="update-status-card">
            <div class="update-status-icon">
                <i class="${item.icon}"></i>
            </div>
            <div class="update-status-copy">
                <span>${localize(item.label)}</span>
                <strong>${localize(item.value)}</strong>
                <p>${localize(item.body)}</p>
            </div>
        </article>
    `,
    )
    .join('');

const renderUpdateFeed = (items) =>
  (items || [])
    .map(
      (item) => `
        <article class="update-feed-item">
            <div class="update-feed-top">
                <div class="update-feed-tag-row">
                    <span class="update-feed-icon">
                        <i class="${item.icon}"></i>
                    </span>
                    <span class="update-feed-tag">${localize(item.tag)}</span>
                </div>
                <time>${item.date}</time>
            </div>
            <h3>${localize(item.title)}</h3>
            ${item.body ? `<p>${localize(item.body)}</p>` : ''}
            ${
              item.href && item.cta
                ? `
                  <a href="${item.href}" class="update-feed-link">
                      <span>${localize(item.cta)}</span>
                      <i class="fa-solid fa-arrow-right"></i>
                  </a>
                `
                : ''
            }
        </article>
    `,
    )
    .join('');

const resolveUpdateActionClass = (tone) => {
  switch (tone) {
    case 'primary':
      return 'btn btn-primary update-action-link';
    case 'accent':
      return 'btn btn-accent update-action-link';
    default:
      return 'btn btn-secondary update-action-link';
  }
};

const renderUpdateActions = (items) =>
  (items || [])
    .map(
      (item) => `
        <a href="${item.href}" class="${resolveUpdateActionClass(item.tone)}">
            <i class="${item.icon}"></i>
            <span>${localize(item.label)}</span>
        </a>
    `,
    )
    .join('');

const renderHeroSocialLinks = () =>
  (window.landingData.socials || [])
    .map(
      (link) => `
        <a href="${link.href}" class="hero-social-link" data-social-platform="${link.key || ''}" target="_blank" rel="noopener noreferrer" aria-label="${localize(link.label)}">
            <i class="${link.icon}"></i>
            <span>${localize(link.label)}</span>
        </a>
    `,
    )
    .join('');

const renderFloatingSocialRail = () => {
  let rail = document.getElementById('landingFloatRail');

  if (!rail) {
    rail = document.createElement('aside');
    rail.id = 'landingFloatRail';
    rail.className = 'landing-float-rail';
    document.body.appendChild(rail);
  }

  rail.setAttribute('aria-label', getLanguage() === 'en' ? 'Official channels' : 'Channel resmi');
  rail.innerHTML = `
        <div class="landing-float-rail-inner">
            ${renderHeroSocialLinks()}
        </div>
    `;
};

const stabilizeHeroLayout = () => {
  const section = document.getElementById('heroSection');
  const slides = window.landingData.heroSlides || [];
  const copy = section?.querySelector('.hero-copy');
  const panel = section?.querySelector('.hero-panel');

  if (!section || !slides.length || !copy || !panel) {
    return;
  }

  const copyWidth = Math.round(copy.getBoundingClientRect().width);
  const panelWidth = Math.round(panel.getBoundingClientRect().width);

  if (!copyWidth || !panelWidth) {
    return;
  }

  const measureRoot = document.createElement('div');
  measureRoot.setAttribute('aria-hidden', 'true');
  measureRoot.style.position = 'absolute';
  measureRoot.style.left = '-9999px';
  measureRoot.style.top = '0';
  measureRoot.style.visibility = 'hidden';
  measureRoot.style.pointerEvents = 'none';
  measureRoot.style.zIndex = '-1';
  measureRoot.innerHTML = `
        <div class="hero-copy">
            <span class="section-kicker hero-kicker"></span>
            <h1 class="hero-title"></h1>
            <p class="hero-body"></p>
        </div>
        <aside class="hero-panel">
            <div class="hero-panel-top">
                <span class="hero-panel-label"></span>
                <span class="hero-panel-meta"></span>
            </div>
            <div class="hero-brief-list"></div>
        </aside>
    `;

  section.appendChild(measureRoot);

  const measureCopy = measureRoot.querySelector('.hero-copy');
  const measureKicker = measureRoot.querySelector('.hero-kicker');
  const measureTitle = measureRoot.querySelector('.hero-title');
  const measureBody = measureRoot.querySelector('.hero-body');
  const measurePanel = measureRoot.querySelector('.hero-panel');
  const measurePanelLabel = measureRoot.querySelector('.hero-panel-label');
  const measurePanelMeta = measureRoot.querySelector('.hero-panel-meta');
  const measurePanelTop = measureRoot.querySelector('.hero-panel-top');
  const measureBriefList = measureRoot.querySelector('.hero-brief-list');

  measureCopy.style.width = `${copyWidth}px`;
  measurePanel.style.width = `${panelWidth}px`;

  let maxTitleHeight = 0;
  let maxBodyHeight = 0;
  let maxPanelTopHeight = 0;
  let maxBriefItemHeight = 0;

  slides.forEach((slide) => {
    measureKicker.textContent = localize(slide.badge);
    measureTitle.textContent = localize(slide.title);
    measureBody.textContent = localize(slide.body);
    measurePanelLabel.textContent = localize(slide.panelLabel);
    measurePanelMeta.textContent = localize(slide.panelMeta);
    measureBriefList.innerHTML = renderHeroBriefItems(slide.brief);

    maxTitleHeight = Math.max(
      maxTitleHeight,
      Math.ceil(measureTitle.getBoundingClientRect().height),
    );
    maxBodyHeight = Math.max(maxBodyHeight, Math.ceil(measureBody.getBoundingClientRect().height));
    maxPanelTopHeight = Math.max(
      maxPanelTopHeight,
      Math.ceil(measurePanelTop.getBoundingClientRect().height),
    );

    measureBriefList.querySelectorAll('.hero-brief-item').forEach((item) => {
      maxBriefItemHeight = Math.max(
        maxBriefItemHeight,
        Math.ceil(item.getBoundingClientRect().height),
      );
    });
  });

  measureRoot.remove();

  section.style.setProperty('--hero-title-min-height', `${maxTitleHeight}px`);
  section.style.setProperty('--hero-body-min-height', `${maxBodyHeight}px`);
  section.style.setProperty('--hero-panel-top-min-height', `${maxPanelTopHeight}px`);
  section.style.setProperty('--hero-brief-item-min-height', `${maxBriefItemHeight}px`);
};

const scheduleHeroLayoutStabilization = () => {
  if (landingState.heroLayoutFrame) {
    return;
  }

  landingState.heroLayoutFrame = window.requestAnimationFrame(() => {
    landingState.heroLayoutFrame = null;
    stabilizeHeroLayout();
    flushPendingRouteSync();
  });
};

const updateHeroSection = () => {
  const section = document.getElementById('heroSection');
  const slides = window.landingData.heroSlides;
  const slide = slides[landingState.heroIndex];

  if (!section || !slide) {
    return;
  }

  section.querySelector('.hero-kicker').textContent = localize(slide.badge);
  section.querySelector('.hero-title').textContent = localize(slide.title);
  section.querySelector('.hero-body').textContent = localize(slide.body);
  section.querySelector('.hero-panel-label').textContent = localize(slide.panelLabel);
  section.querySelector('.hero-panel-meta').textContent = localize(slide.panelMeta);
  section.querySelector('.hero-brief-list').innerHTML = renderHeroBriefItems(slide.brief);
  section.querySelector('[data-hero-cta="topup"]').textContent =
    getLanguage() === 'en' ? 'Open Store' : 'Buka Store';
  section.querySelector('[data-hero-cta="updates"]').textContent =
    getLanguage() === 'en' ? 'View Signals' : 'Lihat Signal';

  section.querySelectorAll('.hero-media').forEach((media, index) => {
    media.classList.toggle('is-active', index === landingState.heroIndex);
  });

  section.querySelectorAll('[data-hero-index]').forEach((button, index) => {
    button.classList.toggle('is-active', index === landingState.heroIndex);
    button.setAttribute('aria-label', localize(slides[index].badge));
  });
};

const setHeroIndex = (nextIndex, restartAutoplay = false) => {
  const slides = window.landingData.heroSlides;
  landingState.heroIndex = (nextIndex + slides.length) % slides.length;
  updateHeroSection();

  if (restartAutoplay) {
    startHeroAutoplay();
  }
};

const renderHeroSection = () => {
  const section = document.getElementById('heroSection');
  const slides = window.landingData.heroSlides;
  const slide = slides[landingState.heroIndex];

  section.innerHTML = `
        <div class="hero-stage">
            <div class="hero-media-stack" aria-hidden="true">
                ${slides
                  .map(
                    (item, index) => `
                    <div class="hero-media${index === landingState.heroIndex ? ' is-active' : ''}" style="background-image: url('${item.image}')"></div>
                `,
                  )
                  .join('')}
            </div>
            <div class="hero-stage-ambient" aria-hidden="true">
                <div class="hero-portal-signal"></div>
                <div class="hero-ambient-orb hero-ambient-orb--left"></div>
                <div class="hero-ambient-orb hero-ambient-orb--right"></div>
                <div class="hero-ground-haze"></div>
            </div>
            <div class="hero-overlay"></div>
            <div class="container hero-layout">
                <div class="hero-copy reveal">
                    <span class="section-kicker hero-kicker">${localize(slide.badge)}</span>
                    <h1 class="hero-title">${localize(slide.title)}</h1>
                    <p class="hero-body">${localize(slide.body)}</p>
                    <div class="hero-scene-meta">
                        <div class="hero-scene-group">
                            <span class="hero-scene-label">${localize(slide.sceneLabel)}</span>
                            <div class="hero-scene-chips">
                                ${renderHeroChips(slide.sceneTags, 'hero-scene-chip')}
                            </div>
                        </div>
                        <div class="hero-scene-group hero-scene-group--reward">
                            <span class="hero-scene-label">${localize(slide.rewardLabel)}</span>
                            <div class="hero-scene-chips">
                                ${renderHeroChips(slide.rewardTags, 'hero-reward-chip')}
                            </div>
                        </div>
                    </div>
                    <div class="hero-actions">
                        <a href="/topup" class="btn btn-primary" data-hero-cta="topup">${getLanguage() === 'en' ? 'Open Store' : 'Buka Store'}</a>
                        <a href="/update" class="btn btn-accent" data-hero-cta="updates">${getLanguage() === 'en' ? 'View Signals' : 'Lihat Signal'}</a>
                    </div>
                    <div class="hero-platform-stack">
                        <span class="hero-platform-label">${getLanguage() === 'en' ? 'Available on' : 'Tersedia di'}</span>
                        <div class="platform-row">
                            ${renderPlatformButtons()}
                        </div>
                    </div>
                </div>
                <aside class="hero-panel reveal">
                    <div class="hero-panel-top">
                        <span class="hero-panel-label">${localize(slide.panelLabel)}</span>
                        <span class="hero-panel-meta">${localize(slide.panelMeta)}</span>
                    </div>
                    <div class="hero-brief-list">
                        ${renderHeroBriefItems(slide.brief)}
                    </div>
                    <div class="hero-alert-card">
                        <span>${localize(slide.alertLabel)}</span>
                        <strong>${localize(slide.alertTitle)}</strong>
                        <p>${localize(slide.alertBody)}</p>
                    </div>
                    <div class="hero-panel-footer">
                        <a href="/dashboard" class="hero-panel-link">
                            <span>${getLanguage() === 'en' ? 'Open dashboard' : 'Buka dashboard'}</span>
                            <i class="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>
                </aside>
            </div>
            <div class="hero-controls">
                <button type="button" class="hero-arrow" data-hero-direction="-1" aria-label="Previous slide">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <div class="hero-dots">
                    ${slides
                      .map(
                        (item, index) => `
                        <button type="button" class="hero-dot${index === landingState.heroIndex ? ' is-active' : ''}" data-hero-index="${index}" aria-label="${localize(item.badge)}"></button>
                    `,
                      )
                      .join('')}
                </div>
                <button type="button" class="hero-arrow" data-hero-direction="1" aria-label="Next slide">
                    <i class="fa-solid fa-chevron-right"></i>
                </button>
            </div>
        </div>
    `;

  section.querySelectorAll('[data-hero-index]').forEach((button) => {
    button.addEventListener('click', () => {
      setHeroIndex(Number(button.dataset.heroIndex), true);
    });
  });

  section.querySelectorAll('[data-hero-direction]').forEach((button) => {
    button.addEventListener('click', () => {
      setHeroIndex(landingState.heroIndex + Number(button.dataset.heroDirection), true);
    });
  });

  section.onmouseenter = stopHeroAutoplay;
  section.onmouseleave = startHeroAutoplay;
};

const renderHubSection = () => {
  const section = document.getElementById('hubSection');
  const signalBoard = window.landingData.signalBoard;
  const anomalyRoster = window.landingData.anomalyRoster;

  section.innerHTML = `
        <div class="container hub-shell">
            <section id="signalSection" class="signal-board reveal">
                <div class="signal-board-head">
                    <div class="signal-board-copy">
                        <span class="section-kicker">${localize(signalBoard.kicker)}</span>
                        <h2>${localize(signalBoard.title)}</h2>
                        <p>${localize(signalBoard.body)}</p>
                    </div>
                    <div class="signal-board-pills">
                        ${renderSignalPills(signalBoard.pills)}
                    </div>
                </div>
                <div class="signal-board-grid">
                    ${signalBoard.lanes
                      .map(
                        (lane) => `
                        <article class="signal-lane signal-lane--${lane.tone}">
                            <div class="signal-lane-top">
                                <span class="signal-lane-kicker">${localize(lane.kicker)}</span>
                                <span class="signal-lane-state">${localize(lane.state)}</span>
                            </div>
                            <h3>${localize(lane.title)}</h3>
                            <p>${localize(lane.body)}</p>
                            <div class="signal-metric-grid">
                                ${renderSignalMetrics(lane.metrics)}
                            </div>
                            <div class="signal-progress-card">
                                <div class="signal-progress-top">
                                    <span>${localize(lane.progress.label)}</span>
                                    <strong>${localize(lane.progress.value)}</strong>
                                </div>
                                <div class="signal-progress-track">
                                    <span class="signal-progress-fill" style="width: ${lane.progress.percent}%"></span>
                                </div>
                            </div>
                            <ul class="signal-list">
                                ${renderSignalItems(lane.items)}
                            </ul>
                        </article>
                    `,
                      )
                      .join('')}
                </div>
            </section>

            <section id="anomalySection" class="anomaly-band reveal">
                <div class="anomaly-band-head">
                    <div class="anomaly-band-copy">
                        <span class="section-kicker">${localize(anomalyRoster.kicker)}</span>
                        <h2>${localize(anomalyRoster.title)}</h2>
                        <p>${localize(anomalyRoster.body)}</p>
                    </div>
                    <article class="boss-alert-card">
                        <span class="boss-alert-label">${localize(anomalyRoster.boss.label)}</span>
                        <strong>${anomalyRoster.boss.name}</strong>
                        <span class="boss-alert-world">${anomalyRoster.boss.world}</span>
                        <p>${localize(anomalyRoster.boss.body)}</p>
                        <div class="boss-alert-meta">
                            <span class="boss-alert-state">${localize(anomalyRoster.boss.state)}</span>
                            <div class="boss-alert-tags">
                                ${renderAnomalyTags(anomalyRoster.boss.tags)}
                            </div>
                        </div>
                    </article>
                </div>
                <div class="anomaly-roster-grid">
                    ${anomalyRoster.patrol
                      .map(
                        (item) => `
                        <article class="anomaly-card anomaly-card--${item.tone}">
                            <div class="anomaly-card-top">
                                <span class="anomaly-role">${localize(item.role)}</span>
                                <span class="anomaly-world">${item.world}</span>
                            </div>
                            <strong>${item.name}</strong>
                            <p>${localize(item.body)}</p>
                        </article>
                    `,
                      )
                      .join('')}
                </div>
            </section>

            <div id="spotlightSection" class="hub-grid">
                <section id="featureSection" class="hub-panel media-panel reveal">
                    <div class="panel-header">
                        <span class="section-kicker">${localize(window.landingData.hub.features.kicker)}</span>
                        <h2>${localize(window.landingData.hub.features.title)}</h2>
                    </div>
                    <div class="feature-showcase-list">
                        ${window.landingData.features
                          .map(
                            (item) => `
                            <article class="feature-showcase-item">
                                <div class="feature-showcase-media" style="background-image: url('${item.image}')"></div>
                                <div class="feature-showcase-copy">
                                    <span>${localize(item.kicker)}</span>
                                    <h3>${localize(item.title)}</h3>
                                    <p>${localize(item.body)}</p>
                                    <div class="feature-showcase-chips">
                                        ${renderHeroChips(item.chips, 'feature-showcase-chip')}
                                    </div>
                                </div>
                            </article>
                        `,
                          )
                          .join('')}
                    </div>
                </section>

                <section id="updateSection" class="hub-panel update-panel reveal">
                    <div class="panel-header">
                        <span class="section-kicker">${localize(window.landingData.hub.updates.kicker)}</span>
                        <h2>${localize(window.landingData.hub.updates.title)}</h2>
                    </div>
                    <div class="update-board">
                        <article class="update-spotlight">
                            <div class="update-spotlight-top">
                                <div class="update-spotlight-head">
                                    <span class="update-spotlight-badge">${localize(window.landingData.updateSpotlight.badge)}</span>
                                    <strong>${window.landingData.updateSpotlight.version}</strong>
                                </div>
                                <time>${window.landingData.updateSpotlight.date}</time>
                            </div>
                            <h3>${localize(window.landingData.updateSpotlight.title)}</h3>
                            <p>${localize(window.landingData.updateSpotlight.body)}</p>
                            <div class="update-spotlight-metrics">
                                ${renderUpdateSpotlightMetrics(window.landingData.updateSpotlight.metrics)}
                            </div>
                            <ul class="update-spotlight-points">
                                ${renderUpdateSpotlightPoints(window.landingData.updateSpotlight.points)}
                            </ul>
                        </article>
                        <div class="update-status-grid">
                            ${renderUpdateStatusCards(window.landingData.updateStatus)}
                        </div>
                        <div class="update-feed">
                            ${renderUpdateFeed(window.landingData.updates)}
                        </div>
                        <div class="update-action-row">
                            ${renderUpdateActions(window.landingData.updateActions)}
                        </div>
                    </div>
                </section>
            </div>

            <section class="system-strip reveal">
                ${window.landingData.systems
                  .map(
                    (item) => `
                    <article class="system-card">
                        <div class="system-icon">
                            <i class="${item.icon}"></i>
                        </div>
                        <h3>${localize(item.title)}</h3>
                        <p>${localize(item.body)}</p>
                    </article>
                `,
                  )
                  .join('')}
            </section>
        </div>
    `;
};

const renderCtaSection = () => {
  const section = document.getElementById('ctaSection');
  const cta = window.landingData.cta;

  section.innerHTML = `
        <div class="container">
            <section class="cta-banner reveal">
                <div class="cta-copy">
                    <span class="section-kicker">${localize(cta.kicker)}</span>
                    <h2>${localize(cta.title)}</h2>
                    <p>${localize(cta.body)}</p>
                </div>
                <div class="cta-actions">
                    <a href="${cta.primary.href}" class="btn btn-primary">
                        <i class="${cta.primary.icon}"></i>
                        <span>${localize(cta.primary.label)}</span>
                    </a>
                    <a href="${cta.secondary.href}" class="btn btn-accent">
                        <i class="${cta.secondary.icon}"></i>
                        <span>${localize(cta.secondary.label)}</span>
                    </a>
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

  document.querySelectorAll('.reveal').forEach((item) => {
    landingState.observer.observe(item);
  });
};

const stopHeroAutoplay = () => {
  if (landingState.heroTimer) {
    clearInterval(landingState.heroTimer);
    landingState.heroTimer = null;
  }
};

const startHeroAutoplay = () => {
  if (prefersReducedMotion()) {
    return;
  }

  stopHeroAutoplay();
  landingState.heroTimer = setInterval(() => {
    setHeroIndex(landingState.heroIndex + 1);
  }, 6200);
};

const setActiveNavLink = (activeHref) => {
  document.querySelectorAll('.nav-links > a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    const isHomeLink = href === HOME_PATH;
    const isActive = activeHref === HOME_PATH ? isHomeLink : href === activeHref;
    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
      return;
    }

    link.removeAttribute('aria-current');
  });
};

const setNavIntent = (path, durationMs = 1100) => {
  landingState.navIntentPath = getLandingRouteMeta(path).navHref;
  landingState.navIntentUntil = durationMs > 0 ? window.performance.now() + durationMs : 0;
};

const clearNavIntent = () => {
  landingState.navIntentPath = '';
  landingState.navIntentUntil = 0;
};

const hasPendingRouteSync = () =>
  landingState.pendingRouteSyncCount > 0 && getRequestedLandingPath() !== HOME_PATH;

const requestRouteSync = (attempts = 1) => {
  if (getRequestedLandingPath() === HOME_PATH) {
    landingState.pendingRouteSyncCount = 0;
    return;
  }

  landingState.pendingRouteSyncCount = Math.max(landingState.pendingRouteSyncCount, attempts);
};

const flushPendingRouteSync = () => {
  if (!hasPendingRouteSync()) {
    return;
  }

  const requestedPath = getRequestedLandingPath();

  if (requestedPath === HOME_PATH) {
    landingState.pendingRouteSyncCount = 0;
    return;
  }

  landingState.pendingRouteSyncCount -= 1;
  scrollToSection(requestedPath, { pushHistory: false, immediate: true });
};

const getActiveNavIntent = () => {
  if (!landingState.navIntentPath || landingState.navIntentUntil <= 0) {
    return '';
  }

  if (window.performance.now() >= landingState.navIntentUntil) {
    clearNavIntent();
    return '';
  }

  return landingState.navIntentPath;
};

const scrollToSection = (request, options = {}) => {
  const targetPath = resolveLandingRequestPath(request);
  const routeMeta = getLandingRouteMeta(targetPath);
  const target = document.querySelector(routeMeta.selector);
  const navbar = document.querySelector('.landing-nav');
  const { pushHistory = true, immediate = false } = options;

  if (!target || !navbar) {
    return;
  }

  if (targetPath !== HOME_PATH) {
    navbar.classList.add('scrolled', 'compact');
  }

  const navOffset = navbar.offsetHeight + 12;
  const currentScrollY = window.scrollY || window.pageYOffset || 0;
  const targetTop =
    targetPath === HOME_PATH
      ? 0
      : Math.max(currentScrollY + target.getBoundingClientRect().top - navOffset, 0);
  const lenis = window.__appLenis;

  setNavIntent(targetPath);
  setActiveNavLink(routeMeta.navHref);

  if (immediate) {
    const immediateTop = targetPath === HOME_PATH ? 0 : targetTop;
    window.scrollTo({
      top: immediateTop,
      behavior: 'auto',
    });
  } else if (lenis && !prefersReducedMotion()) {
    if (targetPath === HOME_PATH) {
      lenis.scrollTo(0, { immediate, duration: immediate ? 0 : 0.9 });
    } else {
      lenis.scrollTo(target, {
        offset: -navOffset,
        immediate,
        duration: immediate ? 0 : 0.9,
      });
    }
  } else {
    window.scrollTo({
      top: targetTop,
      behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }

  if (pushHistory) {
    window.history.pushState({}, '', targetPath);
  }
};

const syncAuthLink = () => {
  const authLink = document.querySelector('.nav-auth-link');
  const user = window.authSession.getUser();

  if (!authLink) {
    return;
  }

  if (user) {
    authLink.href = '/dashboard';
    authLink.setAttribute('data-i18n', 'nav.dashboard');
  } else {
    authLink.href = '/login';
    authLink.setAttribute('data-i18n', 'nav.login');
  }

  if (window.updateTranslations) {
    window.updateTranslations();
  }
};

const bindNavigation = () => {
  const navbar = document.querySelector('.landing-nav');
  const mobileButton = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const setMenuOpen = (isOpen) => {
    if (!navLinks || !mobileButton || !navbar) {
      return;
    }

    navLinks.classList.toggle('active', isOpen);
    navbar.classList.toggle('menu-open', isOpen);
    document.body.classList.toggle('nav-menu-open', isOpen);
    mobileButton.setAttribute('aria-expanded', String(isOpen));
    mobileButton.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  };

  const closeMobileMenu = () => {
    setMenuOpen(false);
  };

  const updateNavState = () => {
    const heroSection = document.getElementById('heroSection');
    const hubSection = document.getElementById('hubSection');
    const updateSection = document.getElementById('updateSection');
    const ctaSection = document.getElementById('ctaSection');
    const floatingRail = document.getElementById('landingFloatRail');
    const scrollY = getScrollY();
    const compactThreshold = heroSection
      ? Math.max(Math.min(heroSection.offsetHeight * 0.24, 200), 108)
      : 136;
    const compactEnter = compactThreshold + 16;
    const compactLeave = Math.max(compactThreshold - 24, 56);

    navbar.classList.toggle(
      'scrolled',
      resolveThresholdState(navbar.classList.contains('scrolled'), scrollY, 24, 10),
    );
    navbar.classList.toggle(
      'compact',
      resolveThresholdState(
        navbar.classList.contains('compact'),
        scrollY,
        compactEnter,
        compactLeave,
      ),
    );

    if (floatingRail && ctaSection) {
      landingState.railHiddenForCta = resolveCeilingState(
        landingState.railHiddenForCta,
        ctaSection.getBoundingClientRect().top,
        window.innerHeight * 0.76,
        window.innerHeight * 0.88,
      );

      const shouldShowRail =
        window.innerWidth > 980 &&
        resolveThresholdState(floatingRail.classList.contains('is-active'), scrollY, 72, 28) &&
        !landingState.railHiddenForCta;

      floatingRail.classList.toggle('is-active', shouldShowRail);
      floatingRail.classList.toggle(
        'is-compact',
        resolveThresholdState(
          floatingRail.classList.contains('is-compact'),
          scrollY,
          compactEnter,
          compactLeave,
        ),
      );
    }

    const navIntentPath = getActiveNavIntent();
    if (navIntentPath) {
      setActiveNavLink(navIntentPath);
      return;
    }

    const navAnchor = navbar.offsetHeight + 44;
    const heroBottom = heroSection
      ? heroSection.getBoundingClientRect().bottom
      : Number.POSITIVE_INFINITY;

    if (heroBottom > navAnchor) {
      setActiveNavLink(HOME_PATH);
      return;
    }

    if (updateSection && updateSection.getBoundingClientRect().top <= window.innerHeight * 0.72) {
      setActiveNavLink(UPDATE_PATH);
      return;
    }

    if (hubSection && hubSection.getBoundingClientRect().top <= navAnchor) {
      setActiveNavLink(UPDATE_PATH);
      return;
    }

    setActiveNavLink(HOME_PATH);
  };

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');

    if (!link) {
      return;
    }

    const href = link.getAttribute('href');

    if (
      !isLandingRouteRequest(href) ||
      link.target === '_blank' ||
      link.hasAttribute('download') ||
      link.getAttribute('rel') === 'external'
    ) {
      return;
    }

    event.preventDefault();
    scrollToSection(href, {
      pushHistory: true,
      immediate: false,
    });

    if (navLinks && navLinks.contains(link)) {
      closeMobileMenu();
    }
  });

  const requestNavRefresh = () => {
    if (landingState.navFrame) {
      return;
    }

    landingState.navFrame = window.requestAnimationFrame(() => {
      landingState.navFrame = null;
      updateNavState();
    });
  };

  window.addEventListener('scroll', requestNavRefresh, { passive: true });
  window.addEventListener('app:motion-scroll', requestNavRefresh, { passive: true });
  window.addEventListener('resize', requestNavRefresh, { passive: true });
  window.addEventListener('popstate', () => {
    scrollToSection(resolveLandingPath(window.location.pathname, window.location.hash), {
      pushHistory: false,
      immediate: true,
    });
  });
  updateNavState();

  if (mobileButton && navLinks) {
    mobileButton.addEventListener('click', (event) => {
      event.stopPropagation();
      setMenuOpen(!navLinks.classList.contains('active'));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (event) => {
      if (!navbar.contains(event.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) {
        closeMobileMenu();
      }

      requestNavRefresh();
    });
  }
};

const renderLanding = () => {
  renderFloatingSocialRail();
  renderHeroSection();
  renderHubSection();
  renderCtaSection();
  renderFooter();
  window.authSession.restoreSession().finally(syncAuthLink);
  observeRevealItems();
  startHeroAutoplay();
  scheduleHeroLayoutStabilization();
};

document.addEventListener('DOMContentLoaded', () => {
  renderLanding();
  const requestedPath = getRequestedLandingPath();

  if (window.location.hash || normalizeLandingPath(window.location.pathname) !== requestedPath) {
    window.history.replaceState({}, '', requestedPath);
  }

  setActiveNavLink(getLandingRouteMeta(requestedPath).navHref);
  bindNavigation();
  window.addEventListener('auth:changed', syncAuthLink);
  window.addEventListener('resize', scheduleHeroLayoutStabilization, { passive: true });

  if (requestedPath !== HOME_PATH) {
    requestRouteSync(6);
    setNavIntent(requestedPath);
    window.requestAnimationFrame(() => {
      scrollToSection(requestedPath, { pushHistory: false, immediate: true });
      flushPendingRouteSync();
    });
    [90, 180, 300, 420, 540].forEach((delay) => {
      window.setTimeout(() => {
        flushPendingRouteSync();
      }, delay);
    });
  }

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      scheduleHeroLayoutStabilization();
      flushPendingRouteSync();
    });
  }

  window.requestAnimationFrame(() => {
    flushPendingRouteSync();
  });

  window.addEventListener(
    'load',
    () => {
      flushPendingRouteSync();
    },
    { once: true },
  );
});

document.addEventListener('app:language-changed', () => {
  renderLanding();
  if (getRequestedLandingPath() !== HOME_PATH) {
    requestRouteSync(1);
    window.requestAnimationFrame(() => {
      flushPendingRouteSync();
    });
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopHeroAutoplay();
    return;
  }

  startHeroAutoplay();
});
