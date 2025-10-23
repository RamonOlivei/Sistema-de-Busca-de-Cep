document.getElementById('buscarCep').addEventListener('click', buscaCep);

function buscaCep() {
    const cep = document.getElementById('cep').value.replace(/[^0-9]/, '');
    const url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.erro) {
                alert('CEP não encontrado.');
                return;
            }
            document.getElementById('logradouro').value = data.logradouro;
            document.getElementById('bairro').value = data.bairro;
            document.getElementById('localidade').value = data.localidade;
            document.getElementById('uf').value = data.uf;
        })
        .catch(error => {
            alert('Erro ao buscar CEP: ' + error);
        });
}
