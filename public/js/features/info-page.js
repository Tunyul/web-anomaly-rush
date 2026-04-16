document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('info-page')) {
    return;
  }

  const pageKey = document.body.dataset.infoPage || '';
  let hasInitialLanguageSync = false;
  const isEnglish = () => document.documentElement.lang?.startsWith('en');
  const getUiText = () =>
    isEnglish()
      ? {
          genericFallback: 'Not available yet',
          supportEmailFallback: 'Contact will appear here',
          supportHoursFallback: 'Hours will appear here',
          serviceUnavailable: 'Service info unavailable',
          quickNavLabel: 'Section navigation',
          matrixTitle: 'Troubleshooting matrix',
          matrixLead: 'Pick the closest symptom, run the quick check, then follow the next step.',
          matrixHeaders: ['Symptom', 'Quick check', 'Required evidence', 'Next action'],
          faqTitle: 'FAQ',
          faqLead: 'Short answers for common issues.',
          actionsTitle: 'Quick actions',
          actionsLead: 'Use the direct path for the current issue.',
        }
      : {
          genericFallback: 'Belum tersedia',
          supportEmailFallback: 'Kontak akan tampil di sini',
          supportHoursFallback: 'Jam layanan akan tampil di sini',
          serviceUnavailable: 'Info layanan tidak tersedia',
          quickNavLabel: 'Navigasi bagian',
          matrixTitle: 'Matriks troubleshooting',
          matrixLead:
            'Pilih gejala yang paling dekat, jalankan cek cepat, lalu lanjut ke aksi berikutnya.',
          matrixHeaders: ['Gejala', 'Cek cepat', 'Bukti wajib', 'Aksi berikutnya'],
          faqTitle: 'FAQ',
          faqLead: 'Jawaban singkat untuk masalah yang paling sering terjadi.',
          actionsTitle: 'Aksi cepat',
          actionsLead: 'Pakai jalur langsung sesuai masalah saat ini.',
        };

  const textFallback = () => getUiText().genericFallback;

  const humanizeToken = (value) => {
    const normalized = String(value || '').trim();
    const normalizedLookup = normalized.toLowerCase();

    if (!normalized) {
      return textFallback();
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
      return textFallback();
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
    const label = value || getUiText().supportEmailFallback;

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

  const setSupportHours = (value) => {
    const nodes = document.querySelectorAll('[data-launch-support-hours]');
    const label = value || getUiText().supportHoursFallback;
    nodes.forEach((element) => {
      element.textContent = label;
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

  const accordionMediaQuery = window.matchMedia('(max-width: 720px)');
  let accordionMediaQueryBound = false;
  let syncAccordion = () => {};
  const handleAccordionViewportChange = () => {
    syncAccordion();
  };

  const setupInfoCardAccordions = () => {
    const cards = Array.from(document.querySelectorAll('.info-card'));

    if (!cards.length) {
      return;
    }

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
      const mobile = accordionMediaQuery.matches;

      cards.forEach((card, index) => {
        setCardState(card, mobile ? index !== 0 : false);
      });
    };

    if (!accordionMediaQueryBound) {
      if (typeof accordionMediaQuery.addEventListener === 'function') {
        accordionMediaQuery.addEventListener('change', handleAccordionViewportChange);
      } else if (typeof accordionMediaQuery.addListener === 'function') {
        accordionMediaQuery.addListener(handleAccordionViewportChange);
      }

      accordionMediaQueryBound = true;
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

  const renderQuickNav = (content) => {
    const container = document.querySelector('[data-info-quick-nav]');
    if (!container) {
      return;
    }

    const links = Array.isArray(content.quickNav) ? content.quickNav : [];
    if (!links.length) {
      container.hidden = true;
      container.innerHTML = '';
      return;
    }

    container.hidden = false;
    container.setAttribute('aria-label', getUiText().quickNavLabel);
    container.innerHTML = links
      .map(
        (item) =>
          `<a href="${item.target || '#'}" class="info-quick-nav-link">${item.label || ''}</a>`,
      )
      .join('');
  };

  const bindQuickNavSmoothScroll = () => {
    document.querySelectorAll('[data-info-quick-nav] .info-quick-nav-link').forEach((link) => {
      if (link.dataset.boundSmoothScroll === 'true') {
        return;
      }

      link.dataset.boundSmoothScroll = 'true';
      link.addEventListener('click', (event) => {
        const targetSelector = link.getAttribute('href');
        if (!targetSelector || !targetSelector.startsWith('#')) {
          return;
        }

        const target = document.querySelector(targetSelector);
        if (!target) {
          return;
        }

        event.preventDefault();
        const navHeight = document.querySelector('.landing-nav')?.offsetHeight || 0;
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({
          top: Math.max(0, offsetTop),
          behavior: 'smooth',
        });
      });
    });
  };

  const renderActionGrid = (content) => {
    const container = document.querySelector('[data-info-action-grid]');
    if (!container) {
      return;
    }

    const actions = Array.isArray(content.actions) ? content.actions : [];
    if (!actions.length) {
      container.hidden = true;
      container.innerHTML = '';
      return;
    }

    const ui = getUiText();
    container.hidden = false;
    const title = content.actionsTitle || ui.actionsTitle;
    const lead = content.actionsLead || ui.actionsLead;

    container.innerHTML = `
      <div class="info-action-head">
        <strong>${title}</strong>
        <p>${lead}</p>
      </div>
      <div class="info-action-links">
        ${actions
          .map(
            (action) => `
              <a class="info-action-link ${action.tone ? `is-${action.tone}` : ''}" href="${action.href || '#'}">
                <span>${action.label || ''}</span>
              </a>
            `,
          )
          .join('')}
      </div>
    `;
  };

  const renderDecisionMatrix = (content) => {
    const container = document.querySelector('[data-info-decision-matrix]');
    if (!container) {
      return;
    }

    const matrix = content.decisionMatrix;
    const rows = Array.isArray(matrix?.rows) ? matrix.rows : [];
    if (!rows.length) {
      container.hidden = true;
      container.innerHTML = '';
      return;
    }

    const ui = getUiText();
    const headers =
      Array.isArray(matrix.headers) && matrix.headers.length === 4
        ? matrix.headers
        : ui.matrixHeaders;
    container.hidden = false;
    container.innerHTML = `
      <div class="info-card-head">
        <span class="info-card-eyebrow">${matrix.eyebrow || 'Decision'}</span>
        <div class="info-card-title-row">
          <span class="info-card-icon"><i class="fa-solid fa-diagram-project"></i></span>
          <h2>${matrix.title || ui.matrixTitle}</h2>
        </div>
        <p class="info-card-lead">${matrix.lead || ui.matrixLead}</p>
      </div>
      <div class="info-matrix-table">
        <div class="info-matrix-row is-head">
          <span>${headers[0]}</span>
          <span>${headers[1]}</span>
          <span>${headers[2]}</span>
          <span>${headers[3]}</span>
        </div>
        ${rows
          .map(
            (row) => `
              <div class="info-matrix-row">
                <span>${row.symptom || ''}</span>
                <span>${row.check || ''}</span>
                <span>${row.evidence || ''}</span>
                <span>${row.next || ''}</span>
              </div>
            `,
          )
          .join('')}
      </div>
    `;
  };

  const upsertFaqSchema = (items) => {
    const id = 'infoFaqSchema';
    const existing = document.getElementById(id);

    if (!Array.isArray(items) || !items.length) {
      if (existing) {
        existing.remove();
      }
      return;
    }

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map((item) => ({
        '@type': 'Question',
        name: item.q || '',
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a || '',
        },
      })),
    };

    const script = existing || document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.textContent = JSON.stringify(schema);

    if (!existing) {
      document.head.appendChild(script);
    }
  };

  const renderFaq = (content) => {
    const container = document.querySelector('[data-info-faq]');
    const items = Array.isArray(content.faq) ? content.faq : [];

    if (!container) {
      upsertFaqSchema(items);
      return;
    }

    if (!items.length) {
      container.hidden = true;
      container.innerHTML = '';
      upsertFaqSchema([]);
      return;
    }

    const ui = getUiText();
    container.hidden = false;
    container.innerHTML = `
      <div class="info-card-head">
        <span class="info-card-eyebrow">${content.faqEyebrow || ui.faqTitle}</span>
        <div class="info-card-title-row">
          <span class="info-card-icon"><i class="fa-solid fa-circle-question"></i></span>
          <h2>${content.faqTitle || ui.faqTitle}</h2>
        </div>
        <p class="info-card-lead">${content.faqLead || ui.faqLead}</p>
      </div>
      <div class="info-faq-list">
        ${items
          .map(
            (item) => `
              <details class="info-faq-item">
                <summary>${item.q || ''}</summary>
                <p>${item.a || ''}</p>
              </details>
            `,
          )
          .join('')}
      </div>
    `;

    upsertFaqSchema(items);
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
      setTextList('.info-status-item > :first-child', content.hero?.status?.items, heroStatus);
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
      setTextList('.scope-summary-item > :first-child', section.items, card);
      setTextList('.info-link-list a', section.links, card);
    });

    renderQuickNav(content);
    bindQuickNavSmoothScroll();
    renderActionGrid(content);
    renderDecisionMatrix(content);
    renderFaq(content);
    setupInfoCardAccordions();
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
      setSupportHours(scope.supportHours ? humanizeToken(scope.supportHours) : '');
      setSupportEmail(scope.supportEmail || '');
      updateScopeChips(scope);
    } catch {
      setText('[data-launch-primary-market]', textFallback());
      setText('[data-launch-markets]', textFallback());
      setText('[data-launch-currencies]', textFallback());
      setText('[data-launch-payment-methods]', textFallback());
      setText('[data-launch-games]', textFallback());
      setText('[data-launch-guest-checkout]', textFallback());
      setText('[data-launch-uid-verification]', textFallback());
      setText('[data-launch-legal-status]', textFallback());
      setText('[data-launch-decision-status]', getUiText().serviceUnavailable);
      setText('[data-launch-support-channel]', textFallback());
      setSupportHours('');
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
    const activeLanguage = document.documentElement.lang?.split('-')[0]?.toLowerCase() || 'id';

    if (!hasInitialLanguageSync) {
      hasInitialLanguageSync = true;

      if (activeLanguage === 'id') {
        void updateScope();
        return;
      }
    }

    renderInfoPageStaticContent();
    void updateScope();
  });
});
