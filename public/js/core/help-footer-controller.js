document.addEventListener('DOMContentLoaded', () => {
  const scrollContainer = document.querySelector('.help-page-scrollable, .blog-page-scrollable');
  const footer = document.querySelector('.landing-footer[data-shared-footer]');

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

  // Update footer visibility based on scroll position
  const updateFooterVisibility = () => {
    if (isNearBottom()) {
      footer.classList.add('footer-active');
    } else {
      footer.classList.remove('footer-active');
    }
  };

  // Initial check
  updateFooterVisibility();

  // Listen to scroll events to update footer visibility
  scrollContainer.addEventListener('scroll', updateFooterVisibility);

  // Also listen to resize events in case content height changes
  window.addEventListener('resize', updateFooterVisibility);
});
