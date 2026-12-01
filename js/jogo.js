// === Estado do jogo ===
let tabuleiro = ['', '', '', '', '', '', '', '', ''];
let jogadorAtual = 'X';
let jogoAtivo = true;

// === Combinações que vencem o jogo ===
const combinacoesVitoria = [
  [0, 1, 2], // linha de cima
  [3, 4, 5], // linha do meio
  [6, 7, 8], // linha de baixo
  [0, 3, 6], // coluna esquerda
  [1, 4, 7], // coluna central
  [2, 5, 8], // coluna direita
  [0, 4, 8], // diagonal principal
  [2, 4, 6]  // diagonal secundária
];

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

  // Verifica se houve vitória ou empate
  if (verificarVitoria()) {
    statusTexto.textContent = 'Jogador ' + jogadorAtual + ' venceu!';
    jogoAtivo = false;
    return;
  }

  if (verificarEmpate()) {
    statusTexto.textContent = 'Empate!';
    jogoAtivo = false;
    return;
  }

  // Alterna o jogador
  jogadorAtual = jogadorAtual === 'X' ? 'O' : 'X';
  statusTexto.textContent = 'Vez do jogador: ' + jogadorAtual;
}

// === Função para verificar vitória ===
function verificarVitoria() {
  for (let i = 0; i < combinacoesVitoria.length; i++) {
    const [a, b, c] = combinacoesVitoria[i];

    if (tabuleiro[a] !== '' && tabuleiro[a] === tabuleiro[b] && tabuleiro[a] === tabuleiro[c]) {
      return true;
    }
  }
  return false;
}

// === Função para verificar empate ===
function verificarEmpate() {
  for (let i = 0; i < tabuleiro.length; i++) {
    if (tabuleiro[i] === '') {
      return false;
    }
  }
  return true;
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
