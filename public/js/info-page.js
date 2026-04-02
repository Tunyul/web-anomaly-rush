document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('info-page')) {
    return;
  }

  const textFallback = 'To be published';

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
      owner_review_pending: 'Review pending',
      draft_pending_owner_review: 'Public draft',
      phase_1_draft_ready_for_owner_review: 'Public draft',
      'contact pending publication': 'Contact will be published here',
      'hours published after owner approval': 'Hours will be published here',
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
      humanizeToken(scope.status),
      scope.uidVerificationRequired ? 'UID verification required' : 'UID verification optional',
      scope.guestCheckoutEnabled ? 'Guest checkout enabled' : 'Login required',
      formatList(scope.currencies),
    ];

    container.innerHTML = chips.map((label) => `<span class="scope-chip">${label}</span>`).join('');
  };

  const setupInfoCardAccordions = () => {
    const cards = Array.from(document.querySelectorAll('.info-card'));

    if (!cards.length) {
      return;
    }

    const mediaQuery = window.matchMedia('(max-width: 720px)');
    const labels = document.documentElement.lang?.startsWith('en')
      ? { open: 'Open details', close: 'Hide details' }
      : { open: 'Buka detail', close: 'Sembunyikan' };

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

    const syncAccordion = () => {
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
      setText('[data-launch-guest-checkout]', scope.guestCheckoutEnabled ? 'Enabled' : 'Disabled');
      setText(
        '[data-launch-uid-verification]',
        scope.uidVerificationRequired ? 'Required' : 'Optional',
      );
      setText('[data-launch-legal-status]', humanizeToken(scope.legalStatus));
      setText(
        '[data-launch-decision-status]',
        scope.ownerDecisionPending ? 'Public draft active' : 'Ready for use',
      );
      setText('[data-launch-support-channel]', scope.supportChannel || textFallback);
      setText('[data-launch-support-hours]', scope.supportHours || textFallback);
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
      setText('[data-launch-decision-status]', 'Launch scope unavailable');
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
  void updateScope();
});
