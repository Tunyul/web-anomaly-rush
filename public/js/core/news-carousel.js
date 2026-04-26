// Auto-scroll news carousel
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.getElementById('newsCarousel');
  if (!carousel) return;

  let currentIndex = 0;
  const cards = carousel.querySelectorAll('.news-card-full');
  const totalCards = cards.length;
  const autoScrollInterval = 3000; // 3 seconds

  const scrollToCard = (index) => {
    if (index < 0 || index >= totalCards) return;
    const card = cards[index];
    const cardOffset = card.offsetLeft;
    carousel.scrollTo({
      left: cardOffset,
      behavior: 'smooth',
    });
    currentIndex = index;
  };

  const nextCard = () => {
    const nextIndex = (currentIndex + 1) % totalCards;
    scrollToCard(nextIndex);
  };

  // Auto-scroll every 3 seconds
  let autoScrollTimer = setInterval(nextCard, autoScrollInterval);

  // Pause on hover
  carousel.addEventListener('mouseenter', () => {
    clearInterval(autoScrollTimer);
  });

  carousel.addEventListener('mouseleave', () => {
    autoScrollTimer = setInterval(nextCard, autoScrollInterval);
  });

  // Update currentIndex on manual scroll
  carousel.addEventListener('scroll', () => {
    const scrollLeft = carousel.scrollLeft;
    const cardWidth = cards[0].offsetWidth + 24; // card width + gap
    const newIndex = Math.round(scrollLeft / cardWidth);
    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < totalCards) {
      currentIndex = newIndex;
    }
  });
});
