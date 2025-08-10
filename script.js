const naoBtn = document.getElementById('naoBtn');
const simBtn = document.getElementById('simBtn');
const mensagem = document.getElementById('mensagem');

function getRandom() {
  return (Math.random() - 0.5) * 2; // número entre -1 e 1
}

naoBtn.addEventListener('mouseenter', () => {
  naoBtn.style.setProperty('--rand-x', getRandom());
  naoBtn.style.setProperty('--rand-y', getRandom());
});

naoBtn.addEventListener('click', () => {
  naoBtn.style.display = 'none';
});

simBtn.addEventListener('click', () => {
  mensagem.textContent = 'Vamos comer sushi juntos? 🍣❤️';
});
