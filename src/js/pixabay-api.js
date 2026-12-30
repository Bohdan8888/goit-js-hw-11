import axios from 'axios';

export const getImagesByQuery = query => {
  const searchParms = new URLSearchParams({
    key: '42288638-d7f8a30b0a31b090439479823',
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
  });
  return axios.get(`https://pixabay.com/api/?${searchParms}`).then(response => {
    return response.data;
  });
};
