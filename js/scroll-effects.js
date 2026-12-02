/** Fades .reveal elements in the first time they scroll into view. */
export function initReveal() {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/** Shows the sticky header's bottom border once the page is scrolled. */
export function initHeaderScroll(header) {
  addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 10), { passive: true });
}
