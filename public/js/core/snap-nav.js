document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.snap-container');
  const nextBtn = document.getElementById('snapNextBtn');
  const prevBtn = document.getElementById('snapPrevBtn');
  const sections = document.querySelectorAll('.snap-section');
  const sectionHeight = window.innerHeight;
  const totalSections = sections.length;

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
        prevBtn.style.display = 'none';
      } else if (prevBtn.style.display === 'none') {
        prevBtn.style.display = 'flex';
        prevBtn.style.animation = 'none';
        prevBtn.offsetHeight; // Trigger reflow
        prevBtn.style.animation = 'slideInFromBottom 0.4s ease-out';
      }
    }

    // Toggle Next button
    if (nextBtn) {
      if (currentSection === totalSections) {
        nextBtn.style.display = 'none';
      } else if (nextBtn.style.display === 'none') {
        nextBtn.style.display = 'flex';
        nextBtn.style.animation = 'none';
        nextBtn.offsetHeight; // Trigger reflow
        nextBtn.style.animation = 'slideInFromBottom 0.4s ease-out';
      }
    }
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
    });
    // Initial state
    updateButtons();
    updateActiveSection();
  }

  // Bounce animation for Next button on first section
  if (nextBtn && prevBtn) {
    const bounceNext = () => {
      const currentSection = Math.round(container.scrollTop / sectionHeight) + 1;
      if (currentSection === 1 && nextBtn.style.display !== 'none') {
        nextBtn.style.animation = 'bounce 2s infinite';
      }
    };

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

    bounceNext();
    if (container) {
      container.addEventListener('scroll', () => {
        const currentSection = Math.round(container.scrollTop / sectionHeight) + 1;
        if (currentSection === 1) {
          bounceNext();
        } else {
          nextBtn.style.animation = 'none';
        }
      });
    }
  }
});
