document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.landing-nav');
  const mobileButton = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  let navFrame = null;
  let lastFocusedElement = null; // To store focus before opening menu
  const isI18nReady = () => typeof i18next !== 'undefined' && i18next.isInitialized;
  const sharedNavConfig = [
    { href: '/', key: 'nav.home', label: { id: 'Home', en: 'Home' } },
    { href: '/update', key: 'nav.updates', label: { id: 'Update', en: 'Updates' } },
    {
      href: '/topup',
      key: 'nav.topup',
      label: { id: 'Top Up', en: 'Top Up' },
      className: 'highlight',
    },
    { href: '/help', key: 'nav.help', label: { id: 'Help', en: 'Help' } },
    {
      href: '/login',
      key: 'nav.login',
      label: { id: 'Masuk', en: 'Login' },
      className: 'nav-auth-link',
    },
  ];

  const getScrollY = () => {
    const lenis = window.__appLenis;

    if (lenis && Number.isFinite(lenis.animatedScroll)) {
      return lenis.animatedScroll;
    }

    return window.scrollY || window.pageYOffset || 0;
  };

  const resolveThresholdState = (isActive, value, enterAt, leaveAt) =>
    isActive ? value >= leaveAt : value >= enterAt;

  const resolveBootstrapLabel = (key, fallback) => {
    if (typeof window.getBootstrapTranslation === 'function') {
      return window.getBootstrapTranslation(key, fallback);
    }

    if (fallback && typeof fallback === 'object') {
      const language =
        typeof window.resolvePreferredLanguage === 'function'
          ? window.resolvePreferredLanguage()
          : 'en';
      return fallback[language] || fallback.en || fallback.id || '';
    }

    return fallback || '';
  };

  const createNavAnchor = ({ href, key, label, className = '' }) => {
    const link = document.createElement('a');
    link.href = href;
    link.setAttribute('data-i18n', key);
    link.textContent = resolveBootstrapLabel(key, label);

    if (className) {
      link.className = className;
    }

    return link;
  };

  const syncNavAnchor = (link, config) => {
    if (!link || !config) {
      return;
    }

    link.href = config.href;
    link.setAttribute('data-i18n', config.key);
    link.className = config.className || '';
    link.textContent = resolveBootstrapLabel(config.key, config.label);
  };

  const hydrateSharedNav = () => {
    if (!navLinks) {
      return null;
    }

    const languageSelector = navLinks.querySelector('.language-selector');
    const existingLinks = Array.from(navLinks.children).filter((child) => child.matches('a[href]'));
    const hasExpectedShape =
      existingLinks.length === sharedNavConfig.length &&
      existingLinks.every(
        (link, index) => link.getAttribute('href') === sharedNavConfig[index].href,
      );

    if (hasExpectedShape) {
      existingLinks.forEach((link, index) => {
        syncNavAnchor(link, sharedNavConfig[index]);
      });
    } else {
      existingLinks.forEach((link) => link.remove());
      sharedNavConfig.forEach((config) => {
        const link = createNavAnchor(config);
        if (languageSelector) {
          navLinks.insertBefore(link, languageSelector);
          return;
        }

        navLinks.appendChild(link);
      });
    }

    return navLinks.querySelector('.nav-auth-link');
  };

  const authLink = hydrateSharedNav();

  const setActiveLink = (link, active) => {
    if (!link) {
      return;
    }

    link.classList.toggle('active', active);

    if (active) {
      link.setAttribute('aria-current', 'page');
      return;
    }

    link.removeAttribute('aria-current');
  };

  const syncAuthLink = () => {
    const user = window.authSession.getUser();

    if (!authLink) {
      return;
    }

    if (user) {
      authLink.href = '/dashboard';
      authLink.setAttribute('data-i18n', 'nav.dashboard');
      if (!isI18nReady()) {
        authLink.textContent = resolveBootstrapLabel('nav.dashboard', {
          id: 'Dashboard',
          en: 'Dashboard',
        });
      }
    } else {
      authLink.href = '/login';
      authLink.setAttribute('data-i18n', 'nav.login');
      if (!isI18nReady()) {
        authLink.textContent = resolveBootstrapLabel('nav.login', {
          id: 'Masuk',
          en: 'Login',
        });
      }
    }

    if (document.body.classList.contains('landing-page')) {
      if (window.updateTranslations) {
        window.updateTranslations();
      }
      return;
    }

    const homeLink = navLinks.querySelector('a[href="/"]');
    const updatesLink = navLinks.querySelector('a[href="/update"]');
    const topupLink = navLinks.querySelector('a[href="/topup"]');
    const helpLink = navLinks.querySelector('a[href="/help"]');
    const authIsActive =
      (currentPath === '/dashboard' && user) || (currentPath === '/login' && !user);
    const helpPaths = ['/help', '/support', '/terms', '/privacy', '/refund'];
    const updatePaths = ['/update', '/jalur', '/anomali', '/sorotan'];

    setActiveLink(homeLink, currentPath === '/');
    setActiveLink(updatesLink, updatePaths.includes(currentPath));
    setActiveLink(topupLink, currentPath === '/topup');
    setActiveLink(helpLink, helpPaths.includes(currentPath));
    setActiveLink(authLink, authIsActive);

    if (window.updateTranslations) {
      window.updateTranslations();
    }
  };

  const setMenuOpen = (isOpen) => {
    if (!navbar || !mobileButton || !navLinks) {
      return;
    }

    navLinks.classList.toggle('active', isOpen);
    navbar.classList.toggle('menu-open', isOpen);
    document.body.classList.toggle('nav-menu-open', isOpen);
    mobileButton.setAttribute('aria-expanded', String(isOpen));
    mobileButton.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  };

  const getFocusableElements = (container) => {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement);
  };

  const trapFocus = (event) => {
    const { key } = event;

    if (key !== 'Tab') {
      return;
    }

    const focusableElements = getFocusableElements(navLinks);
    if (focusableElements.length === 0) {
      return;
    }

    const firstFocusableElement = focusableElements[0];
    const lastFocusableElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstFocusableElement) {
        lastFocusableElement.focus();
        event.preventDefault();
      }
    } else {
      // Tab
      if (document.activeElement === lastFocusableElement) {
        firstFocusableElement.focus();
        event.preventDefault();
      }
    }
  };

  const closeMobileMenu = () => {
    setMenuOpen(false);
    if (lastFocusedElement) {
      lastFocusedElement.focus(); // Restore focus to the element that opened the menu
      lastFocusedElement = null;
    }
  };

  const updateNavState = () => {
    if (!navbar) {
      return;
    }

    const scrollY = getScrollY();
    const isLandingPage = document.body.classList.contains('landing-page');
    const scrolledEnter = isLandingPage ? 88 : 24;
    const scrolledLeave = isLandingPage ? 52 : 10;
    const compactEnter = isLandingPage ? 240 : 92;
    const compactLeave = isLandingPage ? 168 : 54;
    const isScrolled = resolveThresholdState(
      navbar.classList.contains('scrolled'),
      scrollY,
      scrolledEnter,
      scrolledLeave,
    );
    const isCompact = resolveThresholdState(
      navbar.classList.contains('compact'),
      scrollY,
      compactEnter,
      compactLeave,
    );

    navbar.classList.toggle('scrolled', isScrolled);
    navbar.classList.toggle('compact', isCompact);
  };

  const requestNavRefresh = () => {
    if (navFrame) {
      return;
    }

    navFrame = window.requestAnimationFrame(() => {
      navFrame = null;
      updateNavState();
    });
  };

  syncAuthLink();
  window.authSession.restoreSession().finally(syncAuthLink);
  updateNavState();
  window.addEventListener('scroll', requestNavRefresh, { passive: true });
  window.addEventListener('app:motion-scroll', requestNavRefresh, { passive: true });
  window.addEventListener('resize', requestNavRefresh, { passive: true });
  window.addEventListener('pageshow', () => {
    requestNavRefresh();
    syncAuthLink();
  });
  window.addEventListener('auth:changed', syncAuthLink);

  if (mobileButton && navLinks && navbar) {
    mobileButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpening = !navLinks.classList.contains('active');
      setMenuOpen(isOpening);
      if (isOpening) {
        lastFocusedElement = document.activeElement; // Save currently focused element
        // Move focus inside the menu for accessibility
        setTimeout(() => {
          const firstFocusable = getFocusableElements(navLinks)[0];
          firstFocusable?.focus();
        }, 0); // Use setTimeout to ensure DOM is ready
        navLinks.addEventListener('keydown', trapFocus);
      } else {
        navLinks.removeEventListener('keydown', trapFocus);
      }
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (event) => {
      if (!navbar.contains(event.target)) {
        closeMobileMenu();
        // Focus restoration handled in closeMobileMenu itself
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
        // Focus restoration handled in closeMobileMenu itself
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) {
        closeMobileMenu();
        // Focus restoration handled in closeMobileMenu itself
      }

      requestNavRefresh();
    });
  }
});
