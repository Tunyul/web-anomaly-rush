const landingState = {
  heroIndex: 0,
  observer: null,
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
  [ANOMALY_PATH, { selector: '#updateSection', navHref: UPDATE_PATH }],
  [SPOTLIGHT_PATH, { selector: '#updateSection', navHref: UPDATE_PATH }],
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

const prefersReducedMotion = () =>
  typeof window.prefersReducedMotion === 'function' && window.prefersReducedMotion();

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

const resolveKnownLandingPath = (value) => {
  const rawValue = String(value || '').trim() || HOME_PATH;
  const pathname = rawValue.split('?')[0].split('#')[0].replace(/\/+$/, '') || HOME_PATH;
  return LANDING_ROUTE_MAP.has(pathname) ? pathname : '';
};

const normalizeLandingPath = (value) => {
  return resolveKnownLandingPath(value) || HOME_PATH;
};

const resolveLandingPath = (pathname, hash) => {
  const normalizedHash = String(hash || '').trim();
  if (normalizedHash && LEGACY_HASH_ROUTE_MAP.has(normalizedHash)) {
    return LEGACY_HASH_ROUTE_MAP.get(normalizedHash);
  }

  return normalizeLandingPath(pathname);
};

const getRequestedLandingPath = () =>
  resolveLandingPath(window.location.pathname, window.location.hash);

const setActiveNavLink = (path) => {
  const route =
    LANDING_ROUTE_MAP.get(normalizeLandingPath(path)) || LANDING_ROUTE_MAP.get(HOME_PATH);
  const navHref = route.navHref;

  document.querySelectorAll('.nav-links a[href]').forEach((link) => {
    const linkHref = link.getAttribute('href');
    const isActive = linkHref === navHref;
    link.classList.toggle('active', isActive);

    if (isActive) {
      link.setAttribute('aria-current', 'page');
      return;
    }

    link.removeAttribute('aria-current');
  });
};

const getActiveNavIntent = () => {
  if (!landingState.navIntentPath) {
    return '';
  }

  if (Date.now() < landingState.navIntentUntil) {
    return landingState.navIntentPath;
  }

  landingState.navIntentPath = '';
  landingState.navIntentUntil = 0;
  return '';
};

const isLandingRouteRequest = (href) => {
  const rawHref = String(href || '').trim();
  if (!rawHref || rawHref === '#') {
    return false;
  }

  if (rawHref.startsWith('#')) {
    return LEGACY_HASH_ROUTE_MAP.has(rawHref);
  }

  return Boolean(resolveKnownLandingPath(rawHref));
};

const scrollToSection = (href, { pushHistory = false, immediate = false } = {}) => {
  const rawHref = String(href || '').trim() || HOME_PATH;
  const requestedPath = rawHref.startsWith('#')
    ? LEGACY_HASH_ROUTE_MAP.get(rawHref) || HOME_PATH
    : normalizeLandingPath(rawHref);
  const route = LANDING_ROUTE_MAP.get(requestedPath) || LANDING_ROUTE_MAP.get(HOME_PATH);
  const navbar = document.querySelector('.landing-nav');
  const navOffset = navbar ? navbar.offsetHeight + 20 : 96;

  landingState.navIntentPath = route.navHref;
  landingState.navIntentUntil = Date.now() + 900;

  if (pushHistory && window.location.pathname !== requestedPath) {
    window.history.pushState({}, '', requestedPath);
  }

  setActiveNavLink(route.navHref);

  const selector = route.selector || '#heroSection';
  const target = document.querySelector(selector) || document.getElementById('heroSection');

  if (!target) {
    return;
  }

  const scrollTarget = Math.max(0, getScrollY() + target.getBoundingClientRect().top - navOffset);
  const lenis = window.__appLenis;

  if (!immediate && lenis && typeof lenis.scrollTo === 'function' && !prefersReducedMotion()) {
    lenis.scrollTo(scrollTarget, { duration: 0.95 });
    return;
  }

  window.scrollTo({
    top: scrollTarget,
    behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth',
  });
};

const bindNavigation = () => {
  const navbar = document.querySelector('.landing-nav');

  let navFrame = null;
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
    const target = event.target;
    const link = target instanceof Element ? target.closest('a[href]') : null;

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
  });

  const requestNavRefresh = () => {
    if (navFrame) {
      return;
    }

    navFrame = window.requestAnimationFrame(() => {
      updateNavState();
      navFrame = null;
    });
  };

  window.addEventListener('scroll', requestNavRefresh, { passive: true });
  window.addEventListener('app:motion-scroll', requestNavRefresh, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      requestNavRefresh();
      requestHeroMeasurementSync();
    },
    { passive: true },
  );
  window.addEventListener('popstate', () => {
    scrollToSection(resolveLandingPath(window.location.pathname, window.location.hash), {
      pushHistory: false,
      immediate: true,
    });
  });
  updateNavState();
};

const renderLanding = () => {
  const floatingRail = document.getElementById('landingFloatRail');
  if (floatingRail) {
    floatingRail.remove();
  }
  renderHeroSection();
  renderHubSection();
  renderCtaSection();
  renderFooter();
  observeRevealItems();
  requestHeroMeasurementSync();
};

document.addEventListener('DOMContentLoaded', () => {
  renderLanding();
  bindNavigation();

  const requestedPath = getRequestedLandingPath();

  if (window.location.hash || normalizeLandingPath(window.location.pathname) !== requestedPath) {
    window.history.replaceState({}, '', requestedPath);
  }

  if (requestedPath !== HOME_PATH) {
    window.requestAnimationFrame(() => {
      scrollToSection(requestedPath, { pushHistory: false, immediate: true });
    });
  }

  window.addEventListener(
    'load',
    () => {
      requestHeroMeasurementSync();
      if (requestedPath !== HOME_PATH) {
        scrollToSection(requestedPath, { pushHistory: false, immediate: true });
      }
    },
    { once: true },
  );
});

document.addEventListener('app:language-changed', () => {
  const previousPath = getRequestedLandingPath();
  renderLanding();

  // After re-rendering, the scroll position might be lost.
  // Restore it without animation.
  if (previousPath !== HOME_PATH) {
    // A small delay allows the browser to process the new DOM.
    setTimeout(() => {
      scrollToSection(previousPath, {
        pushHistory: false,
        immediate: true,
      });
    }, 50);
  }
});
