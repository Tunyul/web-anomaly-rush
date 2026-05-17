document.addEventListener('DOMContentLoaded', () => {
  const scrollContainer = document.querySelector(
    '.help-page-scrollable, .blog-page-scrollable, .update-page-scrollable, .topup-page-scrollable',
  );
  const footer = document.querySelector('.landing-footer[data-shared-footer]');
  const sidebar = document.querySelector(
    '.help-sidebar, .blog-sidebar, .update-sidebar, .topup-sidebar',
  );
  const firstCard = sidebar?.querySelector('.sidebar-card:first-child');

  console.log('update-footer-controller initialized');
  console.log('scrollContainer:', scrollContainer);
  console.log('sidebar:', sidebar);
  console.log('firstCard:', firstCard);

  if (!scrollContainer || !footer) {
    // Exit if required elements are not found
    console.log('Missing scrollContainer or footer, exiting');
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

    // Clip card 1 based on actual overlap with navbar
    if (firstCard) {
      const navbar = document.querySelector('.portal-nav, .landing-nav');
      if (navbar) {
        const navbarRect = navbar.getBoundingClientRect();
        const cardRect = firstCard.getBoundingClientRect();

        // Calculate overlap: how much card top is inside navbar zone
        const overlap = navbarRect.bottom - cardRect.top;
        console.log(
          'Navbar bottom:',
          navbarRect.bottom,
          'Card top:',
          cardRect.top,
          'Overlap:',
          overlap,
        );

        if (overlap > 0) {
          // Card is overlapping with navbar, clip it
          firstCard.style.clipPath = `inset(${overlap}px 0 0 0)`;
          console.log('Applied clipPath:', `inset(${overlap}px 0 0 0)`);
        } else {
          // No overlap, no clipping
          firstCard.style.clipPath = 'inset(0 0 0 0)';
          console.log('No overlap, clipPath reset');
        }
      }
    }
  };

  // Initial check
  updateFooterVisibility();

  // Listen to scroll events
  scrollContainer.addEventListener('scroll', updateFooterVisibility);

  // Also listen to resize events
  window.addEventListener('resize', updateFooterVisibility);
});
