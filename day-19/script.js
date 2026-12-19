document.getElementById('btnClick').addEventListener('click', function() {
    document.getElementById('txtOutput').textContent = 'Botão clicado!';
});

document.getElementById('inputKey').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('txtOutput').textContent = 'Tecla Enter pressionada!';
    }
});

document.getElementById('formSubmit').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('txtOutput').textContent = 'Formulário enviado!';
});