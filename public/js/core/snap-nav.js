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
    const targetScroll =
      direction === 'next' ? currentScroll + sectionHeight : currentScroll - sectionHeight;

    container.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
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
      if (currentSection === totalSections) {
        footer.classList.add('footer-active');
      } else {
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
  if (container) {
    container.addEventListener('scroll', () => {
      updateButtons();
      updateActiveSection();

      // Save current section to sessionStorage
      const currentSection = Math.round(container.scrollTop / sectionHeight) + 1;
      sessionStorage.setItem('lastViewedSection', currentSection.toString());
    });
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
