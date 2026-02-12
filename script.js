const comparacao = document.querySelector(".comparacao");
const imgDepois = document.getElementById("imgDepois");
const linha = document.getElementById("linha");
const bolinha = document.getElementById("bolinha");

comparacao.addEventListener("mousemove", (e) => {
  let largura = comparacao.offsetWidth;
  let posX = e.offsetX;

  let porcentagem = (posX / largura) * 100;

  imgDepois.style.width = porcentagem + "%";
  linha.style.left = porcentagem + "%";
  bolinha.style.left = porcentagem + "%";
});


function abrirWhats() {
  window.open("https://wa.me/55738641795?text=Olá%20quero%20agendar%20um%20horário", "_blank");
}

document.getElementById("btnHero").addEventListener("click", abrirWhats);
document.getElementById("btnFinal").addEventListener("click", abrirWhats);


