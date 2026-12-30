import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';
import '../css/styles.css';
const gallery = document.querySelector('.gallery');
const textLoading = document.querySelector('.loader');
export const createGallery = images => {
  const createMarcup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => {
        return `
        <li>
        <a class ="gallery-link" href="${largeImageURL}" ><img src="${webformatURL}" alt="${tags}"/></a>
        <p><b>Likes</b>${likes}</p>
<p><b>Views</b>${views}</p>
<p><b>Comments</b>${comments}</p>
<p><b>Downloads</b>${downloads}</p>
        </li>
        
        `;
      }
    )
    .join('');
  gallery.innerHTML = createMarcup;
  lightBox.reload();
};
const lightBox = GLightbox({
  selector: '.gallery-link',
  loop: true,
  skin: 'clean',
  touchNavigation: true,
  keyboardNavigation: true,
  closeOnOutsideClick: true,
  openEffect: 'fade',
  closeEffect: 'fade',
  slideEffect: 'slide',
  zoomable: true,
  draggable: true,
});

gallery.addEventListener(
  'click',
  event => {
    const link = event.target.closest('.gallery-link');

    if (link) {
      link.blur();
    }
  },
  true
);

export const clearGallery = () => {
  gallery.innerHTML = '';
};
export const showLoader = () => {
  textLoading.classList.add('is-visible');
};

export const hideLoader = () => {
  textLoading.classList.remove('is-visible');
};
