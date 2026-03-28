document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('info-page')) {
    return;
  }

  const textFallback = 'Current draft publication';

  const humanizeToken = (value) => {
    const normalized = String(value || '').trim();

    if (!normalized) {
      return textFallback;
    }

    const dictionary = {
      card: 'Card',
      apple_pay: 'Apple Pay',
      google_pay: 'Google Pay',
      bank_transfer: 'Bank transfer',
      'anomaly-rush': 'Anomaly Rush',
      owner_review_pending: 'Owner review in progress',
      draft_pending_owner_review: 'Draft pending owner review',
      phase_1_draft_ready_for_owner_review: 'Phase 1 public draft',
    };

    return (
      dictionary[normalized] ||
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
      scope.uidVerificationRequired ? 'UID verified required' : 'UID verified optional',
      scope.guestCheckoutEnabled ? 'Guest checkout enabled' : 'Guest checkout off',
      formatList(scope.currencies),
    ];

    container.innerHTML = chips.map((label) => `<span class="scope-chip">${label}</span>`).join('');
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
        scope.ownerDecisionPending ? 'Waiting for owner decision' : 'Ready for use',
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

  void updateScope();
});
