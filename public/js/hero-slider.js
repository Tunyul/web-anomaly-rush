const hydrateHeroNodes = (root, slide) => {
  if (!root || !slide) {
    return;
  }

  const kicker = root.querySelector('.hero-kicker');
  if (kicker) {
    kicker.textContent = localize(slide.badge);
  }

  const title = root.querySelector('.hero-title');
  if (title) {
    title.textContent = localize(slide.title);
  }

  const body = root.querySelector('.hero-body');
  if (body) {
    body.textContent = localize(slide.body);
  }

  const sceneGroups = root.querySelectorAll('.hero-scene-group');
  if (sceneGroups[0]) {
    const label = sceneGroups[0].querySelector('.hero-scene-label');
    const chips = sceneGroups[0].querySelector('.hero-scene-chips');
    if (label) {
      label.textContent = localize(slide.sceneLabel);
    }
    if (chips) {
      chips.innerHTML = renderHeroChips(slide.sceneTags, 'hero-scene-chip');
    }
  }

  if (sceneGroups[1]) {
    const label = sceneGroups[1].querySelector('.hero-scene-label');
    const chips = sceneGroups[1].querySelector('.hero-scene-chips');
    if (label) {
      label.textContent = localize(slide.rewardLabel);
    }
    if (chips) {
      chips.innerHTML = renderHeroChips(slide.rewardTags, 'hero-reward-chip');
    }
  }

  const panelLabel = root.querySelector('.hero-panel-label');
  if (panelLabel) {
    panelLabel.textContent = localize(slide.panelLabel);
  }

  const panelMeta = root.querySelector('.hero-panel-meta');
  if (panelMeta) {
    panelMeta.textContent = localize(slide.panelMeta);
  }

  const briefList = root.querySelector('.hero-brief-list');
  if (briefList) {
    briefList.innerHTML = renderHeroBriefItems(slide.brief);
  }

  const alertCard = root.querySelector('.hero-alert-card');
  if (alertCard) {
    const label = alertCard.querySelector('span');
    const titleEl = alertCard.querySelector('strong');
    const bodyEl = alertCard.querySelector('p');

    if (label) {
      label.textContent = localize(slide.alertLabel);
    }
    if (titleEl) {
      titleEl.textContent = localize(slide.alertTitle);
    }
    if (bodyEl) {
      bodyEl.textContent = localize(slide.alertBody);
    }
  }

  const ctaTopup = root.querySelector('[data-hero-cta="topup"]');
  if (ctaTopup) {
    ctaTopup.textContent = localize({ id: 'Buka Store', en: 'Open Store' });
  }

  const ctaUpdates = root.querySelector('[data-hero-cta="updates"]');
  if (ctaUpdates) {
    ctaUpdates.textContent = localize({ id: 'Lihat Update', en: 'View Updates' });
  }
};

const clearHeroMeasurements = (section) => {
  if (!section) {
    return;
  }

  section.style.removeProperty('--hero-copy-min-height');
  section.style.removeProperty('--hero-panel-min-height');
};

const syncHeroMeasurements = () => {
  const section = document.getElementById('heroSection');
  const slides = window.landingData?.heroSlides || [];
  const copyTemplate = section?.querySelector('.hero-copy');
  const panelTemplate = section?.querySelector('.hero-panel');

  if (!section || !copyTemplate || !slides.length) {
    return;
  }

  clearHeroMeasurements(section);

  const copyWidth = Math.max(Math.round(copyTemplate.getBoundingClientRect().width), 1);
  const panelWidth = panelTemplate
    ? Math.max(Math.round(panelTemplate.getBoundingClientRect().width), 1)
    : 0;

  const measurementHost = document.createElement('div');
  measurementHost.className = 'hero-measurement-host';
  section.appendChild(measurementHost);

  let maxCopyHeight = 0;
  let maxPanelHeight = 0;

  slides.forEach((slide) => {
    const copyClone = copyTemplate.cloneNode(true);
    copyClone.classList.remove('reveal');
    copyClone.style.width = `${copyWidth}px`;
    copyClone.style.minHeight = '0';
    hydrateHeroNodes(copyClone, slide);
    measurementHost.appendChild(copyClone);
    maxCopyHeight = Math.max(maxCopyHeight, copyClone.getBoundingClientRect().height);

    if (!panelTemplate) {
      return;
    }

    const panelClone = panelTemplate.cloneNode(true);
    panelClone.classList.remove('reveal');
    panelClone.style.width = `${panelWidth}px`;
    panelClone.style.minHeight = '0';
    hydrateHeroNodes(panelClone, slide);
    measurementHost.appendChild(panelClone);
    maxPanelHeight = Math.max(maxPanelHeight, panelClone.getBoundingClientRect().height);
  });

  measurementHost.remove();

  if (maxCopyHeight) {
    section.style.setProperty('--hero-copy-min-height', `${Math.ceil(maxCopyHeight)}px`);
  }

  if (maxPanelHeight) {
    section.style.setProperty('--hero-panel-min-height', `${Math.ceil(maxPanelHeight)}px`);
  }
};

const requestHeroMeasurementSync = () => {
  window.requestAnimationFrame(() => {
    syncHeroMeasurements();
  });
};

const updateHeroSection = () => {
  const section = document.getElementById('heroSection');
  const slides = window.landingData.heroSlides;
  const slide = slides[landingState.heroIndex];

  if (!section || !slide) {
    return;
  }

  hydrateHeroNodes(section, slide);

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

const setHeroIndex = (nextIndex) => {
  const slides = window.landingData.heroSlides;
  landingState.heroIndex = (nextIndex + slides.length) % slides.length;
  updateHeroSection();
};

window.requestHeroMeasurementSync = requestHeroMeasurementSync;
window.setHeroIndex = setHeroIndex;
