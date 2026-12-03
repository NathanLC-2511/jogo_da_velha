// === Estado do jogo ===
let tabuleiro = ['', '', '', '', '', '', '', '', ''];
let jogadorAtual = 'X';
let jogoAtivo = true;

const placar = {
  X: 0,
  O: 0,
  empates: 0
};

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
const elementoTabuleiro = document.querySelector('#tabuleiro');
const casas = document.querySelectorAll('.casa');
const statusTexto = document.querySelector('#status');
const botaoReiniciar = document.querySelector('#botao-reiniciar');
const botaoZerar = document.querySelector('#botao-zerar');
const placarX = document.querySelector('#placar-x');
const placarO = document.querySelector('#placar-o');
const placarEmpates = document.querySelector('#placar-empates');

// === Função principal para registrar uma jogada pelo índice ===
function jogarNaCasa(indice) {
  // Ignora se o índice for inválido, a casa estiver ocupada ou o jogo acabou
  if (indice < 0 || indice >= tabuleiro.length || tabuleiro[indice] !== '' || !jogoAtivo) {
    return;
  }

  const casa = casas[indice];

  // Atualiza o estado e a tela
  tabuleiro[indice] = jogadorAtual;
  casa.textContent = jogadorAtual;
  casa.classList.add(jogadorAtual.toLowerCase());
  casa.classList.add('ocupada');
  casa.setAttribute('aria-label', 'Casa ' + (indice + 1) + ': ' + jogadorAtual);

  // Verifica se houve vitória ou empate
  const combinacaoVencedora = verificarVitoria();
  if (combinacaoVencedora) {
    destacarVencedoras(combinacaoVencedora);
    placar[jogadorAtual]++;
    atualizarPlacar();
    statusTexto.textContent = 'Jogador ' + jogadorAtual + ' venceu!';
    statusTexto.classList.add('vitoria');
    encerrarPartida();
    return;
  }

  if (verificarEmpate()) {
    placar.empates++;
    atualizarPlacar();
    statusTexto.textContent = 'Empate!';
    statusTexto.classList.add('empate');
    encerrarPartida();
    return;
  }

  // Alterna o jogador
  jogadorAtual = jogadorAtual === 'X' ? 'O' : 'X';
  statusTexto.textContent = 'Vez do jogador: ' + jogadorAtual;
}

// === Lida com clique nas casas ===
function lidarComClique(evento) {
  const indice = Number(evento.currentTarget.dataset.indice);
  jogarNaCasa(indice);
}

// === Lida com atalhos de teclado (1-9 para casas, R para reiniciar) ===
function lidarComTeclado(evento) {
  const tecla = evento.key;

  if (tecla >= '1' && tecla <= '9') {
    const indice = Number(tecla) - 1;
    jogarNaCasa(indice);
    return;
  }

  if (tecla === 'r' || tecla === 'R') {
    reiniciarJogo();
  }
}

// === Encerra a partida visualmente ===
function encerrarPartida() {
  jogoAtivo = false;
  elementoTabuleiro.classList.add('jogo-encerrado');
}

// === Função para verificar vitória ===
function verificarVitoria() {
  for (let i = 0; i < combinacoesVitoria.length; i++) {
    const [a, b, c] = combinacoesVitoria[i];

    if (tabuleiro[a] !== '' && tabuleiro[a] === tabuleiro[b] && tabuleiro[a] === tabuleiro[c]) {
      return combinacoesVitoria[i];
    }
  }
  return null;
}

// === Função para destacar as casas da combinação vencedora ===
function destacarVencedoras(combinacao) {
  for (let i = 0; i < combinacao.length; i++) {
    casas[combinacao[i]].classList.add('vencedora');
  }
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

// === Função para atualizar os valores do placar na tela ===
function atualizarPlacar() {
  placarX.textContent = placar.X;
  placarO.textContent = placar.O;
  placarEmpates.textContent = placar.empates;
}

// === Função para reiniciar a partida ===
function reiniciarJogo() {
  tabuleiro = ['', '', '', '', '', '', '', '', ''];
  jogadorAtual = 'X';
  jogoAtivo = true;
  statusTexto.textContent = 'Vez do jogador: X';
  statusTexto.classList.remove('vitoria', 'empate');
  elementoTabuleiro.classList.remove('jogo-encerrado');

  for (let i = 0; i < casas.length; i++) {
    casas[i].textContent = '';
    casas[i].classList.remove('x', 'o', 'ocupada', 'vencedora');
    casas[i].setAttribute('aria-label', 'Casa ' + (i + 1));
  }
}

// === Função para zerar o placar e reiniciar a partida ===
function zerarPlacar() {
  placar.X = 0;
  placar.O = 0;
  placar.empates = 0;
  atualizarPlacar();
  reiniciarJogo();
}

// === Eventos com addEventListener ===
for (let i = 0; i < casas.length; i++) {
  casas[i].addEventListener('click', lidarComClique);
}

botaoReiniciar.addEventListener('click', reiniciarJogo);
botaoZerar.addEventListener('click', zerarPlacar);
document.addEventListener('keydown', lidarComTeclado);
