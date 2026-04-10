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

const renderPortalLanes = () => {
  const section = document.getElementById('lanesSection');
  const { portalLanes } = window.landingData;

  section.innerHTML = `
    <div class="container">
      <section class="content-shell reveal" data-landing-section="lanes">
        <header class="section-head">
          <div>
            <span class="section-kicker">${localize(portalLanes.kicker)}</span>
            <h2 class="section-title">${localize(portalLanes.title)}</h2>
          </div>
          <p class="section-copy">${localize(portalLanes.body)}</p>
        </header>
        <div class="lane-grid">
          ${portalLanes.lanes
            .map(
              (lane) => `
                <article class="lane-card lane-card--${lane.accent || 'default'}">
                  <div class="lane-card-head">
                    <span class="lane-eyebrow">${localize(lane.eyebrow)}</span>
                    <span class="lane-icon" aria-hidden="true">
                      <i class="${lane.icon || 'fa-solid fa-arrow-right'}"></i>
                    </span>
                  </div>
                  <h3>${localize(lane.title)}</h3>
                  <p>${localize(lane.body)}</p>
                  <ul class="lane-points">
                    ${lane.points.map((point) => `<li>${localize(point)}</li>`).join('')}
                  </ul>
                  <a href="${lane.action.href}" class="lane-link">
                    <span>${localize(lane.action.label)}</span>
                    <i class="fa-solid fa-arrow-right"></i>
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

const renderFeatureShowcase = () => {
  const section = document.getElementById('featuresSection');

  section.innerHTML = `
    <div class="container">
      <div class="features-header" style="text-align: center; margin-bottom: 60px;">
        <h2 class="section-title" style="color: #fff; text-shadow: 0 4px 0 rgba(0,0,0,0.4), 0 8px 16px rgba(0,0,0,0.3);">HOW TO SURVIVE</h2>
      </div>
      <div class="features-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px;">
        
        <div class="feature-block" style="text-align: center;">
          <div class="feature-icon" style="width: 120px; height: 120px; margin: 0 auto 24px; background: #FFCC00; border: 4px solid #1E3A8A; border-radius: 32px; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 -6px 0 #D97706, 0 8px 16px rgba(0,0,0,0.3); transform: rotate(-5deg);">
            <img src="/assets/icons/icon_boost_96x96.png" alt="Boost" style="max-width: 70%; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4));" />
          </div>
          <h3 style="font-family: 'Fredoka', sans-serif; font-size: 1.8rem; color: #fff; text-shadow: 0 2px 4px rgba(0,0,0,0.4); margin-bottom: 12px;">Endless Action</h3>
          <p style="font-size: 1.1rem; color: #E0F2FE; font-weight: 600;">Run, jump, and dodge dynamic obstacles.</p>
        </div>

        <div class="feature-block" style="text-align: center;">
          <div class="feature-icon" style="width: 120px; height: 120px; margin: 0 auto 24px; background: #FF5722; border: 4px solid #1E3A8A; border-radius: 32px; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 -6px 0 #C2410C, 0 8px 16px rgba(0,0,0,0.3); transform: rotate(5deg);">
            <img src="/assets/icons/icon_magnet_v1_96x96.png" alt="Magnet" style="max-width: 70%; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4));" />
          </div>
          <h3 style="font-family: 'Fredoka', sans-serif; font-size: 1.8rem; color: #fff; text-shadow: 0 2px 4px rgba(0,0,0,0.4); margin-bottom: 12px;">Epic Power-ups</h3>
          <p style="font-size: 1.1rem; color: #E0F2FE; font-weight: 600;">Collect magnets, shields, and boosts to survive longer.</p>
        </div>

        <div class="feature-block" style="text-align: center;">
          <div class="feature-icon" style="width: 120px; height: 120px; margin: 0 auto 24px; background: #96f13e; border: 4px solid #1E3A8A; border-radius: 32px; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 -6px 0 #66c11e, 0 8px 16px rgba(0,0,0,0.3); transform: rotate(-3deg);">
            <img src="/assets/icons/icon_trophy_128x128.png" alt="Trophy" style="max-width: 70%; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4));" />
          </div>
          <h3 style="font-family: 'Fredoka', sans-serif; font-size: 1.8rem; color: #fff; text-shadow: 0 2px 4px rgba(0,0,0,0.4); margin-bottom: 12px;">Daily Missions</h3>
          <p style="font-size: 1.1rem; color: #E0F2FE; font-weight: 600;">Complete challenges to earn massive rewards.</p>
        </div>

      </div>
    </div>
  `;
};

const renderLiveCatalog = () => {
  const section = document.getElementById('packsSection');
  const packs = [
    {
      id: 'gems_small',
      name: 'Gems Small Pack',
      icon: '/assets/products/diamond-1024x1024.png',
      price: 'Rp 15.000',
      reward: '100 Gems',
      badge: 'QUICK REFILL',
    },
    {
      id: 'starter_bundle',
      name: 'Starter Bundle',
      icon: '/assets/icons/icon_boost_96x96.png',
      price: 'Rp 29.000',
      reward: '1000 Coins + 100 Gems + Boosts',
      badge: 'BEST VALUE',
    },
    {
      id: 'gems_standard',
      name: 'Gems Standard Pack',
      icon: '/assets/products/diamond-1024x1024.png',
      price: 'Rp 45.000',
      reward: '330 Gems',
      badge: 'HOT',
    },
    {
      id: 'progress_bundle',
      name: 'Progress Bundle',
      icon: '/assets/icons/icon_magnet_v1_96x96.png',
      price: 'Rp 59.000',
      reward: '2500 Coins + 250 Gems + Boosts',
      badge: 'PRO',
    },
  ];

  section.innerHTML = `
    <div class="container">
      <div class="store-header" style="text-align: center; margin-bottom: 40px;">
        <h2 class="section-title" style="color: #FFCC00; text-shadow: 0 4px 0 rgba(0,0,0,0.8), 0 -2px 0 rgba(0,0,0,0.8), 2px 0 0 rgba(0,0,0,0.8), -2px 0 0 rgba(0,0,0,0.8);">OFFICIAL STORE</h2>
        <p style="color: #fff; font-size: 1.2rem; margin-top: 12px; font-weight: 700;">Gear up with verified active packs.</p>
      </div>
      <div class="store-grid">
        ${packs
          .map(
            (pack) => `
          <div class="store-card">
            <div class="store-card-badge">${pack.badge}</div>
            <div class="store-card-icon">
              <img src="${pack.icon}" alt="${pack.name}" />
            </div>
            <h3 class="store-card-title">${pack.name}</h3>
            <p class="store-card-reward">${pack.reward}</p>
            <div class="store-card-price">${pack.price}</div>
            <a href="/topup?sku=${pack.id}" class="btn btn-primary store-btn">BUY</a>
          </div>
        `,
          )
          .join('')}
      </div>
    </div>
  `;
};

const renderOfficialFlow = () => {
  const section = document.getElementById('flowSection');
  const { officialFlow } = window.landingData;

  section.innerHTML = `
    <div class="container">
      <section class="content-shell reveal" data-landing-section="flow">
        <header class="section-head">
          <div>
            <span class="section-kicker">${localize(officialFlow.kicker)}</span>
            <h2 class="section-title">${localize(officialFlow.title)}</h2>
          </div>
          <p class="section-copy">${localize(officialFlow.body)}</p>
        </header>
        <div class="flow-layout">
          <div class="flow-step-grid">
            ${officialFlow.steps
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
              <span class="lane-eyebrow">${getLanguage() === 'en' ? 'Order states' : 'State order'}</span>
              <strong>${getLanguage() === 'en' ? 'Visible states from the first click until the final result.' : 'State yang terlihat sejak klik pertama sampai hasil akhir.'}</strong>
            </div>
            <div class="status-chip-grid">
              ${officialFlow.statuses
                .map(
                  (status) => `
                    <span class="status-chip status-chip--${status.key}">${localize(status.label)}</span>
                  `,
                )
                .join('')}
            </div>
            <ul class="flow-note-list">
              ${officialFlow.notes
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
  const { updateHub } = window.landingData;

  section.innerHTML = `
    <div class="container">
      <section class="content-shell reveal" data-landing-section="updates">
        <header class="section-head">
          <div>
            <span class="section-kicker">${localize(updateHub.kicker)}</span>
            <h2 class="section-title">${localize(updateHub.title)}</h2>
          </div>
          <p class="section-copy">${localize(updateHub.body)}</p>
        </header>
        <div class="update-layout">
          <article class="release-card">
            <span class="update-tag">${localize(updateHub.releaseCard.badge)}</span>
            <h3>${localize(updateHub.releaseCard.title)}</h3>
            <p>${localize(updateHub.releaseCard.body)}</p>
            <span class="release-version">${window.landingData.release.date}</span>
            <div class="release-metrics">
              ${updateHub.releaseCard.metrics
                .map(
                  (metric) => `
                    <div class="release-metric">
                      <span>${localize(metric.label)}</span>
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
                (item) => `
                  <article class="update-card">
                    <span class="update-tag">${localize(item.tag)}</span>
                    <h3>${localize(item.title)}</h3>
                    <p>${localize(item.body)}</p>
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

const renderTestimonials = () => {
  const section = document.getElementById('testimonialsSection');
  const { testimonials } = window.landingData;

  section.innerHTML = `
    <div class="container">
      <section class="content-shell reveal" data-landing-section="testimonials">
        <header class="section-head">
          <div>
            <span class="section-kicker">${localize(testimonials.kicker)}</span>
            <h2 class="section-title">${localize(testimonials.title)}</h2>
          </div>
          <p class="section-copy">${localize(testimonials.body)}</p>
        </header>
        <div class="testimonial-grid">
          ${testimonials.items
            .map(
              (item) => `
                <article class="testimonial-card">
                  <span class="testimonial-proof">${localize(item.proof)}</span>
                  <p class="testimonial-quote">${localize(item.quote)}</p>
                  <div class="testimonial-person">
                    <span class="testimonial-avatar">
                      <img class="testimonial-avatar-photo" src="${item.avatar}" alt="${item.name}" loading="lazy" decoding="async" />
                      <img class="testimonial-avatar-border" src="${item.border}" alt="" loading="lazy" decoding="async" />
                    </span>
                    <span class="testimonial-person-copy">
                      <strong>${item.name}</strong>
                      <span>${localize(item.role)}</span>
                    </span>
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>
      </section>
    </div>
  `;
};

const renderCtaSection = () => {
  const section = document.getElementById('ctaSection');
  const { cta } = window.landingData;

  section.innerHTML = `
    <div class="container">
      <section class="cta-banner reveal">
        <div class="cta-copy">
          <span class="section-kicker">${localize(cta.kicker)}</span>
          <h2>${localize(cta.title)}</h2>
          <p>${localize(cta.body)}</p>
        </div>
        <div class="hero-actions">
          <a href="${cta.primary.href}" class="btn btn-primary">
            <i class="${cta.primary.icon}"></i>
            <span>${localize(cta.primary.label)}</span>
          </a>
          <a href="${cta.secondary.href}" class="btn btn-secondary">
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

const renderTrustSection = () => {
  const section = document.getElementById('trustSection');
  section.innerHTML = `
    <div class="container">
      <div class="trust-grid">
        <div class="trust-item">
          <i class="fa-solid fa-shield-halved"></i>
          <span>100% Secure Official Top-up</span>
        </div>
        <div class="trust-item">
          <i class="fa-solid fa-bolt"></i>
          <span>Instant In-Game Delivery</span>
        </div>
        <div class="trust-item">
          <i class="fa-solid fa-headset"></i>
          <span>24/7 Customer Support</span>
        </div>
      </div>
    </div>
  `;
};

// End of landing-renderer.js

window.renderLanding = () => {
  renderHeroSection();
  if (window.initHeroParallax) {
    window.initHeroParallax();
  }
  if (window.initHeroMcAnimation) {
    window.initHeroMcAnimation();
  }
  renderLiveCatalog();
  renderFeatureShowcase();
  renderTrustSection();
  renderFooter();
  observeRevealItems();
};
