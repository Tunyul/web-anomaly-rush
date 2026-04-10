import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PARALLAX_STATE_KEY = '__anomalyHeroParallax';

const getParallaxState = () => {
  if (!window[PARALLAX_STATE_KEY]) {
    window[PARALLAX_STATE_KEY] = {
      animations: [],
      resizeObserver: null,
      reinitFrame: 0,
    };
  }

  return window[PARALLAX_STATE_KEY];
};

const cleanupParallax = () => {
  const state = getParallaxState();

  state.animations.forEach((animation) => {
    if (animation && typeof animation.kill === 'function') {
      animation.kill();
    }
  });

  state.animations = [];

  if (state.resizeObserver) {
    state.resizeObserver.disconnect();
    state.resizeObserver = null;
  }

  if (state.reinitFrame) {
    cancelAnimationFrame(state.reinitFrame);
    state.reinitFrame = 0;
  }
};

const scheduleReinit = () => {
  const state = getParallaxState();

  if (state.reinitFrame) {
    return;
  }

  state.reinitFrame = requestAnimationFrame(() => {
    state.reinitFrame = 0;
    window.initHeroParallax?.();
  });
};

const layoutLayerTiles = (layerElement) => {
  const tiles = Array.from(layerElement.querySelectorAll('.hero-bg-tile'));

  if (!tiles.length) {
    return null;
  }

  const tileWidth = tiles[0].getBoundingClientRect().width;

  if (!tileWidth) {
    tiles.forEach((tile) => {
      if (!tile.complete) {
        tile.addEventListener('load', scheduleReinit, { once: true });
      }
    });

    return null;
  }

  tiles.forEach((tile, index) => {
    gsap.set(tile, {
      x: index * tileWidth,
      y: 0,
      force3D: true,
      willChange: 'transform',
    });
  });

  return {
    tileWidth,
    tiles,
  };
};

export const initParallax = () => {
  const heroShell = document.querySelector('.hero-shell');
  const parallaxContainer = heroShell?.querySelector('.hero-parallax-container');
  const state = getParallaxState();

  cleanupParallax();

  if (!heroShell || !parallaxContainer) {
    return;
  }

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const layers = [
    { selector: '.hero-bg-sky', loopDuration: 128, scrollLag: 0 },
    { selector: '.hero-bg-mountain-4', loopDuration: 96, scrollLag: 2 },
    { selector: '.hero-bg-mountain-3', loopDuration: 82, scrollLag: 4 },
    { selector: '.hero-bg-mountain-2', loopDuration: 68, scrollLag: 6 },
    { selector: '.hero-bg-mountain-1', loopDuration: 56, scrollLag: 9 },
    { selector: '.hero-bg-hills-2', loopDuration: 40, scrollLag: 13 },
    { selector: '.hero-bg-hills-1', loopDuration: 28, scrollLag: 18 },
  ];

  layers.forEach((layer) => {
    const element = parallaxContainer.querySelector(layer.selector);

    if (!element) {
      return;
    }

    const layerLayout = layoutLayerTiles(element);

    gsap.set(element, {
      yPercent: 0,
      willChange: 'transform',
    });

    if (!layerLayout || prefersReducedMotion) {
      return;
    }

    const { tileWidth, tiles } = layerLayout;
    const wrapX = gsap.utils.wrap(-tileWidth, tileWidth * (tiles.length - 1));

    state.animations.push(
      gsap.to(tiles, {
        x: `-=${tileWidth * tiles.length}`,
        duration: layer.loopDuration * tiles.length,
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: (value) => `${wrapX(parseFloat(value))}px`,
        },
        force3D: true,
      }),
    );

    state.animations.push(
      gsap.to(element, {
        yPercent: layer.scrollLag,
        ease: 'none',
        overwrite: 'auto',
        scrollTrigger: {
          trigger: heroShell,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      }),
    );
  });

  if (window.ResizeObserver) {
    state.resizeObserver = new ResizeObserver(() => {
      scheduleReinit();
    });
    state.resizeObserver.observe(heroShell);
  }

  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
};

export const initMcAnimation = () => {
  const mcElement = document.getElementById('heroMcAnimation');
  if (!mcElement) return;

  const frames = [
    '/assets/characters/run/izan_run0000.png',
    '/assets/characters/run/izan_run0001.png',
    '/assets/characters/run/izan_run0002.png',
    '/assets/characters/run/izan_run0003.png',
    '/assets/characters/run/izan_run0004.png',
    '/assets/characters/run/izan_run0005.png',
    '/assets/characters/run/izan_run0006.png',
    '/assets/characters/run/izan_run0007.png',
  ];

  // Preload images to prevent flickering
  frames.forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  let currentFrame = 0;
  let lastUpdateTime = 0;
  const frameDuration = 100; // ms

  const animate = (time) => {
    if (!lastUpdateTime) lastUpdateTime = time;
    const deltaTime = time - lastUpdateTime;

    if (deltaTime >= frameDuration) {
      mcElement.style.backgroundImage = `url('${frames[currentFrame]}')`;
      currentFrame = (currentFrame + 1) % frames.length;
      lastUpdateTime = time;
    }

    requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);
};

// Expose to window for static JS files
window.initHeroParallax = initParallax;
window.initHeroMcAnimation = initMcAnimation;
