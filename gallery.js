const gallery = document.querySelector('#work-gallery');
const previousButton = document.querySelector('.gallery-prev');
const nextButton = document.querySelector('.gallery-next');

function updateGalleryButtons() {
  const maxScroll = gallery.scrollWidth - gallery.clientWidth;
  previousButton.disabled = gallery.scrollLeft <= 1;
  nextButton.disabled = gallery.scrollLeft >= maxScroll - 1;
}

function scrollGallery(direction) {
  const photos = gallery.querySelectorAll('.shot');
  const step = photos.length > 1
    ? photos[1].offsetLeft - photos[0].offsetLeft
    : gallery.clientWidth;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  gallery.scrollBy({
    left: direction * step,
    behavior: reduceMotion ? 'instant' : 'smooth'
  });
}

previousButton.addEventListener('click', () => scrollGallery(-1));
nextButton.addEventListener('click', () => scrollGallery(1));
gallery.addEventListener('scroll', updateGalleryButtons, { passive: true });
window.addEventListener('resize', updateGalleryButtons);
updateGalleryButtons();
