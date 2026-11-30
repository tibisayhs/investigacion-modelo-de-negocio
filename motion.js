const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');

if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('arrive');
      observer.unobserve(target);
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('.case, .workshop-carousel, .map-list, .map-example, .facilitator-portrait, .price')
    .forEach((section) => observer.observe(section));
}
