// Slide-in animation on scroll
const slideElements = document.querySelectorAll('.slide-right, .slide-left');

window.addEventListener('scroll', () => {
  slideElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});
