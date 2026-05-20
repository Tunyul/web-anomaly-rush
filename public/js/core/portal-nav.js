const normalizeNavPath = (value) => {
  let path = String(value || '/').trim();
  if (!path || path === '/') return '/';
  // Remove .html extension for clean URL matching
  path = path.replace(/\.html$/, '');
  return path.replace(/\/+$/, '') || '/';
};

const resolveNavLabel = (key, fallback) => {
  if (typeof window.t === 'function') return window.t(key, fallback);
  if (typeof window.getBootstrapTranslation === 'function') {
    return window.getBootstrapTranslation(key, fallback);
  }
  return fallback;
};

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.landing-nav');
  if (!nav) return;

  nav.classList.add('portal-nav');

  const navLinks = nav.querySelector('.nav-links');
  const toggleButton = nav.querySelector('.mobile-menu-btn');
  const authLink = nav.querySelector('.nav-auth-link');
  let scrollFrame = null;

  const desktopMedia =
    typeof window.matchMedia === 'function' ? window.matchMedia('(min-width: 901px)') : null;

  const getCurrentScroll = () => {
    if (typeof window.__appLenis?.actualScroll === 'number') {
      return window.__appLenis.actualScroll;
    }
    return window.scrollY || window.pageYOffset || 0;
  };

  const setMenuOpen = (isOpen) => {
    if (!toggleButton || !navLinks) return;
    navLinks.classList.toggle('active', isOpen);
    toggleButton.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('nav-menu-open', isOpen);
  };

  const closeMenu = () => setMenuOpen(false);

  const updateScrollState = () => {
    nav.classList.toggle('is-scrolled', getCurrentScroll() > 18);
  };

  const requestScrollState = () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      scrollFrame = null;
      updateScrollState();
    });
  };

  const syncActiveLinks = () => {
    if (!navLinks) return;
    const currentPath = normalizeNavPath(window.location.pathname);

    navLinks.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) return;

      const targetPath = normalizeNavPath(new URL(href, window.location.origin).pathname);
      const navSection = link.getAttribute('data-nav-section');

      // Shared scroll container logic
      const scrollContainer = document.querySelector('.snap-container') || window;
      const containerRect =
        scrollContainer === window
          ? { top: 0, height: window.innerHeight }
          : scrollContainer.getBoundingClientRect();
      const containerHeight = containerRect.height;

      // Check for section navigation links on root path
      const isSectionLink = navSection && currentPath === '/';
      let isActive = false;

      if (isSectionLink) {
        const sectionId = `section-${navSection}`;
        const section = document.getElementById(sectionId);
        if (section) {
          const sectionRect = section.getBoundingClientRect();
          const relativeTop = sectionRect.top - containerRect.top;
          const relativeBottom = sectionRect.bottom - containerRect.top;

          // Consider active if section is mostly in view within the container
          isActive = relativeTop <= containerHeight / 2 && relativeBottom >= containerHeight / 2;
        }
      } else {
        // For non-hash links
        if (targetPath === '/') {
          // Home link: active at root path ONLY when Section 1 is mostly visible
          if (currentPath !== '/') {
            isActive = false;
          } else {
            const section1 = document.getElementById('section-1');
            if (section1) {
              const sectionRect = section1.getBoundingClientRect();
              const relativeTop = sectionRect.top - containerRect.top;
              const relativeBottom = sectionRect.bottom - containerRect.top;
              // Home active if Section 1 is mostly visible
              isActive =
                relativeTop <= containerHeight / 2 && relativeBottom >= containerHeight / 2;
            } else {
              isActive = true; // Fallback
            }
          }
        } else {
          // Other links (/topup, /help): only active if current path matches
          isActive = currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
        }
      }

      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const applyAuthLinkState = (user) => {
    if (!authLink) return;
    const hasUser = Boolean(user?.id);
    authLink.setAttribute('href', hasUser ? '/dashboard' : '/login');
    authLink.setAttribute('data-i18n', hasUser ? 'nav.dashboard' : 'nav.login');
    authLink.textContent = hasUser
      ? resolveNavLabel('nav.dashboard', 'Dashboard')
      : resolveNavLabel('nav.login', 'Masuk');
    syncActiveLinks();
  };

  const syncAuthLink = async () => {
    if (!authLink || !window.authSession) {
      syncActiveLinks();
      return;
    }

    let user = window.authSession.getUser?.() || null;
    if (
      !user &&
      window.authSession.hasSession?.() &&
      typeof window.authSession.restoreSession === 'function'
    ) {
      try {
        const session = await window.authSession.restoreSession();
        user = session?.user || null;
      } catch {
        user = null;
      }
    }
    applyAuthLinkState(user);
  };

  // Mobile menu handling
  if (toggleButton && navLinks) {
    setMenuOpen(false);

    toggleButton.addEventListener('click', () => {
      const isOpen = toggleButton.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    navLinks.querySelectorAll('a[href]').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    if (desktopMedia) {
      const handleDesktopChange = (event) => {
        if (event.matches) closeMenu();
      };
      if (typeof desktopMedia.addEventListener === 'function') {
        desktopMedia.addEventListener('change', handleDesktopChange);
      } else if (typeof desktopMedia.addListener === 'function') {
        desktopMedia.addListener(handleDesktopChange);
      }
    }
  }

  // Scroll handling
  const handleScroll = () => {
    requestScrollState();
    syncActiveLinks();
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // Also listen to snap-container scroll if it exists
  const snapContainer = document.querySelector('.snap-container');
  if (snapContainer) {
    snapContainer.addEventListener('scroll', handleScroll, { passive: true });
  }

  // Listen to help-page-scrollable container
  const helpScrollable = document.querySelector('.help-page-scrollable');
  const termsScrollable = document.querySelector('.terms-page-scrollable');
  const privacyScrollable = document.querySelector('.privacy-page-scrollable');
  const refundScrollable = document.querySelector('.refund-page-scrollable');
  const supportScrollable = document.querySelector('.support-page-scrollable');
  const blogScrollable = document.querySelector('.blog-page-scrollable');
  const topupScrollable = document.querySelector('.topup-page-scrollable');
  const dashboardScrollable = document.querySelector('.dashboard-page-scrollable');
  const scrollableContainer =
    helpScrollable ||
    termsScrollable ||
    privacyScrollable ||
    refundScrollable ||
    supportScrollable ||
    blogScrollable ||
    topupScrollable ||
    dashboardScrollable;

  if (scrollableContainer) {
    scrollableContainer.addEventListener('scroll', handleScroll, { passive: true });

    // Check overlap on scroll for ALL sections
    const checkOverlap = () => {
      let wrapperClass;
      if (scrollableContainer.classList.contains('support-page-scrollable')) {
        wrapperClass = '.support-content-wrapper';
      } else if (scrollableContainer.classList.contains('terms-page-scrollable')) {
        wrapperClass = '.terms-content-wrapper';
      } else if (scrollableContainer.classList.contains('privacy-page-scrollable')) {
        wrapperClass = '.privacy-content-wrapper';
      } else if (scrollableContainer.classList.contains('refund-page-scrollable')) {
        wrapperClass = '.refund-content-wrapper';
      } else if (scrollableContainer.classList.contains('blog-page-scrollable')) {
        wrapperClass = '.blog-content-wrapper';
      } else if (scrollableContainer.classList.contains('topup-page-scrollable')) {
        wrapperClass = '.topup-content-wrapper';
      } else if (scrollableContainer.classList.contains('dashboard-page-scrollable')) {
        wrapperClass = '.dashboard-content-wrapper';
      } else {
        wrapperClass = '.help-content-wrapper';
      }

      let sections;
      if (
        wrapperClass === '.help-content-wrapper' ||
        wrapperClass === '.support-content-wrapper' ||
        wrapperClass === '.terms-content-wrapper' ||
        wrapperClass === '.privacy-content-wrapper' ||
        wrapperClass === '.refund-content-wrapper' ||
        wrapperClass === '.blog-content-wrapper' ||
        wrapperClass === '.topup-content-wrapper' ||
        wrapperClass === '.dashboard-content-wrapper'
      ) {
        // Help, Support, Terms, Privacy, Refund, Blog, Topup & Dashboard pages: all sections (direct + nested)
        sections = document.querySelectorAll(`${wrapperClass} section`);
      } else {
        // Other pages: direct child sections
        sections = document.querySelectorAll(`${wrapperClass} > .container > section`);
      }
      if (!sections.length) return;

      const containerRect = scrollableContainer.getBoundingClientRect();
      const navbarHeight = 106;
      const bufferSpace = 20; // Jarak antara konten dan navbar

      sections.forEach((section) => {
        const sectionRect = section.getBoundingClientRect();
        // Calculate position relative to scroll container
        const relativeTop = sectionRect.top - containerRect.top;

        // If section is near the top (within navbar height + buffer)
        if (relativeTop < navbarHeight + bufferSpace && relativeTop + sectionRect.height > 0) {
          nav.classList.add('has-overlap');

          // Dynamic clip-path: clip the portion that goes behind navbar + buffer
          const clipAmount = Math.max(0, navbarHeight + bufferSpace - relativeTop);
          section.style.clipPath = `inset(${clipAmount}px 0 0 0)`;
        } else {
          section.style.clipPath = 'inset(0 0 0 0)';
        }
      });

      // Remove has-overlap if no section is currently clipped
      const isAnyClipped = Array.from(sections).some(
        (s) => s.style.clipPath && s.style.clipPath !== 'inset(0 0 0 0)',
      );
      if (!isAnyClipped) {
        nav.classList.remove('has-overlap');
      }
    };

    scrollableContainer.addEventListener('scroll', checkOverlap, { passive: true });
    // Initial check
    checkOverlap();
  }

  // Handle section navigation links (prevent URL hash change)
  if (navLinks) {
    navLinks.querySelectorAll('a[data-nav-section]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionNum = link.getAttribute('data-nav-section');

        // If not on home page, navigate to home root without hash
        if (window.location.pathname !== '/') {
          // Store target section in sessionStorage before navigating
          sessionStorage.setItem('navTargetSection', sectionNum);
          // Clear lastViewedSection to prevent conflict with restore logic
          sessionStorage.removeItem('lastViewedSection');
          window.location.href = '/';
          return;
        }

        // If already on home page, scroll to the specific section
        const sectionId = `section-${sectionNum}`;
        const section = document.getElementById(sectionId);
        const snapContainer = document.querySelector('.snap-container');

        if (section && snapContainer) {
          snapContainer.scrollTo({ top: section.offsetTop, behavior: 'smooth' });
        }
      });
    });
  }
  window.addEventListener('resize', requestScrollState, { passive: true });
  window.addEventListener('app:motion-scroll', requestScrollState);

  // Auth state handling
  window.addEventListener('auth:changed', () => {
    void syncAuthLink();
  });

  document.addEventListener('app:language-changed', () => {
    void syncAuthLink();
  });

  // Initialize
  updateScrollState();
  void syncAuthLink();

  // Highlight active sidebar link based on current page
  const highlightActiveSidebarLink = () => {
    const currentPath = window.location.pathname;
    const sidebarLinks = document.querySelectorAll('.sidebar-link');

    sidebarLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href && currentPath.includes(href.replace('.html', ''))) {
        link.classList.add('is-current');
      } else {
        link.classList.remove('is-current');
      }
    });
  };

  highlightActiveSidebarLink();
});
