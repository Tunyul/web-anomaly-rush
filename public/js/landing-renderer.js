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
  {
    className: 'hero-bg-hills-1',
    asset: 'Hills_1',
    debugSlots: {},
  },
];

const renderParallaxLayer = ({ className, asset, debugSlots = {} }) => {
  // Generate 5 tiles for seamless infinite scroll
  const tileSlots = ['a', 'b', 'c', 'd', 'e'];
  return `
    <div class="hero-bg-layer ${className}" data-parallax-layer="${asset}">
      ${tileSlots
        .map(
          (slot) => `
            <img
              src="/assets/hero/background/${asset}.png"
              alt=""
              aria-hidden="true"
              class="hero-bg-tile"
              data-loop-slot="${slot}"
              decoding="async"
            />
          `,
        )
        .join('')}
    </div>
  `;
};

const renderHeroSection = () => {
  const section = document.getElementById('heroSection');

  if (!section) {
    return;
  }

  // TEMPORARY: Layout-only wireframe (no content)
  section.innerHTML = `
    <div class="container">
      <section class="hero-shell reveal" data-landing-section="hero">
        <!-- Background layers preserved for layout context -->
        <div class="hero-bg-gradient"></div>
        <div class="hero-bg-animated"></div>
        <div class="hero-parallax-container" aria-hidden="true">
          ${HERO_PARALLAX_LAYERS.map(renderParallaxLayer).join('')}
        </div>
            
        <div class="hero-layout">
          <!-- Character area placeholder -->
          <div class="hero-character-wrapper">
            <div class="layout-placeholder hero-character-placeholder"></div>
          </div>
          
          <!-- Content area placeholder -->
          <div class="hero-content-right">
            <div class="layout-placeholder badge-placeholder"></div>
            <div class="layout-placeholder title-placeholder"></div>
            <div class="layout-placeholder body-placeholder"></div>
            
            <div class="hero-actions">
              <div class="layout-placeholder btn-placeholder primary"></div>
              <div class="layout-placeholder btn-placeholder secondary"></div>
            </div>
            
            <div class="store-badges-container">
              <div class="layout-placeholder badge-img-placeholder"></div>
              <div class="layout-placeholder badge-img-placeholder"></div>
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

  // TEMPORARY: Layout-only wireframe (3 cards, no content)
  section.innerHTML = `
    <div class="container">
      <section class="content-shell reveal" data-landing-section="lanes">
        <!-- Section head placeholder -->
        <div class="section-head">
          <div class="layout-placeholder section-label-placeholder"></div>
          <div class="layout-placeholder section-title-placeholder"></div>
          <div class="layout-placeholder section-copy-placeholder"></div>
        </div>
        
        <div class="lane-grid">
          ${[1, 2, 3]
            .map(
              () => `
            <article class="lane-card">
              <div class="layout-placeholder lane-icon-placeholder"></div>
              <div class="layout-placeholder lane-title-placeholder"></div>
              <div class="layout-placeholder lane-body-placeholder"></div>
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

  // TEMPORARY: Layout-only wireframe (3 packs + sidebar, no content)
  section.innerHTML = `
    <div class="container">
      <section class="content-shell reveal" data-landing-section="catalog">
        <!-- Section head placeholder -->
        <div class="section-head">
          <div class="layout-placeholder section-label-placeholder"></div>
          <div class="layout-placeholder section-title-placeholder"></div>
          <div class="layout-placeholder section-copy-placeholder"></div>
        </div>
        
        <div class="catalog-layout">
          <div class="live-pack-grid">
            ${[1, 2, 3]
              .map(
                () => `
              <article class="live-pack-card">
                <div class="layout-placeholder pack-image-placeholder"></div>
                <div class="layout-placeholder pack-name-placeholder"></div>
                <div class="layout-placeholder pack-price-placeholder"></div>
                <div class="layout-placeholder pack-action-placeholder"></div>
              </article>
            `,
              )
              .join('')}
          </div>
          <aside class="trust-sidebar">
            <div class="layout-placeholder sidebar-title-placeholder"></div>
            <ul class="trust-list">
              ${[1, 2, 3]
                .map(
                  () => `
                <li>
                  <div class="layout-placeholder trust-icon-placeholder"></div>
                  <div class="layout-placeholder trust-text-placeholder"></div>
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

const renderOfficialFlow = () => {
  const section = document.getElementById('signalSection');
  const flow = window.landingData?.officialFlow;

  if (!section || !flow) {
    return;
  }

  section.innerHTML = `
    <div class="container">
      <section class="content-shell reveal" data-landing-section="flow">
        <div class="section-head-placeholder">[OFFICIAL FLOW HEADER]</div>
        <div class="flow-layout">
          <div class="flow-step-grid">
            ${flow.steps
              .map(
                (step) => `
                  <article class="flow-step-card placeholder-step">
                    <div class="step-number-placeholder">[${step.number}]</div>
                    <div class="step-title-placeholder">[${localize(step.title)}]</div>
                    <div class="step-body-placeholder">[${localize(step.body)}]</div>
                  </article>
                `,
              )
              .join('')}
          </div>
          <aside class="flow-status-panel placeholder-status">
            <div class="status-header-placeholder">[STATUS TRACKING PANEL]</div>
            <div class="status-chip-grid">
              ${flow.statuses
                .map(
                  (status) => `
                    <span class="status-chip placeholder-chip">[${localize(status.label)}]</span>
                  `,
                )
                .join('')}
            </div>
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
        <div class="section-head-placeholder">[UPDATE & TRUST HUB]</div>
        <div class="update-layout">
          <article class="release-card placeholder-release">
            <div class="release-badge-placeholder">[RELEASE BADGE]</div>
            <div class="release-title-placeholder">[Latest Update Title]</div>
            <div class="release-metrics-placeholder">[Metrics Grid]</div>
          </article>
          <div class="update-feed placeholder-feed">
            <div class="feed-item-placeholder">[News Item 1]</div>
            <div class="feed-item-placeholder">[News Item 2]</div>
          </div>
          <div class="trust-grid placeholder-trust">
            <div class="trust-item-placeholder">[Trust Card 1]</div>
            <div class="trust-item-placeholder">[Trust Card 2]</div>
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
      <section class="cta-banner reveal placeholder-cta" data-landing-section="cta">
        <div class="cta-title-placeholder">[FINAL CTA BANNER]</div>
        <div class="hero-actions">
          <div class="btn-chunky placeholder-primary">[PRIMARY ACTION]</div>
          <div class="btn-chunky placeholder-secondary">[SECONDARY ACTION]</div>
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
  // Render only 3 essential sections for concise, kid-friendly layout
  renderHeroSection();
  const heroExists = document.getElementById('heroSection');
  if (heroExists) {
    if (window.initHeroParallax) {
      window.initHeroParallax();
    }
    if (window.initHeroMcAnimation) {
      window.initHeroMcAnimation();
    }
  }
  renderPortalLanes();
  renderLiveCatalog();
  renderFooter();
  observeRevealItems();
  initScrollSnapNavigation();
};

// ============================================
// SCROLL SNAP NAVIGATION (Dots & Keyboard)
// ============================================

const initScrollSnapNavigation = () => {
  const container = document.querySelector('.scroll-snap-container');
  const sections = document.querySelectorAll('.snap-section:not([style*="display: none"])');
  const dots = document.querySelectorAll('.nav-dot');

  if (!container || sections.length === 0) return;

  // Update active dot based on scroll position
  const updateActiveDot = () => {
    const containerRect = container.getBoundingClientRect();
    const containerMidpoint = containerRect.top + containerRect.height / 2;

    let activeIndex = 0;

    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      const sectionMidpoint = rect.top + rect.height / 2;

      // Section is active if its midpoint is closest to container midpoint
      if (Math.abs(sectionMidpoint - containerMidpoint) < rect.height / 2) {
        activeIndex = index;
      }
    });

    // Update dots
    dots.forEach((dot, index) => {
      if (index === activeIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  // Listen to scroll events
  container.addEventListener('scroll', () => {
    requestAnimationFrame(updateActiveDot);
  });

  // Click on dots to navigate
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const sectionIndex = parseInt(dot.dataset.section);
      if (sections[sectionIndex]) {
        sections[sectionIndex].scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Keyboard navigation (Arrow keys)
  document.addEventListener('keydown', (e) => {
    const currentActive = document.querySelector('.nav-dot.active');
    let currentIndex = Array.from(dots).indexOf(currentActive);

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      const nextIndex = Math.min(currentIndex + 1, sections.length - 1);
      if (sections[nextIndex]) {
        sections[nextIndex].scrollIntoView({ behavior: 'smooth' });
      }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      const prevIndex = Math.max(currentIndex - 1, 0);
      if (sections[prevIndex]) {
        sections[prevIndex].scrollIntoView({ behavior: 'smooth' });
      }
    } else if (e.key === 'Home') {
      e.preventDefault();
      if (sections[0]) {
        sections[0].scrollIntoView({ behavior: 'smooth' });
      }
    } else if (e.key === 'End') {
      e.preventDefault();
      if (sections[sections.length - 1]) {
        sections[sections.length - 1].scrollIntoView({ behavior: 'smooth' });
      }
    }
  });

  // Initial update
  updateActiveDot();
};
