// Diagonal parallax for the landing hero using a single GPU-friendly loop.
// Motion direction: top-right to bottom-left.

const PARALLAX_STATE_KEY = '__anomalyHeroParallax';
const LOOP_DURATION_MS = 32000;
const MAX_VERTICAL_TRAVEL_RATIO = 0.08;
const HORIZONTAL_DIRECTION = -1;
const VERTICAL_DIRECTION = 1;

const getParallaxState = () => {
  if (!window[PARALLAX_STATE_KEY]) {
    window[PARALLAX_STATE_KEY] = {
      animationId: null,
      startTime: null,
      tiles: [],
      tileWidth: 0,
      totalWidth: 0,
      isRunning: false,
      reducedMotion: false,
      resizeObserver: null,
      shell: null,
      container: null,
      verticalTravel: 0,
      speedMultiplier: 1,
    };
  }
  return window[PARALLAX_STATE_KEY];
};

const cleanupParallax = () => {
  const state = getParallaxState();
  if (state.animationId) {
    cancelAnimationFrame(state.animationId);
    state.animationId = null;
  }
  if (state.resizeObserver) {
    state.resizeObserver.disconnect();
    state.resizeObserver = null;
  }
  state.isRunning = false;
  state.tiles = [];
  state.tileWidth = 0;
  state.totalWidth = 0;
  state.container = null;
  state.shell = null;
  state.verticalTravel = 0;
  state.speedMultiplier = 1;
};

const getWrappedOffset = (value, size) => {
  if (!size) {
    return 0;
  }

  const wrapped = value % size;
  return wrapped < 0 ? wrapped + size : wrapped;
};

const measureVerticalTravel = (shell, layer) => {
  if (!shell || !layer) {
    return 0;
  }

  const shellRect = shell.getBoundingClientRect();
  const layerRect = layer.getBoundingClientRect();
  const topOverscan = Math.max(0, shellRect.top - layerRect.top);
  const cappedTravel = shellRect.height * MAX_VERTICAL_TRAVEL_RATIO;

  return Math.min(topOverscan, cappedTravel);
};

const animateInfiniteScroll = (timestamp) => {
  const state = getParallaxState();

  if (!state.isRunning || !state.tiles.length || state.totalWidth <= 0) {
    return;
  }

  if (!state.startTime) {
    state.startTime = timestamp;
  }

  const elapsed = timestamp - state.startTime;
  const baseSpeed = state.totalWidth / LOOP_DURATION_MS;
  const travelX = elapsed * baseSpeed * state.speedMultiplier;
  const wrappedX = getWrappedOffset(travelX, state.totalWidth);
  const xOffset = wrappedX * HORIZONTAL_DIRECTION;
  const loopProgress = wrappedX / state.totalWidth;
  const yOffset = state.verticalTravel * loopProgress * VERTICAL_DIRECTION;

  state.tiles.forEach((tile, index) => {
    let x = index * state.tileWidth + xOffset;

    while (x < -state.tileWidth) {
      x += state.totalWidth;
    }

    tile.style.transform = `translate3d(${x}px, ${yOffset}px, 0)`;
  });

  state.animationId = requestAnimationFrame(animateInfiniteScroll);
};

const observeContainerResize = (state) => {
  if (!state.shell || !state.container) {
    return;
  }

  state.resizeObserver = new ResizeObserver(() => {
    const shellWidth = state.shell.getBoundingClientRect().width;
    if (!shellWidth) {
      return;
    }

    state.tileWidth = shellWidth;
    state.totalWidth = shellWidth * state.tiles.length;
    state.verticalTravel = measureVerticalTravel(state.shell, state.container);
    state.tiles.forEach((tile) => {
      tile.style.width = `${shellWidth}px`;
    });
  });

  state.resizeObserver.observe(state.shell);
};

export const initParallax = () => {
  const heroShell = document.querySelector('.hero-shell');
  const parallaxContainer = heroShell?.querySelector('.hero-parallax-container');

  if (!heroShell || !parallaxContainer) {
    console.warn('[Parallax] Required elements not found');
    return;
  }

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  if (prefersReducedMotion?.matches) {
    console.warn('[Parallax] Reduced motion preference detected, skipping animation');
    getParallaxState().reducedMotion = true;
    return;
  }

  const layer = parallaxContainer.querySelector('.hero-bg-layer');
  const tiles = Array.from(layer?.querySelectorAll('.hero-bg-tile') || []);
  const firstTile = tiles[0];

  if (!layer || !firstTile || tiles.length < 2) {
    console.warn('[Parallax] Required layer elements not found');
    return;
  }

  const speedMultiplier = parseFloat(layer.dataset.speed) || 1;

  const initLayer = () => {
    const shellWidth = heroShell.getBoundingClientRect().width || firstTile.offsetWidth || 1920;

    if (shellWidth <= 0) {
      setTimeout(initLayer, 100);
      return;
    }

    cleanupParallax();

    const state = getParallaxState();
    tiles.forEach((tile) => {
      tile.style.position = 'absolute';
      tile.style.left = '0';
      tile.style.top = '0';
      tile.style.width = `${shellWidth}px`;
      tile.style.height = '100%';
      tile.style.backgroundSize = 'cover';
      tile.style.backgroundPosition = 'center';
      tile.style.transformStyle = 'preserve-3d';
      tile.style.willChange = 'transform';
    });

    state.tileWidth = shellWidth;
    state.totalWidth = shellWidth * tiles.length;
    state.tiles = [...tiles];
    state.shell = heroShell;
    state.container = layer;
    state.verticalTravel = measureVerticalTravel(heroShell, layer);
    state.speedMultiplier = speedMultiplier;
    state.isRunning = true;
    state.startTime = null;

    observeContainerResize(state);
    state.animationId = requestAnimationFrame(animateInfiniteScroll);
  };

  if (document.readyState === 'complete' || (firstTile.complete && firstTile.naturalWidth > 0)) {
    initLayer();
    return;
  }

  firstTile.addEventListener('load', initLayer, { once: true });
  setTimeout(initLayer, 500);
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

  // Preload images
  frames.forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  let currentFrame = 0;
  let lastUpdateTime = 0;
  const frameDuration = 100; // 10 FPS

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

window.initHeroParallax = initParallax;
window.initHeroMcAnimation = initMcAnimation;
window.cleanupParallax = cleanupParallax;
