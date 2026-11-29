// === Estado do jogo ===
let tabuleiro = ['', '', '', '', '', '', '', '', ''];
let jogadorAtual = 'X';
let jogoAtivo = true;

// === Seleção de elementos do DOM ===
const casas = document.querySelectorAll('.casa');
const statusTexto = document.querySelector('#status');
const botaoReiniciar = document.querySelector('#botao-reiniciar');

// === Função para lidar com a jogada ===
function fazerJogada(evento) {
  const casa = evento.target;
  const indice = Number(casa.dataset.indice);

  // Ignora se a casa já está ocupada ou se o jogo acabou
  if (tabuleiro[indice] !== '' || !jogoAtivo) {
    return;
  }

  // Atualiza o estado e a tela
  tabuleiro[indice] = jogadorAtual;
  casa.textContent = jogadorAtual;
  casa.classList.add(jogadorAtual.toLowerCase());
  casa.classList.add('ocupada');

  // Alterna o jogador
  jogadorAtual = jogadorAtual === 'X' ? 'O' : 'X';
  statusTexto.textContent = 'Vez do jogador: ' + jogadorAtual;
}

// === Função para reiniciar o jogo ===
function reiniciarJogo() {
  tabuleiro = ['', '', '', '', '', '', '', '', ''];
  jogadorAtual = 'X';
  jogoAtivo = true;
  statusTexto.textContent = 'Vez do jogador: X';

  for (let i = 0; i < casas.length; i++) {
    casas[i].textContent = '';
    casas[i].classList.remove('x', 'o', 'ocupada');
  }
}

// === Eventos com addEventListener ===
for (let i = 0; i < casas.length; i++) {
  casas[i].addEventListener('click', fazerJogada);
}

botaoReiniciar.addEventListener('click', reiniciarJogo);
