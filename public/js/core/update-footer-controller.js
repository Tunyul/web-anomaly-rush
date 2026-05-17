document.addEventListener('DOMContentLoaded', () => {
  const scrollContainer = document.querySelector(
    '.help-page-scrollable, .blog-page-scrollable, .update-page-scrollable, .topup-page-scrollable',
  );
  const footer = document.querySelector('.landing-footer[data-shared-footer]');
  const sidebar = document.querySelector(
    '.help-sidebar, .blog-sidebar, .update-sidebar, .topup-sidebar',
  );
  const firstCard = sidebar?.querySelector('.sidebar-card:first-child');

  if (!scrollContainer || !footer) {
    // Exit if required elements are not found
    return;
  }

  // Function to check if user has scrolled near the bottom
  const isNearBottom = () => {
    const scrollTop = scrollContainer.scrollTop;
    const clientHeight = scrollContainer.clientHeight;
    const scrollHeight = scrollContainer.scrollHeight;

    // Show footer when user has scrolled past 90% of the content
    const threshold = 0.9;
    return scrollTop + clientHeight >= scrollHeight * threshold;
  };

  // Update footer visibility and card clipping based on scroll position
  const updateFooterVisibility = () => {
    if (isNearBottom()) {
      footer.classList.add('footer-active');
    } else {
      footer.classList.remove('footer-active');
    }

    // Clip sidebar card 1 based on actual overlap with navbar
    if (firstCard) {
      const navbar = document.querySelector('.portal-nav, .landing-nav');
      if (navbar) {
        const navbarRect = navbar.getBoundingClientRect();
        const cardRect = firstCard.getBoundingClientRect();

        // Calculate overlap: how much card top is inside navbar zone
        const overlap = navbarRect.bottom - cardRect.top;
        const padding = 16; // Add padding to prevent sticking too close to navbar

        if (overlap > 0) {
          // Card is overlapping with navbar, clip it with padding
          firstCard.style.clipPath = `inset(${Math.max(0, overlap + padding)}px 0 0 0)`;
        } else {
          // No overlap, no clipping
          firstCard.style.clipPath = 'inset(0 0 0 0)';
        }
      }
    }

    // Clip main content sections based on navbar overlap
    const mainSections = document.querySelectorAll(
      '.update-hero, .update-featured, .update-image-slider, .update-filter-tabs, .update-posts-grid',
    );
    const navbar = document.querySelector('.portal-nav, .landing-nav');

    if (navbar && mainSections.length > 0) {
      const navbarRect = navbar.getBoundingClientRect();
      const padding = 16; // Add padding to prevent sticking too close to navbar

      mainSections.forEach((section) => {
        const sectionRect = section.getBoundingClientRect();
        const overlap = navbarRect.bottom - sectionRect.top;

        if (overlap > 0) {
          // Section is overlapping with navbar, clip it with padding
          section.style.clipPath = `inset(${Math.max(0, overlap + padding)}px 0 0 0)`;
        } else {
          // No overlap, no clipping
          section.style.clipPath = 'inset(0 0 0 0)';
        }
      });
    }
  };

  // Initial check
  updateFooterVisibility();

  // Listen to scroll events to update footer visibility
  scrollContainer.addEventListener('scroll', updateFooterVisibility);

  // Also listen to resize events in case content height changes
  window.addEventListener('resize', updateFooterVisibility);
});
