const caixa = document.querySelector("#caixa-magica");

let tamanho = 300;

window.addEventListener("keydown", (event) => {

  // mostra última tecla apertada
  caixa.innerText = event.key;

  // qualquer tecla deixa branco
  caixa.style.backgroundColor = "white";

  // R = vermelho
  if (event.key === "r" || event.key === "R") {
    caixa.style.backgroundColor = "red";
  }

  // B = azul
  if (event.key === "b" || event.key === "B") {
    caixa.style.backgroundColor = "blue";
  }

  // G = verde
  if (event.key === "g" || event.key === "G") {
    caixa.style.backgroundColor = "green";
  }

  // Enter aumenta
  if (event.key === "Enter") {
    tamanho += 50;

    caixa.style.width = tamanho + "px";
    caixa.style.height = tamanho + "px";
  }

  // Shift diminui
  if (event.key === "Shift") {
    tamanho -= 50;

    if (tamanho < 100) {
      tamanho = 100;
    }

    caixa.style.width = tamanho + "px";
    caixa.style.height = tamanho + "px";
  }

  // Backspace apaga texto
  if (event.key === "Backspace") {
    caixa.innerText = "";
  }

});