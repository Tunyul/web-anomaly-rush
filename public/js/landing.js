const landingState = {
  observer: null,
  navIntentPath: '',
  navIntentUntil: 0,
  heroCarouselTimer: null,
  heroCarouselIndex: 0,
};

const HOME_PATH = '/';
const LANES_PATH = '/jalur';
const PACKS_PATH = '/anomali';
const UPDATE_PATH = '/update';
const SPOTLIGHT_PATH = '/sorotan';

const LANDING_ROUTE_MAP = new Map([
  [HOME_PATH, { selector: '#heroSection', navHref: HOME_PATH }],
  [LANES_PATH, { selector: '#lanesSection', navHref: HOME_PATH }],
  [PACKS_PATH, { selector: '#packsSection', navHref: HOME_PATH }],
  [SPOTLIGHT_PATH, { selector: '#updateSection', navHref: UPDATE_PATH }],
  [UPDATE_PATH, { selector: '#updateSection', navHref: UPDATE_PATH }],
]);

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

const prefersReducedMotion = () =>
  typeof window.prefersReducedMotion === 'function' && window.prefersReducedMotion();

const getScrollY = () => {
  const lenis = window.__appLenis;
  return lenis && typeof lenis.scroll === 'number' ? lenis.scroll : window.scrollY;
};

const resolveKnownLandingPath = (value) => {
  const rawValue = String(value || '').trim() || HOME_PATH;
  const pathname = rawValue.split('?')[0].split('#')[0].replace(/\/+$/, '') || HOME_PATH;
  return LANDING_ROUTE_MAP.has(pathname) ? pathname : '';
};

const normalizeLandingPath = (value) => resolveKnownLandingPath(value) || HOME_PATH;

const getRequestedLandingPath = () => normalizeLandingPath(window.location.pathname);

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
  if (!href) return false;
  const path = normalizeLandingPath(href);
  return LANDING_ROUTE_MAP.has(path);
};

const scrollToSection = (href, { pushHistory = false, immediate = false } = {}) => {
  const requestedPath = normalizeLandingPath(href);
  const route = LANDING_ROUTE_MAP.get(requestedPath) || LANDING_ROUTE_MAP.get(HOME_PATH);
  const navbar = document.querySelector('.landing-nav');
  const navOffset = navbar ? navbar.offsetHeight + 20 : 96;

  landingState.navIntentPath = route.navHref;
  landingState.navIntentUntil = Date.now() + 900;

  if (pushHistory && window.location.pathname !== requestedPath) {
    window.history.pushState({}, '', requestedPath);
  }

  setActiveNavLink(route.navHref);

  const target = document.querySelector(route.selector) || document.getElementById('heroSection');

  if (!target) {
    return;
  }

  const scrollTarget = Math.max(0, getScrollY() + target.getBoundingClientRect().top - navOffset);
  const lenis = window.__appLenis;

  if (!immediate && lenis && typeof lenis.scrollTo === 'function' && !prefersReducedMotion()) {
    lenis.scrollTo(scrollTarget, { duration: 0.95 });
    return;
  }

  if (immediate || prefersReducedMotion()) {
    const previousHtmlScrollBehavior = document.documentElement.style.scrollBehavior;
    const previousBodyScrollBehavior = document.body.style.scrollBehavior;

    document.documentElement.style.scrollBehavior = 'auto';
    document.body.style.scrollBehavior = 'auto';
    window.scrollTo(0, scrollTarget);

    window.requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = previousHtmlScrollBehavior;
      document.body.style.scrollBehavior = previousBodyScrollBehavior;
    });
    return;
  }

  window.scrollTo({
    top: scrollTarget,
    behavior: 'smooth',
  });
};

const clearHeroCarousel = () => {
  if (landingState.heroCarouselTimer) {
    window.clearInterval(landingState.heroCarouselTimer);
    landingState.heroCarouselTimer = null;
  }
};

const initializeHeroCarousel = () => {
  clearHeroCarousel();

  const carousel = document.querySelector('[data-hero-carousel]');

  if (!carousel) {
    return;
  }

  const slides = Array.from(carousel.querySelectorAll('[data-hero-slide]'));
  const dots = Array.from(carousel.querySelectorAll('[data-hero-dot]'));

  if (slides.length <= 1) {
    return;
  }

  const setActiveSlide = (nextIndex) => {
    landingState.heroCarouselIndex = (nextIndex + slides.length) % slides.length;

    slides.forEach((slide, index) => {
      const isActive = index === landingState.heroCarouselIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });

    dots.forEach((dot, index) => {
      const isActive = index === landingState.heroCarouselIndex;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-pressed', String(isActive));
    });
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const nextIndex = Number(dot.getAttribute('data-hero-dot')) || 0;
      setActiveSlide(nextIndex);
    });
  });

  const startAutoplay = () => {
    if (prefersReducedMotion()) {
      return;
    }

    landingState.heroCarouselTimer = window.setInterval(() => {
      setActiveSlide(landingState.heroCarouselIndex + 1);
    }, 4800);
  };

  carousel.addEventListener('mouseenter', clearHeroCarousel);
  carousel.addEventListener('mouseleave', startAutoplay);

  setActiveSlide(0);
  startAutoplay();
};

const bindNavigation = () => {
  const navbar = document.querySelector('.landing-nav');
  let navFrame = null;

  const updateNavState = () => {
    const navIntentPath = getActiveNavIntent();

    if (navIntentPath) {
      setActiveNavLink(navIntentPath);
      return;
    }

    const heroSection = document.getElementById('heroSection');
    const updateSection = document.getElementById('updateSection');
    const navAnchor = (navbar?.offsetHeight || 0) + 44;
    const heroBottom = heroSection
      ? heroSection.getBoundingClientRect().bottom
      : Number.POSITIVE_INFINITY;

    if (heroBottom > navAnchor) {
      setActiveNavLink(HOME_PATH);
      return;
    }

    if (updateSection && updateSection.getBoundingClientRect().top <= window.innerHeight * 0.65) {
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
  window.addEventListener('resize', requestNavRefresh, { passive: true });
  window.addEventListener('popstate', () => {
    scrollToSection(getRequestedLandingPath(), {
      pushHistory: false,
      immediate: true,
    });
  });

  updateNavState();
};

window.addEventListener('DOMContentLoaded', () => {
  if (typeof window.renderLanding === 'function') {
    window.renderLanding();
  }

  bindNavigation();

  // Footer toggle functionality
  const footerToggleBtn = document.getElementById('footerToggle');
  const footer = document.getElementById('landingFooter');
  if (footerToggleBtn && footer) {
    // Render footer content immediately
    if (typeof window.renderSharedFooter === 'function') {
      window.renderSharedFooter(footer);
    }

    footerToggleBtn.addEventListener('click', () => {
      const isHidden = footer.style.display === 'none';
      footer.style.display = isHidden ? 'block' : 'none';
      footerToggleBtn.classList.toggle('active', isHidden);

      if (isHidden) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
  }

  window.addEventListener(
    'resize',
    () => {
      // Do nothing, simplified hero
    },
    { passive: true },
  );

  const initRoute = resolveKnownLandingPath(window.location.pathname);
  if (initRoute && initRoute !== HOME_PATH) {
    scrollToSection(initRoute, {
      pushHistory: false,
      immediate: true,
    });
  }
});

document.addEventListener('app:language-changed', () => {
  const previousPath = getRequestedLandingPath();
  window.renderLanding();
  initializeHeroCarousel();
  setTimeout(() => {
    scrollToSection(previousPath, {
      pushHistory: false,
      immediate: true,
    });
  }, 50);
});
