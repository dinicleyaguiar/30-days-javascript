function verificarSenha() {
    const senha = document.getElementById('senha').value;
    const resultado = document.getElementById('resultado');
    
    const critérios = [
        { nome: 'Comprimento', validado: senha.length >= 8 },
        { nome: 'Maiúsculas', validado: /[A-Z]/.test(senha) },
        { nome: 'Minúsculas', validado: /[a-z]/.test(senha) },
        { nome: 'Números', validado: /[0-9]/.test(senha) },
        { nome: 'Caracteres Especiais', validado: /[^A-Za-z0-9]/.test(senha) }
    ];
    
    const forca = critérios.filter(c => c.validado).length;
    
    resultado.innerHTML = `Força da senha: ${forca}/5
    <ul>
        ${critérios.map(c => `<li>${c.nome} ${c.validado ? '✅' : '❌'}</li>`).join('')}
    </ul>`;
}