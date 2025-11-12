const btn = document.getElementById("btnMostrar");
const select = document.getElementById("humor");
const mensagem = document.getElementById("mensagem");

const humores = {
  feliz: {
    texto: "Que ótimo que esteja bem!",
    cor: "#fff59d"
  },
  neutro: {
    texto: "O que pode ser melhor?",
    cor: "#bdbdbd"
  },
  triste: {
    texto: "Uma pena estar triste, mas lembre-se: o décimo está chegando!",
    cor: "#90caf9"
  },
  nervoso: {
    texto: "Calma! A vida é linda!",
    cor: "#ef9a9a"
  },
  cansado: {
    texto: "Não é fácil, mas vamos seguir!",
    cor: "#f8bbd0"
  },
  "mau humorado": {
    texto: "Quer que eu conte uma piada? Vamos melhorar!",
    cor: "#a5d6a7"
  }
};

btn.addEventListener("click", () => {
  const valor = select.value;
  const humor = humores[valor];

  if (humor) {
    // Transição suave de fundo
    document.body.style.transition = "background-color 1s ease";
    document.body.style.backgroundColor = humor.cor;

    // Animação de mensagem
    mensagem.classList.remove("mostrar");
    setTimeout(() => {
      mensagem.textContent = humor.texto;
      mensagem.classList.add("mostrar");
    }, 150);
  } else {
    mensagem.textContent = "Por favor, selecione um humor primeiro!";
    document.body.style.backgroundColor = "#fff";
  }
});


