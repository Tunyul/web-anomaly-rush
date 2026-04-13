// Simple infinite horizontal parallax for hero hills
// Pure vanilla JS, no external dependencies, smooth 60fps

const PARALLAX_STATE_KEY = '__anomalyHeroParallax';

const getParallaxState = () => {
  if (!window[PARALLAX_STATE_KEY]) {
    window[PARALLAX_STATE_KEY] = {
      animationId: null,
      startTime: null,
      tiles: [],
      tileWidth: 0,
      totalWidth: 0,
      isRunning: false,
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
  state.isRunning = false;
  state.tiles = [];
  state.tileWidth = 0;
  state.totalWidth = 0;
};

const animateInfiniteScroll = (timestamp) => {
  const state = getParallaxState();

  if (!state.isRunning || !state.tiles.length) {
    return;
  }

  if (!state.startTime) {
    state.startTime = timestamp;
  }

  // Calculate speed: pixels per millisecond
  const speed = state.totalWidth / 32000; // 32s loop
  const elapsed = timestamp - state.startTime;
  const totalOffset = -(elapsed * speed);

  // Apply transform to all tiles with wrap-around logic (Diagonal: Top-Right to Bottom-Left)
  state.tiles.forEach((tile, index) => {
    const baseX = index * state.tileWidth;
    let x = baseX + totalOffset;

    // Diagonal movement: y moves at half the speed of x for a gentle slope
    let y = totalOffset * 0.5;

    // Wrap tile when it goes off-screen to the left
    while (x < -state.tileWidth) {
      x += state.totalWidth;
    }

    // Wrap tile vertically as well
    const tileHeight = tile.getBoundingClientRect().height || state.tileWidth;
    while (y < -tileHeight) {
      y += tileHeight * state.tiles.length;
    }

    tile.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });

  state.animationId = requestAnimationFrame(animateInfiniteScroll);
};

export const initParallax = () => {
  const heroShell = document.querySelector('.hero-shell');
  const parallaxContainer = heroShell?.querySelector('.hero-parallax-container');

  if (!heroShell || !parallaxContainer) {
    console.warn('[Parallax] Required elements not found');
    return;
  }

  // Check for reduced motion preference
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    console.warn('[Parallax] Reduced motion preference detected, skipping animation');
    return;
  }

  const layers = Array.from(parallaxContainer.querySelectorAll('.hero-bg-layer'));

  layers.forEach((layer) => {
    const tiles = Array.from(layer.querySelectorAll('.hero-bg-tile'));
    if (tiles.length < 2) return;

    const speedMultiplier = parseFloat(layer.dataset.speed) || 0.5;

    // Wait for first tile to load to get dimensions
    const initLayer = () => {
      const firstTile = tiles[0];
      const tileWidth = firstTile.getBoundingClientRect().width;

      if (!tileWidth) {
        setTimeout(initLayer, 100);
        return;
      }

      const state = getParallaxState();
      // Note: For multi-layer, we might need a more complex state management
      // For now, we'll just animate each layer independently or use a shared loop

      tiles.forEach((tile, index) => {
        tile.style.position = 'absolute';
        tile.style.left = '0';
        tile.style.bottom = '0';
      });

      // Start animation for this specific layer
      let startTime = null;
      const animateLayer = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;

        // Base speed calculation
        const baseSpeed = tileWidth / 32000;
        const totalOffset = -(elapsed * baseSpeed * speedMultiplier * 5); // Multiplier for visibility

        tiles.forEach((tile, index) => {
          const baseX = index * tileWidth;
          let x = baseX + totalOffset;
          let y = totalOffset * 0.5;

          // Wrap X
          while (x < -tileWidth) x += tileWidth * tiles.length;

          // Wrap Y
          const tileHeight = tile.getBoundingClientRect().height || tileWidth;
          while (y < -tileHeight) y += tileHeight * tiles.length;

          tile.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });

        requestAnimationFrame(animateLayer);
      };

      requestAnimationFrame(animateLayer);
    };

    const firstTile = tiles[0];
    if (firstTile.complete && firstTile.naturalWidth > 0) {
      initLayer();
    } else {
      firstTile.addEventListener('load', initLayer, { once: true });
    }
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

// Expose to window for static JS files
window.initHeroParallax = initParallax;
window.initHeroMcAnimation = initMcAnimation;
