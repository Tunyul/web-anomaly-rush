document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.snap-container');
  const nextBtn = document.getElementById('snapNextBtn');
  const prevBtn = document.getElementById('snapPrevBtn');
  const sections = document.querySelectorAll('.snap-section');
  const sectionHeight = window.innerHeight;
  const totalSections = sections.length;

  // Restore last viewed section from sessionStorage
  const restoreSection = () => {
    const savedSection = sessionStorage.getItem('lastViewedSection');
    if (savedSection && container) {
      const sectionIndex = parseInt(savedSection, 10);
      if (sectionIndex > 1 && sectionIndex <= totalSections) {
        container.scrollTo({
          top: (sectionIndex - 1) * sectionHeight,
          behavior: 'auto', // Instant scroll on page load
        });
        // Update active state immediately
        setTimeout(() => {
          updateButtons();
          updateActiveSection();
        }, 50);
      }
    }
  };

  const scrollToSection = (direction) => {
    if (!container) return;
    const currentScroll = container.scrollTop;
    const currentSection = Math.round(currentScroll / sectionHeight) + 1;
    const targetScroll =
      direction === 'next' ? currentScroll + sectionHeight : currentScroll - sectionHeight;

    // If scrolling up from Section 4, hide footer
    const footer = document.querySelector('.landing-footer');
    if (direction === 'prev' && currentSection === 4 && footer) {
      footer.classList.remove('footer-active');
    }

    performScroll(targetScroll);
  };

  const performScroll = (targetScroll) => {
    // Custom smooth scroll with easing
    const duration = 400;
    const startTime = performance.now();
    const startScroll = container.scrollTop;
    const distance = targetScroll - startScroll;

    const easeInOutCubic = (t) => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animateScroll = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOutCubic(progress);

      container.scrollTop = startScroll + distance * easedProgress;

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  };

  // Update button visibility with animation
  const updateButtons = () => {
    if (!container) return;
    const currentSection = Math.round(container.scrollTop / sectionHeight) + 1;

    // Toggle Prev button
    if (prevBtn) {
      if (currentSection === 1) {
        if (prevBtn.style.display !== 'none') {
          prevBtn.style.display = 'none';
        }
      } else {
        prevBtn.style.display = 'flex';
        triggerAnimation(prevBtn);
      }
    }

    // Toggle Next button
    if (nextBtn) {
      if (currentSection === totalSections) {
        if (nextBtn.style.display !== 'none') {
          nextBtn.style.display = 'none';
        }
      } else {
        nextBtn.style.display = 'flex';
        triggerAnimation(nextBtn);
      }
    }
  };

  const triggerAnimation = (btn) => {
    btn.classList.remove('animate-in', 'pulse');
    void btn.offsetWidth; // Force reflow
    // Always use slideInFromBottom for consistency
    btn.classList.add('animate-in');
  };

  // Add active class to current section for content animation
  const updateActiveSection = () => {
    if (!container) return;
    const currentSection = Math.round(container.scrollTop / sectionHeight) + 1;

    sections.forEach((section, index) => {
      if (index + 1 === currentSection) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
    });

    // Show footer only on the last section (#section-4)
    const footer = document.querySelector('.landing-footer');
    if (footer) {
      const shouldBeActive = currentSection === totalSections;
      const isActive = footer.classList.contains('footer-active');

      // Only toggle if state changed to avoid redundant animations
      if (shouldBeActive && !isActive) {
        footer.classList.add('footer-active');
      } else if (!shouldBeActive && isActive) {
        footer.classList.remove('footer-active');
      }
    }
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => scrollToSection('next'));
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => scrollToSection('prev'));
  }

  // Listen to scroll events to update buttons and sections
  let isScrollingProgrammatically = false;
  let footerHidingTimeout = null;

  if (container) {
    let lastSection = Math.round(container.scrollTop / sectionHeight) + 1;

    container.addEventListener(
      'scroll',
      () => {
        const currentSection = Math.round(container.scrollTop / sectionHeight) + 1;

        // Hide footer when leaving Section 4
        if (lastSection === 4 && currentSection !== 4) {
          const footer = document.querySelector('.landing-footer');
          if (footer && footer.classList.contains('footer-active')) {
            footer.classList.remove('footer-active');
          }
        }

        lastSection = currentSection;

        updateButtons();
        updateActiveSection();

        // Save current section to sessionStorage
        sessionStorage.setItem('lastViewedSection', currentSection.toString());
      },
      { passive: true },
    );

    // Initial state
    updateButtons();
    updateActiveSection();

    // Restore last viewed section after page load
    restoreSection();
  }

  // Bounce animation for Next button on first section
  if (nextBtn && prevBtn) {
    // Add bounce keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
      @keyframes bounce {
        0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
        40% { transform: translateY(-10px); }
        60% { transform: translateY(-5px); }
      }
    `;
    document.head.appendChild(style);

    const bounceNext = () => {
      const currentSection = Math.round(container.scrollTop / sectionHeight) + 1;
      if (currentSection === 1 && nextBtn.style.display !== 'none') {
        nextBtn.classList.remove('animate-in');
        nextBtn.style.animation = 'bounce 2s infinite';
      } else {
        nextBtn.style.animation = '';
      }
    };

    bounceNext();
    if (container) {
      container.addEventListener('scroll', () => {
        const currentSection = Math.round(container.scrollTop / sectionHeight) + 1;
        if (currentSection === 1) {
          bounceNext();
        } else {
          nextBtn.style.animation = '';
        }
      });
    }
  }
});
