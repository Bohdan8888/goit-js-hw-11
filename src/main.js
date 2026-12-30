import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';
const form = document.querySelector('.form');

const handleSearchSubmit = event => {
  event.preventDefault();
  const data = new FormData(form);
  const input = data.get('search-text').trim();
  if (!input) return;

  showLoader();
  clearGallery();
  getImagesByQuery(input)
    .then(response => {
      

      if (response.hits.length === 0) {
        iziToast.error({
          message:
            'Sorry, there are no images matching your search query. Please try again!',
        });
        return;
      }
      createGallery(response.hits);
    })
    .catch(err => {
      iziToast.error(err.message);
    })
    .finally(() => {
      hideLoader();
    });
};

form.addEventListener('submit', handleSearchSubmit);
