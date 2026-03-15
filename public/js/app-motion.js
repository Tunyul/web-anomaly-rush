(() => {
    const motionState = {
        lenis: null,
        resizeFrame: null
    };

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const canUseLenis = () =>
        typeof window.Lenis === 'function' && !reducedMotionQuery.matches;

    const destroyLenis = () => {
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

        if (motionState.lenis) {
            motionState.lenis.resize();
            return;
        }

        motionState.lenis = new window.Lenis({
            autoRaf: true,
            smoothWheel: true,
            syncTouch: false,
            lerp: 0.08,
            wheelMultiplier: 0.95,
            overscroll: true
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

    initLenis();
})();
