let numeroAleatorio = gerarNumeroAleatorio();

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}
exibirTextoNaTela('h1', "jogo do número secreto");
exibirTextoNaTela('p', 'Escolha um número de 1 a 10');

function verificarChute(){
    let chute = document.querySelector('input').value;
    console.log(chute == numeroAleatorio);
} 
function gerarNumeroAleatorio(params) {
return parseInt(Math.random() *10 + 1);
    
}