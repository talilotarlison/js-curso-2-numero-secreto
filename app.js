const input = document.querySelector(".container__input");
const paragrafo = document.querySelector(".texto__paragrafo");
const titulo = document.querySelector("h1");

const btnReiniciarJogo = document.getElementById("reiniciar")

function exibirMensagem(tag, msg) {
    tag.innerText = msg;
    exibirSomDoTexto(msg);
}

exibirMensagem(titulo, "Escolha um numero de 1 a 10!")

setTimeout(() => {
   exibirMensagem(paragrafo, "Vamos começar! Escolha uma número!");
}, "1000");

function sorteiaNumeroSecreto() {
    let numeroSecreto = Math.floor(Math.random() * 10) + 1;
    return numeroSecreto;
}

let numeroSecreto = sorteiaNumeroSecreto();
let numeroTentativas = 0;
function verificarChute() {
    let chuteJogador = input.value;
    if (chuteJogador === "") {
        exibirMensagem(paragrafo, "Escolha um numero!!");
        return;
    }
    numeroTentativas++
    if (chuteJogador == numeroSecreto) {
        palavraTentativa = numeroTentativas > 1 ? "tentativas" : "tentativa";
        exibirMensagem(paragrafo, `Você acertou o numero secreto era ${numeroSecreto}, você acertou em ${numeroTentativas} ${palavraTentativa} !`);
        btnReiniciarJogo.removeAttribute("disabled");
    } else {
        if (chuteJogador > numeroSecreto) {
            exibirMensagem(paragrafo, 'O número secreto é menor!');
        } else {
            exibirMensagem(paragrafo, 'O número secreto é maior!');
        }
        input.value = "";
    }

}

function novoJogo() {
    numeroSecreto = sorteiaNumeroSecreto();
    numeroTentativas = 0;
    exibirMensagem(paragrafo, "Novo jogo, vamos começar!")
    input.value = "";
}

function exibirSomDoTexto(texto) {
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}