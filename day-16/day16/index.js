async function fetchData() {
  const data1 = await new Promise((resolve) => {
    setTimeout(() => resolve('Dados 1'), 1000);
  });
  const data2 = await new Promise((resolve) => {
    setTimeout(() => resolve('Dados 2'), 1500);
  });
  const data3 = await new Promise((resolve) => {
    setTimeout(() => resolve('Dados 3'), 2000);
  });
  console.log(data1, data2, data3);
}

fetchData();