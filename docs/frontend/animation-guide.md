# Frontend Animation Guide - Anomaly Rush

This document provides guidelines and technical details for implementing animations in the Anomaly Rush web portal, specifically focusing on the hero section parallax and character animations.

## 1. Core Animation Stack

The project uses a combination of CSS and GSAP (GreenSock Animation Platform) for high-performance, smooth animations.

### Libraries Used:

- **GSAP (Core)**: Used for complex, timed, and looped animations.
- **GSAP ScrollTrigger**: Used for animations that react to the user's scroll position.
- **Lenis**: Used for smooth scrolling across the entire page.

## 2. Hero Parallax Implementation

The hero section uses a multi-layered parallax background to create a sense of depth.

### Layer Structure:

The layers are rendered in `public/js/landing-renderer.js` within the `.hero-parallax-container`:

1. `.hero-bg-sky` (Static/Slowest)
2. `.hero-bg-mountains` (Slow)
3. `.hero-bg-hills-1` (Medium)
4. `.hero-bg-hills-2` (Fastest)

### Technical Implementation:

The animation is handled by the `initParallax()` function in `public/js/landing-renderer.js`.

**Logic**:

- It uses `gsap.to()` to animate the `backgroundPositionX` from `0` to `-100%`.
- `ease: 'none'` is used to ensure a constant, linear speed.
- `repeat: -1` creates an infinite loop.

**Configuration Table**:
| Layer | Selector | Speed (Duration) | Z-Index | Note |
| :--- | :--- | :--- | :--- | :--- |
| Mountains | `.hero-bg-mountains` | 80s | 3 | Furthest background |
| Hills 1 | `.hero-bg-hills-1` | 15s | 4 | Mid-ground, smaller size (60%) |
| Hills 2 | `.hero-bg-hills-2` | 8s | 5 | Foreground, full size (100%) |

## 3. Character Animation (MC)

The Main Character (MC) animation is a sprite-based frame cycle.

**Implementation**:

- Located in `initMcAnimation()` in `public/js/landing-renderer.js`.
- Cycles through 8 frames (`izan_run0000.png` to `izan_run0007.png`).
- Uses `setInterval` (100ms) to update the `backgroundImage`.

## 4. Guidelines for Future AI Agents

When adding or modifying animations:

1. **Performance First**:
   - Always use `transform` or `background-position` for movement.
   - Avoid animating properties that cause layout reflow (e.g., `width`, `height`, `top`, `left`).
   - Use `will-change: transform` in CSS for elements with heavy animations.

2. **Consistency**:
   - Maintain the "Cartoonish Premium" feel: chunky, bouncy, and high-contrast.
   - Use `ease-in-out` for organic movements and `none` for infinite loops.

3. **Cache Management**:
   - When updating CSS/JS files, remember to increment the version query string in `public/index.html` (e.g., `landing.css?v=1.2`) to force browser updates.

4. **Debugging**:
   - Use the **Chrome DevTools MCP** to test animation durations in real-time before committing code.
