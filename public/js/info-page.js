document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('info-page')) {
    return;
  }

  const pageKey = document.body.dataset.infoPage || '';
  const isEnglish = () => document.documentElement.lang?.startsWith('en');
  const textFallback = isEnglish() ? 'Not available yet' : 'Belum tersedia';

  const humanizeToken = (value) => {
    const normalized = String(value || '').trim();
    const normalizedLookup = normalized.toLowerCase();

    if (!normalized) {
      return textFallback;
    }

    const dictionary = {
      card: 'Card',
      apple_pay: 'Apple Pay',
      google_pay: 'Google Pay',
      bank_transfer: 'Bank transfer',
      'anomaly-rush': 'Anomaly Rush',
      owner_review_pending: isEnglish() ? 'Current info' : 'Info saat ini',
      draft_pending_owner_review: isEnglish() ? 'Current info' : 'Info saat ini',
      phase_1_draft_ready_for_owner_review: isEnglish() ? 'Current info' : 'Info saat ini',
      'contact pending publication': isEnglish()
        ? 'Contact will appear here'
        : 'Kontak akan tampil di sini',
      'hours published after owner approval': isEnglish()
        ? 'Hours will appear here'
        : 'Jam layanan akan tampil di sini',
    };

    return (
      dictionary[normalized] ||
      dictionary[normalizedLookup] ||
      normalized
        .split(/[-_]/g)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ')
    );
  };

  const formatList = (items) => {
    if (!Array.isArray(items) || !items.length) {
      return textFallback;
    }

    return items.map((item) => humanizeToken(item)).join(', ');
  };

  const setText = (selector, value) => {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = value;
    });
  };

  const setSupportEmail = (value) => {
    const nodes = document.querySelectorAll('[data-launch-support-email]');
    const label = value || textFallback;

    nodes.forEach((element) => {
      element.textContent = label;

      if (element.tagName === 'A') {
        if (value) {
          element.href = `mailto:${value}`;
        } else {
          element.removeAttribute('href');
        }
      }
    });
  };

  const updateScopeChips = (scope) => {
    const container = document.querySelector('[data-launch-chip-list]');

    if (!container) {
      return;
    }

    const chips = [
      formatList(scope.games),
      formatList(scope.currencies),
      scope.uidVerificationRequired
        ? isEnglish()
          ? 'UID verification required'
          : 'Verifikasi UID wajib'
        : isEnglish()
          ? 'UID verification optional'
          : 'Verifikasi UID opsional',
      scope.guestCheckoutEnabled
        ? isEnglish()
          ? 'Guest checkout enabled'
          : 'Checkout tamu aktif'
        : isEnglish()
          ? 'Login required'
          : 'Login wajib',
    ];

    container.innerHTML = chips.map((label) => `<span class="scope-chip">${label}</span>`).join('');
  };

  const getAccordionLabels = () =>
    document.documentElement.lang?.startsWith('en')
      ? { open: 'Open details', close: 'Hide details' }
      : { open: 'Buka detail', close: 'Sembunyikan' };

  let syncAccordion = () => {};

  const setupInfoCardAccordions = () => {
    const cards = Array.from(document.querySelectorAll('.info-card'));

    if (!cards.length) {
      return;
    }

    const mediaQuery = window.matchMedia('(max-width: 720px)');
    let labels = getAccordionLabels();

    const setCardState = (card, collapsed) => {
      const button = card.querySelector('.info-card-toggle');
      const body = card.querySelector('.info-card-body');

      if (!button || !body) {
        return;
      }

      card.classList.toggle('is-collapsed', collapsed);
      button.setAttribute('aria-expanded', String(!collapsed));
      button.textContent = collapsed ? labels.open : labels.close;
      body.hidden = collapsed;
    };

    cards.forEach((card, index) => {
      const head = card.querySelector('.info-card-head');

      if (!head || card.dataset.accordionReady === 'true') {
        return;
      }

      const body = document.createElement('div');
      body.className = 'info-card-body';
      body.id = `infoCardBody${index + 1}`;

      while (head.nextSibling) {
        body.appendChild(head.nextSibling);
      }

      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'info-card-toggle';
      toggle.setAttribute('aria-controls', body.id);

      toggle.addEventListener('click', () => {
        setCardState(card, !card.classList.contains('is-collapsed'));
      });

      head.appendChild(toggle);
      card.appendChild(body);
      card.dataset.accordionReady = 'true';
    });

    syncAccordion = () => {
      labels = getAccordionLabels();
      const mobile = mediaQuery.matches;

      cards.forEach((card, index) => {
        setCardState(card, mobile ? index !== 0 : false);
      });
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', syncAccordion);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(syncAccordion);
    }

    syncAccordion();
  };

  const getInfoPageContent = () => {
    if (!pageKey || typeof i18next === 'undefined' || !i18next.isInitialized) {
      return null;
    }

    const content = i18next.t(`info_pages.${pageKey}`, { returnObjects: true });

    return content && typeof content === 'object' && !Array.isArray(content) ? content : null;
  };

  const setTextContent = (selector, value, scope = document) => {
    if (!value) {
      return;
    }

    const element = scope.querySelector(selector);
    if (element) {
      element.textContent = value;
    }
  };

  const setTextList = (selector, values, scope = document) => {
    if (!Array.isArray(values)) {
      return;
    }

    scope.querySelectorAll(selector).forEach((element, index) => {
      if (values[index]) {
        element.textContent = values[index];
      }
    });
  };

  const setPillLabel = (pill, label) => {
    if (!pill || !label) {
      return;
    }

    const icon = pill.querySelector('i');

    if (!icon) {
      pill.textContent = label;
      return;
    }

    pill.replaceChildren(icon, document.createTextNode(` ${label}`));
  };

  const renderInfoPageStaticContent = () => {
    const content = getInfoPageContent();

    if (!content) {
      return;
    }

    if (content.meta?.title) {
      document.title = content.meta.title;
    }

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta && content.meta?.description) {
      descriptionMeta.setAttribute('content', content.meta.description);
    }

    setTextContent('.page-kicker', content.hero?.kicker);
    setTextContent('.page-title', content.hero?.title);
    setTextContent('.info-hero-copy', content.hero?.copy);

    document.querySelectorAll('.info-pill').forEach((pill, index) => {
      setPillLabel(pill, content.hero?.pills?.[index]);
    });

    const heroStatus = document.querySelector('.info-hero-status');
    if (heroStatus) {
      setTextContent('.section-label', content.hero?.status?.label, heroStatus);
      setTextContent('p', content.hero?.status?.copy, heroStatus);
      setTextList('.info-status-item > span', content.hero?.status?.items, heroStatus);
    }

    const banner = document.querySelector('.status-banner.status-warning');
    if (banner && content.banner) {
      banner.textContent = content.banner;
    }

    document.querySelectorAll('.info-card').forEach((card, index) => {
      const cardContent = content.cards?.[index];

      if (!cardContent) {
        return;
      }

      setTextContent('.info-card-eyebrow', cardContent.eyebrow, card);
      setTextContent('h2', cardContent.title, card);
      setTextContent('.info-card-lead', cardContent.lead, card);

      const list = card.querySelector('.info-bullet-list');
      if (list && Array.isArray(cardContent.items)) {
        list.innerHTML = cardContent.items.map((item) => `<li>${item}</li>`).join('');
      }
    });

    document.querySelectorAll('.info-side-card').forEach((card, index) => {
      const section = content.sidebar?.[index];

      if (!section) {
        return;
      }

      setTextContent('.section-label', section.title, card);
      setTextList('.scope-summary-item > span', section.items, card);
      setTextList('.info-link-list a', section.links, card);
    });

    syncAccordion();
  };

  const updateScope = async () => {
    try {
      const response = await fetch('/api/v1/public/launch-scope');
      const payload = await response.json();
      const scope = payload.launchScope || {};

      setText('[data-launch-primary-market]', humanizeToken(scope.primaryMarket));
      setText('[data-launch-markets]', formatList(scope.activeMarkets));
      setText('[data-launch-currencies]', formatList(scope.currencies));
      setText('[data-launch-payment-methods]', formatList(scope.paymentMethods));
      setText('[data-launch-games]', formatList(scope.games));
      setText(
        '[data-launch-guest-checkout]',
        scope.guestCheckoutEnabled
          ? isEnglish()
            ? 'Enabled'
            : 'Aktif'
          : isEnglish()
            ? 'Login required'
            : 'Login wajib',
      );
      setText(
        '[data-launch-uid-verification]',
        scope.uidVerificationRequired
          ? isEnglish()
            ? 'Required'
            : 'Wajib'
          : isEnglish()
            ? 'Optional'
            : 'Opsional',
      );
      setText('[data-launch-legal-status]', humanizeToken(scope.legalStatus));
      setText(
        '[data-launch-decision-status]',
        scope.ownerDecisionPending
          ? isEnglish()
            ? 'Current info'
            : 'Info saat ini'
          : isEnglish()
            ? 'Ready for use'
            : 'Siap digunakan',
      );
      setText('[data-launch-support-channel]', humanizeToken(scope.supportChannel));
      setText('[data-launch-support-hours]', humanizeToken(scope.supportHours));
      setSupportEmail(scope.supportEmail || '');
      updateScopeChips(scope);
    } catch {
      setText('[data-launch-primary-market]', textFallback);
      setText('[data-launch-markets]', textFallback);
      setText('[data-launch-currencies]', textFallback);
      setText('[data-launch-payment-methods]', textFallback);
      setText('[data-launch-games]', textFallback);
      setText('[data-launch-guest-checkout]', textFallback);
      setText('[data-launch-uid-verification]', textFallback);
      setText('[data-launch-legal-status]', textFallback);
      setText(
        '[data-launch-decision-status]',
        isEnglish() ? 'Service info unavailable' : 'Info layanan tidak tersedia',
      );
      setText('[data-launch-support-channel]', textFallback);
      setText('[data-launch-support-hours]', textFallback);
      setSupportEmail('');
    }
  };

  const yearNode = document.querySelector('[data-current-year]');
  if (yearNode) {
    yearNode.textContent = String(new Date().getFullYear());
  }

  setupInfoCardAccordions();
  renderInfoPageStaticContent();
  void updateScope();

  document.addEventListener('app:language-changed', () => {
    renderInfoPageStaticContent();
    void updateScope();
  });
});
