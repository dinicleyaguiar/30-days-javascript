import { fetchData } from './promiseExample.js';

fetchData()
  .then(data => {
    console.log(data);
  });