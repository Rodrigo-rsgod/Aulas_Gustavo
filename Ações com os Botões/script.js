
const resp = window.document.getElementById('saida')
// Lembre-se que toda variável declarada aqui fora possui escopo global.

document.getElementById('b1').addEventListener('click', () => resp.innerHTML += '<p>Clicou no primeiro botão</p>');
document.getElementById('b2').addEventListener('click', () => resp.innerHTML += '<p>Clicou no segundo botão</p>');
document.getElementById('b3').addEventListener('click', () => resp.innerHTML += '<p>Clicou no terceiro botão</p>');
document.getElementById('b4').addEventListener('click', () => resp.innerHTML += '<p>Clicou no quarto botão</p>');
document.getElementById('b').addEventListener('click', () => resp.innerHTML += '<p>Clicou no quinto botão</p>');


function acao1() {

    resp.innerHTML += '<p>Clicou no primeiro botão</p>'

}

function acao2() {

    resp.innerHTML += '<p>Clicou no segundo botão</p>'

}

function acao3() {

    resp.innerHTML += '<p>Clicou no terceiro botão</p>'

}

function acao4() {

resp.innerHTML += '<p>Clicou no quarto botão</p>'

}