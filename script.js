const nomeVisitante = prompt("Digite o seu nome:") || "Visitante";
alert("Seja bem-vindo(a), " + nomeVisitante + "!");

const anoInformado = Number(prompt("Digite um ano para verificacao (ex.: 2024):"));
const anoEvento = 2024;
const idadeInformada = Number(prompt("Digite sua idade:"));
const mensagemLancamento = document.getElementById("mensagemLancamento");
const boasVindas = document.getElementById("boasVindas");
const conteudoPagina = document.getElementById("conteudoPagina");
const campoTexto = document.getElementById("campoTexto");
const botaoMostrar = document.getElementById("botaoMostrar");
const resultadoTexto = document.getElementById("resultadoTexto");
const botaoTema = document.getElementById("alternarTema");

if (Number.isNaN(idadeInformada) || idadeInformada < 18) {
  alert("Acesso permitido apenas para maiores de 18 anos.");
} else {
  conteudoPagina.hidden = false;

  if (anoInformado === anoEvento) {
    mensagemLancamento.textContent = "Grande Lançamento!";
  }

  boasVindas.textContent = "Ola, " + nomeVisitante + ". Sua idade informada foi " + idadeInformada + " anos.";
}

botaoMostrar.addEventListener("click", function () {
  const textoDigitado = campoTexto.value.trim();
  resultadoTexto.textContent = textoDigitado ? "Voce escreveu: " + textoDigitado : "Digite algo para exibir.";
});

botaoTema.addEventListener("click", function () {
  const temaAtual = document.documentElement.getAttribute("data-theme");
  const proximoTema = temaAtual === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", proximoTema);
});
