const updateAutoplayButton = (isPaused) => {
  const button = document.querySelector('.hero-autoplay-toggle');
  if (!button) return;

  button.setAttribute('aria-pressed', String(isPaused));
  button.setAttribute('aria-label', isPaused ? 'Play slideshow' : 'Pause slideshow');
  button.querySelector('i').className = isPaused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
};

const updateHeroSection = () => {
  const section = document.getElementById('heroSection');
  const slides = window.landingData.heroSlides;
  const slide = slides[landingState.heroIndex];

  if (!section || !slide) {
    return;
  }

  const kicker = section.querySelector('.hero-kicker');
  if (kicker) kicker.textContent = localize(slide.badge);

  const title = section.querySelector('.hero-title');
  if (title) title.textContent = localize(slide.title);

  const body = section.querySelector('.hero-body');
  if (body) body.textContent = localize(slide.body);

  const sceneGroups = section.querySelectorAll('.hero-scene-group');
  if (sceneGroups[0]) {
    const label = sceneGroups[0].querySelector('.hero-scene-label');
    const chips = sceneGroups[0].querySelector('.hero-scene-chips');
    if (label) label.textContent = localize(slide.sceneLabel);
    if (chips) chips.innerHTML = renderHeroChips(slide.sceneTags, 'hero-scene-chip');
  }

  if (sceneGroups[1]) {
    const label = sceneGroups[1].querySelector('.hero-scene-label');
    const chips = sceneGroups[1].querySelector('.hero-scene-chips');
    if (label) label.textContent = localize(slide.rewardLabel);
    if (chips) chips.innerHTML = renderHeroChips(slide.rewardTags, 'hero-reward-chip');
  }

  const panelLabel = section.querySelector('.hero-panel-label');
  if (panelLabel) panelLabel.textContent = localize(slide.panelLabel);

  const panelMeta = section.querySelector('.hero-panel-meta');
  if (panelMeta) panelMeta.textContent = localize(slide.panelMeta);

  const briefList = section.querySelector('.hero-brief-list');
  if (briefList) briefList.innerHTML = renderHeroBriefItems(slide.brief);

  const ctaTopup = section.querySelector('[data-hero-cta="topup"]');
  if (ctaTopup) ctaTopup.textContent = localize({ id: 'Buka Store', en: 'Open Store' });

  const ctaUpdates = section.querySelector('[data-hero-cta="updates"]');
  if (ctaUpdates) ctaUpdates.textContent = localize({ id: 'Lihat Update', en: 'View Updates' });

  const alertCard = section.querySelector('.hero-alert-card');
  if (alertCard) {
    const label = alertCard.querySelector('span');
    const titleEl = alertCard.querySelector('strong');
    const bodyEl = alertCard.querySelector('p');
    if (label) label.textContent = localize(slide.alertLabel);
    if (titleEl) titleEl.textContent = localize(slide.alertTitle);
    if (bodyEl) bodyEl.textContent = localize(slide.alertBody);
  }

  section.querySelectorAll('.hero-media').forEach((media, index) => {
    media.classList.toggle('is-active', index === landingState.heroIndex);
  });

  section.querySelectorAll('[role="tab"]').forEach((button, index) => {
    const isSelected = index === landingState.heroIndex;
    button.classList.toggle('is-active', isSelected);
    button.setAttribute('aria-selected', String(isSelected));
    button.setAttribute('aria-label', localize(slides[index].badge));
  });

  const panel = section.querySelector('[role="tabpanel"]');
  if (panel) {
    panel.setAttribute('aria-labelledby', `hero-tab-${landingState.heroIndex}`);
  }

  const announcer = section.querySelector('.hero-live-announcer');
  if (announcer) {
    announcer.textContent = `Slide ${landingState.heroIndex + 1}: ${localize(slide.title)}`;
  }
};

const setHeroIndex = (nextIndex, restartAutoplay = false) => {
  const slides = window.landingData.heroSlides;
  landingState.heroIndex = (nextIndex + slides.length) % slides.length;
  updateHeroSection();

  if (restartAutoplay) {
    startHeroAutoplay();
  }
};

const stopHeroAutoplay = (isUserAction = false) => {
  if (landingState.heroTimer) {
    clearInterval(landingState.heroTimer);
    landingState.heroTimer = null;
  }

  if (isUserAction) {
    updateAutoplayButton(true);
  }
};

const startHeroAutoplay = () => {
  if (typeof window.prefersReducedMotion === 'function' && window.prefersReducedMotion()) {
    updateAutoplayButton(true);
    return;
  }

  stopHeroAutoplay();
  landingState.heroTimer = setInterval(() => {
    setHeroIndex(landingState.heroIndex + 1);
  }, 6200);
  updateAutoplayButton(false);
};
