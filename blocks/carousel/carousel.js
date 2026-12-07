/**
 * Carousel — horizontal slider of example images with captions.
 * Each row: [image] [caption]
 * @param {Element} block The carousel block element
 */
export default function decorate(block) {
  const track = document.createElement('ul');
  track.className = 'carousel-track';
  track.setAttribute('tabindex', '0');
  track.setAttribute('aria-label', 'Examples');

  const rows = [...block.children];
  rows.forEach((row, i) => {
    const [imageCell, captionCell] = row.children;
    const li = document.createElement('li');
    li.className = 'carousel-slide';
    li.setAttribute('aria-roledescription', 'slide');
    li.setAttribute('aria-label', `${i + 1} of ${rows.length}`);
    const img = imageCell?.querySelector('picture') || imageCell?.querySelector('img');
    if (img) li.append(img);
    if (captionCell && captionCell.textContent.trim()) {
      const caption = document.createElement('div');
      caption.className = 'carousel-caption';
      caption.append(...captionCell.childNodes);
      li.append(caption);
    }
    track.append(li);
  });

  const controls = document.createElement('div');
  controls.className = 'carousel-controls';
  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'carousel-prev';
  prev.setAttribute('aria-label', 'Previous slide');
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'carousel-next';
  next.setAttribute('aria-label', 'Next slide');
  const counter = document.createElement('p');
  counter.className = 'carousel-counter';
  counter.setAttribute('aria-live', 'polite');
  controls.append(prev, counter, next);

  const slides = [...track.children];
  const current = () => Math.round(track.scrollLeft / (track.clientWidth || 1));
  const update = () => {
    const index = Math.min(current(), slides.length - 1);
    counter.textContent = `${index + 1} / ${slides.length}`;
    prev.disabled = index <= 0;
    next.disabled = index >= slides.length - 1;
  };
  const go = (delta) => {
    const index = Math.max(0, Math.min(slides.length - 1, current() + delta));
    track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' });
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', () => window.requestAnimationFrame(update), { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });

  block.setAttribute('role', 'region');
  block.setAttribute('aria-roledescription', 'carousel');
  block.replaceChildren(track, controls);
  update();
}
