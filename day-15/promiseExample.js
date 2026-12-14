function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Dados carregados');
    }, 2000);
  });
}

export { fetchData };