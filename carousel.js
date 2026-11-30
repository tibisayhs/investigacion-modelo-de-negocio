const cards = document.querySelector('#workshop-cards');
const controls = document.querySelector('.carousel-controls');
const [previous, next] = controls.querySelectorAll('button');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function updateControls() {
  previous.disabled = cards.scrollLeft <= 1;
  next.disabled = cards.scrollLeft >= cards.scrollWidth - cards.clientWidth - 1;
}

function move(direction) {
  const [firstCard, secondCard] = cards.children;
  const step = secondCard.offsetLeft - firstCard.offsetLeft;
  cards.scrollBy({ left: step * direction, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}

previous.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
cards.addEventListener('scroll', updateControls, { passive: true });
window.addEventListener('resize', updateControls);
controls.hidden = false;
updateControls();
