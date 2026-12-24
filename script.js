// Small interaction polish: reveal cards as they enter the viewport.
const cards = document.querySelectorAll('.feature-card');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  cards.forEach(card => {
    card.classList.add('reveal');
    observer.observe(card);
  });
}
