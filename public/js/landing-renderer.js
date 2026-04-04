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

const getLandingSocials = () =>
  window.landingData.socials || window.landingData.footer?.socialLinks || [];

const getLandingUpdateActions = () => {
  if (Array.isArray(window.landingData.updateActions) && window.landingData.updateActions.length) {
    return window.landingData.updateActions;
  }

  return [
    {
      href: window.landingData.cta?.primary?.href || '/topup',
      icon: window.landingData.cta?.primary?.icon || 'fa-solid fa-bolt',
      tone: 'primary',
      label: window.landingData.cta?.primary?.label || { id: 'Buka Store', en: 'Open store' },
    },
    {
      href: '/dashboard',
      icon: 'fa-solid fa-table-columns',
      tone: 'secondary',
      label: { id: 'Buka Dashboard', en: 'Open dashboard' },
    },
  ];
};

const renderHeroChips = (items, className) =>
  (items || [])
    .map(
      (item) => `
        <span class="${className}">${localize(item)}</span>
    `,
    )
    .join('');

const renderHeroBriefItems = (brief) =>
  (brief || [])
    .map(
      (item) => `
        <div class="hero-brief-item">
            <span>${localize(item.label)}</span>
            <strong>${localize(item.value)}</strong>
        </div>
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
            <span class="update-spotlight-point-dot" aria-hidden="true"></span>
            <span>${localize(item)}</span>
        </li>
    `,
    )
    .join('');

const renderHeroSocialLinks = () =>
  getLandingSocials()
    .map(
      (link) => `
        <a href="${link.href}" class="hero-social-link" data-social-platform="${link.key || ''}" target="_blank" rel="noopener noreferrer" aria-label="${localize(link.label)}">
            <i class="${link.icon}" aria-hidden="true"></i>
            <span>${localize(link.label)}</span>
        </a>
    `,
    )
    .join('');

const renderFloatingSocialRail = () => {
  const socials = getLandingSocials();
  let rail = document.getElementById('landingFloatRail');

  if (!socials.length) {
    if (rail) {
      rail.remove();
    }
    return;
  }

  if (!rail) {
    rail = document.createElement('aside');
    rail.id = 'landingFloatRail';
    rail.className = 'landing-float-rail';
    document.body.appendChild(rail);
  }

  rail.setAttribute('aria-label', localize({ id: 'Channel resmi', en: 'Official channels' }));
  rail.innerHTML = `
        <div class="landing-float-rail-inner">
            ${renderHeroSocialLinks()}
        </div>
    `;
};

const renderHeroSection = () => {
  const section = document.getElementById('heroSection');
  const slides = window.landingData.heroSlides;
  const slide = slides[landingState.heroIndex];

  section.innerHTML = `
        <div class="hero-stage" role="region" aria-roledescription="carousel" aria-label="Featured Content">
            <div class="hero-live-announcer visually-hidden" aria-live="polite" aria-atomic="true"></div>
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
                <div class="hero-ambient-orb hero-ambient-orb--left"></div>
                <div class="hero-ambient-orb hero-ambient-orb--right"></div>
                <div class="hero-ground-haze"></div>
            </div>
            <div class="hero-overlay"></div>
            <div class="container hero-layout" role="tabpanel" id="heroSlidePanel" aria-labelledby="hero-tab-${landingState.heroIndex}">
                <div class="hero-copy reveal">
                    <span class="section-kicker hero-kicker">${localize(slide.badge)}</span>
                    <h1 class="hero-title">${localize(slide.title)}</h1>
                    <p class="hero-body">${localize(slide.body)}</p>
                    ${
                      slide.sceneLabel
                        ? `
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
                    `
                        : ''
                    }
                    <div class="hero-actions">
                        <a href="/topup" class="btn btn-primary" data-hero-cta="topup">${getLanguage() === 'en' ? 'Open Store' : 'Buka Store'}</a>
                        <a href="/update" class="btn btn-accent" data-hero-cta="updates">${getLanguage() === 'en' ? 'View Updates' : 'Lihat Update'}</a>
                    </div>
                </div>
                ${
                  slide.panelLabel
                    ? `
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
                            <span>${localize({ id: 'Buka dashboard', en: 'Open dashboard' })}</span>
                            <i class="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>
                </aside>
                `
                    : ''
                }
            </div>
            <div class="hero-controls">
                <button type="button" class="hero-arrow" data-hero-direction="-1" aria-label="Previous slide">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <div class="hero-dots" role="tablist" aria-label="Slides">
                    ${slides
                      .map(
                        (item, index) => `
                        <button type="button" role="tab" id="hero-tab-${index}" class="hero-dot${index === landingState.heroIndex ? ' is-active' : ''}" data-hero-index="${index}" aria-label="${localize(item.badge)}" aria-selected="${index === landingState.heroIndex}" aria-controls="heroSlidePanel"></button>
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

  const getViewportScrollY = () => {
    const lenis = window.__appLenis;

    if (lenis && Number.isFinite(lenis.animatedScroll)) {
      return lenis.animatedScroll;
    }

    return window.scrollY || window.pageYOffset || 0;
  };

  const restoreViewportScroll = (scrollY) => {
    const lenis = window.__appLenis;

    if (lenis && typeof lenis.scrollTo === 'function') {
      lenis.scrollTo(scrollY, { immediate: true, force: true });
      return;
    }

    window.scrollTo({ top: scrollY, behavior: 'auto' });
  };

  const bindHeroControl = (button, getNextIndex) => {
    let pointerInteraction = false;

    button.addEventListener('mousedown', (event) => {
      pointerInteraction = true;
      event.preventDefault();
    });

    button.addEventListener('pointerdown', (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') {
        pointerInteraction = true;
      }
    });

    button.addEventListener('click', () => {
      const scrollBeforeInteraction = getViewportScrollY();
      const shouldRestoreViewport = pointerInteraction;

      pointerInteraction = false;
      if (typeof stopHeroAutoplay === 'function') {
        stopHeroAutoplay();
      }
      setHeroIndex(getNextIndex());
      if (typeof scheduleHeroAutoplayResume === 'function') {
        scheduleHeroAutoplayResume();
      }

      if (!shouldRestoreViewport) {
        return;
      }

      window.requestAnimationFrame(() => {
        restoreViewportScroll(scrollBeforeInteraction);
        button.blur();
      });
    });

    button.addEventListener('blur', () => {
      pointerInteraction = false;
    });
  };

  section.querySelectorAll('[data-hero-index]').forEach((button) => {
    bindHeroControl(button, () => Number(button.dataset.heroIndex));
  });

  section.querySelectorAll('[data-hero-direction]').forEach((button) => {
    bindHeroControl(button, () => landingState.heroIndex + Number(button.dataset.heroDirection));
  });

  if (typeof bindHeroStageInteractions === 'function') {
    bindHeroStageInteractions(section);
  }

  if (typeof bindHeroVisibilityListener === 'function') {
    bindHeroVisibilityListener();
  }

  if (typeof startHeroAutoplay === 'function') {
    startHeroAutoplay();
  }

  requestHeroMeasurementSync();
};

const renderHubSection = () => {
  const section = document.getElementById('hubSection');
  const signalBoard = window.landingData.signalBoard;
  const spotlight = window.landingData.updateSpotlight;
  const updates = (window.landingData.updates || []).slice(0, 2);
  const updateActions = getLandingUpdateActions().slice(0, 2);

  section.innerHTML = `
        <div class="container hub-shell">
            <section id="signalSection" class="signal-board reveal">
                <div class="signal-board-copy">
                    <span class="section-kicker section-kicker--soft">${localize(signalBoard.kicker)}</span>
                    <h2>${localize(signalBoard.title)}</h2>
                    <p>${localize(signalBoard.body)}</p>
                </div>
                <ol class="signal-step-list">
                    ${signalBoard.lanes
                      .map(
                        (lane, index) => `
                        <li class="signal-step-item signal-step-item--${lane.tone}">
                            <div class="signal-step-head">
                                <span class="signal-step-index">${index + 1}</span>
                                <strong>${localize(lane.state)}</strong>
                            </div>
                            <p>${localize(lane.body)}</p>
                        </li>
                    `,
                      )
                      .join('')}
                </ol>
            </section>

            <section id="updateSection" class="hub-panel update-panel reveal">
                <div class="panel-header panel-header--soft">
                    <span class="section-kicker section-kicker--soft">${localize(spotlight.badge)}</span>
                    <h2>${localize({ id: 'Ringkasan update terbaru', en: 'Latest update summary' })}</h2>
                    <p>${localize({ id: 'Versi aktif dan dua perubahan utama dari halaman publik.', en: 'The active version and two key public-page changes.' })}</p>
                </div>
                <div class="update-board update-board--compact">
                    <article class="update-spotlight">
                        <div class="update-spotlight-top">
                            <div class="update-spotlight-head">
                                <span class="update-spotlight-badge">${spotlight.version}</span>
                                <span>${spotlight.date}</span>
                            </div>
                        </div>
                        <h3>${localize(spotlight.title)}</h3>
                        <p>${localize(spotlight.body)}</p>
                        <div class="update-spotlight-metrics">
                            ${renderUpdateSpotlightMetrics(spotlight.metrics)}
                        </div>
                        <ul class="update-spotlight-points">
                            ${renderUpdateSpotlightPoints(spotlight.points)}
                        </ul>
                    </article>
                    <div class="update-feed update-feed--compact">
                        ${renderUpdateFeed(updates)}
                    </div>
                    <div class="update-action-row">
                        ${renderUpdateActions(updateActions)}
                    </div>
                </div>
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

  const revealImmediately =
    (typeof window.prefersReducedMotion === 'function' ? window.prefersReducedMotion() : false) ||
    window.innerWidth <= 768;
  const initialRevealLimit = window.innerHeight * 2.2;

  document.querySelectorAll('.reveal').forEach((item) => {
    if (revealImmediately || item.getBoundingClientRect().top <= initialRevealLimit) {
      item.classList.add('is-visible');
      return;
    }

    landingState.observer.observe(item);
  });
};
