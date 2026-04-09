import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const initParallax = () => {
  const layers = [
    { selector: '.hero-bg-mountain-1', speed: 25 },
    { selector: '.hero-bg-mountain-2', speed: 20 },
    { selector: '.hero-bg-mountain-3', speed: 15 },
    { selector: '.hero-bg-mountain-4', speed: 12 },
    { selector: '.hero-bg-hills-2', speed: 30 },
    { selector: '.hero-bg-hills-1', speed: 20 },
    { selector: '.hero-bg-sky', speed: 80 },
  ];

  layers.forEach((layer) => {
    gsap.set(layer.selector, { backgroundPositionX: '0%' });
    gsap.to(layer.selector, {
      backgroundPositionX: '-100%',
      duration: layer.speed,
      ease: 'none',
      repeat: -1,
      force3D: true,
    });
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
