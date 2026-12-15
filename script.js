// ===== Troque estas duas linhas =====
const nomeDela = "Amor";
const inicioNamoro = new Date("2026-01-01");
// ====================================

const titulo = document.getElementById("titulo");
const contador = document.getElementById("contador");
const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");

// título com o nome dela
titulo.textContent = "Teamo " + nomeDela + " 💖";



// cria um coração que cai pela tela
function criarCoracao() {
    const emojis = ["💖", "💗", "💕", "🌸"];
    const coracao = document.createElement("span");

    coracao.className = "coracao";
    coracao.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    coracao.style.left = Math.random() * 100 + "vw";
    coracao.style.fontSize = 14 + Math.random() * 20 + "px";
    coracao.style.animationDuration = 5 + Math.random() * 5 + "s";

    document.body.appendChild(coracao);

    // remove depois de cair, pra não acumular
    setTimeout(function () {
        coracao.remove();
    }, 10000);
}

// um coração novo a cada meio segundo
setInterval(criarCoracao, 500);

// botão mostra a mensagem e solta vários corações
botao.addEventListener("click", function () {
    mensagem.classList.add("mostrar");
    console.log("Mensagem aberta!");

    for (let i = 0; i < 15; i++) {
        criarCoracao();
    }
});
