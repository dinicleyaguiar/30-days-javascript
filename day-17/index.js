async function fetchPosts() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!response.ok) throw new Error('Erro ao buscar dados');
    const data = await response.json();
    console.log('Posts recebidos:', data);
  } catch (error) {
    console.error('Falha na requisição:', error.message);
  }
}

fetchPosts();