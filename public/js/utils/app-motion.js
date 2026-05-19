(() => {
  const motionState = {
    lenis: null,
    lenisScrollUnsubscribe: null,
    resizeFrame: null,
    prefetchedDocuments: new Set(),
    navigationResetTimer: null,
    progressBarTimer: null,
    progressBarAdvanceTimer: null,
    progressBarHideTimer: null,
    progressBarElement: null,
  };

  const reducedMotionQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : { matches: false, addEventListener: () => {} };
  const prefersReducedMotion = () => Boolean(reducedMotionQuery.matches);
  window.prefersReducedMotion = window.prefersReducedMotion || prefersReducedMotion;
  const supportsDocumentPrefetch = (() => {
    const link = document.createElement('link');
    return typeof link.relList?.supports === 'function' && link.relList.supports('prefetch');
  })();

  const scheduleIdleTask = (callback, timeout = 1400) => {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(callback, { timeout });
      return;
    }

    window.setTimeout(callback, Math.min(timeout, 900));
  };

  const isLandingDeepLinkRoute = () => {
    const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
    return document.body.classList.contains('landing-page') && pathname !== '/';
  };

  const hasCustomScrollContainer = () => {
    return (
      document.querySelector('.help-page-scrollable') ||
      document.querySelector('.support-page-scrollable') ||
      document.querySelector('.terms-page-scrollable') ||
      document.querySelector('.privacy-page-scrollable') ||
      document.querySelector('.refund-page-scrollable') ||
      document.querySelector('.blog-page-scrollable') ||
      document.querySelector('.topup-page-scrollable') ||
      document.querySelector('.update-page-scrollable') ||
      document.querySelector('.dashboard-page-scrollable') ||
      document.querySelector('.snap-container')
    );
  };

  const canUseLenis = () =>
    typeof window.Lenis === 'function' &&
    !reducedMotionQuery.matches &&
    !isLandingDeepLinkRoute() &&
    !hasCustomScrollContainer();

  const canPrefetchDocuments = () => {
    const connection = navigator.connection;

    if (!supportsDocumentPrefetch) {
      return false;
    }

    if (!connection) {
      return true;
    }

    return !connection.saveData && connection.effectiveType !== 'slow-2g';
  };

  const ensureProgressBar = () => {
    if (motionState.progressBarElement) {
      return motionState.progressBarElement;
    }

    const progressBar = document.createElement('div');
    progressBar.className = 'route-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    progressBar.innerHTML = '<span class="route-progress-bar"></span>';
    document.body.appendChild(progressBar);
    motionState.progressBarElement = progressBar;

    return progressBar;
  };

  const clearProgressBarTimers = () => {
    ['progressBarTimer', 'progressBarAdvanceTimer', 'progressBarHideTimer'].forEach((timerKey) => {
      if (motionState[timerKey]) {
        window.clearTimeout(motionState[timerKey]);
        motionState[timerKey] = null;
      }
    });
  };

  const resetProgressBar = () => {
    clearProgressBarTimers();

    if (!motionState.progressBarElement) {
      return;
    }

    motionState.progressBarElement.classList.remove('is-visible', 'is-finishing');
    motionState.progressBarElement.style.setProperty('--route-progress-width', '0%');
  };

  const beginProgressBar = () => {
    clearProgressBarTimers();

    motionState.progressBarTimer = window.setTimeout(() => {
      const progressBar = ensureProgressBar();
      progressBar.classList.add('is-visible');
      progressBar.classList.remove('is-finishing');
      progressBar.style.setProperty('--route-progress-width', '18%');

      motionState.progressBarAdvanceTimer = window.setTimeout(() => {
        progressBar.style.setProperty('--route-progress-width', '62%');

        motionState.progressBarHideTimer = window.setTimeout(() => {
          progressBar.style.setProperty('--route-progress-width', '82%');
        }, 520);
      }, 70);
    }, 170);
  };

  const finishProgressBar = () => {
    clearProgressBarTimers();

    if (
      !motionState.progressBarElement ||
      !motionState.progressBarElement.classList.contains('is-visible')
    ) {
      resetProgressBar();
      return;
    }

    motionState.progressBarElement.classList.add('is-finishing');
    motionState.progressBarElement.style.setProperty('--route-progress-width', '100%');
    motionState.progressBarHideTimer = window.setTimeout(resetProgressBar, 220);
  };

  const destroyLenis = () => {
    if (motionState.lenisScrollUnsubscribe) {
      motionState.lenisScrollUnsubscribe();
      motionState.lenisScrollUnsubscribe = null;
    }

    if (motionState.lenis) {
      motionState.lenis.destroy();
      motionState.lenis = null;
    }

    window.__appLenis = null;
  };

  const initLenis = () => {
    if (!canUseLenis()) {
      destroyLenis();
      return;
    }

    // Disable Lenis for info pages with custom scroll containers
    const isInfoPage = document.body.classList.contains('info-page');
    const hasCustomScroll = document.querySelector(
      '.terms-page-scrollable, .privacy-page-scrollable, .refund-page-scrollable, .help-page-scrollable, .support-page-scrollable, .blog-page-scrollable, .topup-page-scrollable, .update-page-scrollable',
    );

    if (isInfoPage && hasCustomScroll) {
      destroyLenis();
      return;
    }

    if (motionState.lenis) {
      motionState.lenis.resize();
      return;
    }

    motionState.lenis = new window.Lenis({
      autoRaf: true,
      smoothWheel: true,
      syncTouch: false,
      lerp: 0.072,
      wheelMultiplier: 0.9,
      overscroll: false,
    });

    motionState.lenisScrollUnsubscribe = motionState.lenis.on('scroll', () => {
      window.dispatchEvent(new Event('app:motion-scroll'));
    });

    window.__appLenis = motionState.lenis;
  };

  const requestLenisResize = () => {
    if (motionState.resizeFrame) {
      return;
    }

    motionState.resizeFrame = window.requestAnimationFrame(() => {
      motionState.resizeFrame = null;
      initLenis();
    });
  };

  const supportsSmoothPageMotion = () =>
    !reducedMotionQuery.matches && typeof document.startViewTransition === 'function';

  const isModifiedNavigationEvent = (event) =>
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey;

  const resolveInternalUrl = (anchor) => {
    if (!(anchor instanceof HTMLAnchorElement)) {
      return null;
    }

    const rawHref = anchor.getAttribute('href');
    if (
      !rawHref ||
      rawHref === '#' ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('javascript:')
    ) {
      return null;
    }

    if (anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) {
      return null;
    }

    let url;
    try {
      url = new URL(anchor.href, window.location.href);
    } catch {
      return null;
    }

    if (url.origin !== window.location.origin || url.pathname.startsWith('/api/')) {
      return null;
    }

    return url;
  };

  const isCrossDocumentNavigation = (url) =>
    Boolean(url) &&
    (url.pathname !== window.location.pathname || url.search !== window.location.search);

  const getPrefetchKey = (url) => `${url.pathname}${url.search}`;

  const prefetchDocument = (anchor) => {
    if (!canPrefetchDocuments()) {
      return;
    }

    const url = resolveInternalUrl(anchor);

    if (!isCrossDocumentNavigation(url)) {
      return;
    }

    const key = getPrefetchKey(url);
    if (motionState.prefetchedDocuments.has(key)) {
      return;
    }

    const preload = document.createElement('link');
    preload.rel = 'prefetch';
    preload.as = 'document';
    preload.href = key;
    document.head.appendChild(preload);

    motionState.prefetchedDocuments.add(key);
  };

  const clearNavigationState = () => {
    document.body.classList.remove('is-route-changing');
    document.querySelectorAll('.is-pending-route').forEach((element) => {
      element.classList.remove('is-pending-route');
      element.removeAttribute('aria-busy');
    });

    if (motionState.navigationResetTimer) {
      window.clearTimeout(motionState.navigationResetTimer);
      motionState.navigationResetTimer = null;
    }

    finishProgressBar();
  };

  const markPendingNavigation = (anchor) => {
    clearNavigationState();
    document.body.classList.add('is-route-changing');
    anchor.classList.add('is-pending-route');
    anchor.setAttribute('aria-busy', 'true');
    motionState.navigationResetTimer = window.setTimeout(clearNavigationState, 1800);
    beginProgressBar();
  };

  const primeCriticalRoutes = () => {
    const selector = [
      '.landing-brand[href]',
      '.site-footer-brand[href]',
      '.nav-links > a[href]',
      '.hero-panel-link[href]',
      '.cta-actions a[href]',
      '.header-back[href]',
      '[data-hero-cta][href]',
      '.site-footer-links a[href]',
    ].join(', ');

    document.querySelectorAll(selector).forEach((anchor) => {
      prefetchDocument(anchor);
    });
  };

  const bindRoutePrefetch = () => {
    const warmLink = (event) => {
      const target = event.target;
      const anchor = target instanceof Element ? target.closest('a[href]') : null;

      if (anchor) {
        prefetchDocument(anchor);
      }
    };

    document.addEventListener('pointerenter', warmLink, true);
    document.addEventListener('focusin', warmLink, true);
    document.addEventListener('touchstart', warmLink, { passive: true, capture: true });
  };

  const bootLenisWhenReady = () => {
    window.requestAnimationFrame(() => {
      scheduleIdleTask(() => {
        initLenis();
      }, 900);
    });
  };

  const warmRoutesWhenReady = () => {
    scheduleIdleTask(primeCriticalRoutes);
  };

  const bindRouteTransitions = () => {
    document.addEventListener('click', (event) => {
      const target = event.target;
      const anchor = target instanceof Element ? target.closest('a[href]') : null;
      const url = resolveInternalUrl(anchor);

      if (!anchor || !isCrossDocumentNavigation(url) || isModifiedNavigationEvent(event)) {
        return;
      }

      prefetchDocument(anchor);
      markPendingNavigation(anchor);

      if (!supportsSmoothPageMotion()) {
        return;
      }

      document.documentElement.style.setProperty(
        '--page-transition-direction',
        url.pathname === '/' ? '-10px' : '10px',
      );
    });

    window.addEventListener('pageshow', clearNavigationState);
    window.addEventListener('pagehide', resetProgressBar);
  };

  reducedMotionQuery.addEventListener('change', initLenis);
  window.addEventListener('resize', requestLenisResize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!motionState.lenis) {
      return;
    }

    if (document.hidden) {
      motionState.lenis.stop();
      return;
    }

    motionState.lenis.start();
  });

  bindRouteTransitions();
  bindRoutePrefetch();

  if (document.readyState === 'complete') {
    bootLenisWhenReady();
    warmRoutesWhenReady();
    return;
  }

  window.addEventListener('load', bootLenisWhenReady, { once: true });
  window.addEventListener('load', warmRoutesWhenReady, { once: true });
})();
