const normalizeNavPath = (value) => {
  const path = String(value || '/').trim();

  if (!path || path === '/') {
    return '/';
  }

  return path.replace(/\/+$/, '') || '/';
};

const resolveNavLabel = (key, fallback) => {
  if (typeof window.t === 'function') {
    return window.t(key, fallback);
  }

  if (typeof window.getBootstrapTranslation === 'function') {
    return window.getBootstrapTranslation(key, fallback);
  }

  return fallback;
};

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.landing-nav');

  if (!nav) {
    return;
  }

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
    if (!toggleButton || !navLinks) {
      return;
    }

    navLinks.classList.toggle('active', isOpen);
    toggleButton.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('nav-menu-open', isOpen);
  };

  const closeMenu = () => setMenuOpen(false);

  const updateScrollState = () => {
    nav.classList.toggle('is-scrolled', getCurrentScroll() > 18);
  };

  const requestScrollState = () => {
    if (scrollFrame) {
      return;
    }

    scrollFrame = window.requestAnimationFrame(() => {
      scrollFrame = null;
      updateScrollState();
    });
  };

  const classifyLinks = () => {
    if (!navLinks) {
      return;
    }

    let secondaryStarted = false;

    navLinks.querySelectorAll('a[href]').forEach((link) => {
      link.classList.remove(
        'nav-link',
        'nav-link--primary',
        'nav-link--secondary',
        'nav-link--secondary-start',
        'nav-link--topup',
        'nav-link--account',
      );

      link.classList.add('nav-link');

      if (link === authLink) {
        link.classList.add('nav-link--account');
        return;
      }

      const path = normalizeNavPath(new URL(link.href, window.location.origin).pathname);

      if (path === '/' || path === '/update' || path === '/help') {
        link.classList.add('nav-link--primary');
        return;
      }

      if (path === '/topup') {
        link.classList.add('nav-link--primary', 'nav-link--topup');
        return;
      }

      link.classList.add('nav-link--secondary');

      if (!secondaryStarted) {
        link.classList.add('nav-link--secondary-start');
        secondaryStarted = true;
      }
    });
  };

  const syncActiveLinks = () => {
    if (!navLinks) {
      return;
    }

    const currentPath = normalizeNavPath(window.location.pathname);

    navLinks.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href');

      if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) {
        return;
      }

      const targetPath = normalizeNavPath(new URL(href, window.location.origin).pathname);
      const isActive =
        targetPath === '/'
          ? currentPath === '/'
          : currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);

      link.classList.toggle('active', isActive);

      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const applyAuthLinkState = (user) => {
    if (!authLink) {
      return;
    }

    const hasUser = Boolean(user?.id);
    authLink.setAttribute('href', hasUser ? '/dashboard' : '/login');
    authLink.setAttribute('data-i18n', hasUser ? 'nav.dashboard' : 'nav.login');
    authLink.textContent = hasUser
      ? resolveNavLabel('nav.dashboard', 'Dashboard')
      : resolveNavLabel('nav.login', 'Masuk');

    classifyLinks();
    syncActiveLinks();
  };

  const syncAuthLink = async () => {
    if (!authLink || !window.authSession) {
      classifyLinks();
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
      if (!nav.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });

    if (desktopMedia) {
      const handleDesktopChange = (event) => {
        if (event.matches) {
          closeMenu();
        }
      };

      if (typeof desktopMedia.addEventListener === 'function') {
        desktopMedia.addEventListener('change', handleDesktopChange);
      } else if (typeof desktopMedia.addListener === 'function') {
        desktopMedia.addListener(handleDesktopChange);
      }
    }
  }

  window.addEventListener('scroll', requestScrollState, { passive: true });
  window.addEventListener('resize', requestScrollState, { passive: true });
  window.addEventListener('app:motion-scroll', requestScrollState);

  window.addEventListener('auth:changed', () => {
    void syncAuthLink();
  });

  document.addEventListener('app:language-changed', () => {
    void syncAuthLink();
  });

  updateScrollState();
  void syncAuthLink();
});
