# Jogo da Velha

Um jogo da velha clássico desenvolvido com HTML, CSS e JavaScript puro (sem bibliotecas ou frameworks), criado para a avaliação C3 da disciplina de Desenvolvimento Web.

## Link do jogo publicado

- **GitHub Pages:** https://nathanlc-2511.github.io/jogo_da_velha/
- **Repositório:** https://github.com/NathanLC-2511/jogo_da_velha

## Como jogar

1. O jogador **X** sempre inicia a partida.
2. Clique em uma casa vazia do tabuleiro — ou pressione as teclas de **1 a 9** no teclado — para fazer sua jogada.
3. Os jogadores se alternam automaticamente entre **X** e **O**.
4. Vence quem completar primeiro uma linha, coluna ou diagonal (as casas vencedoras ficam destacadas em verde).
5. Se todas as 9 casas forem preenchidas sem vencedor, a partida termina em empate.
6. O placar acumula as vitórias de **X**, os **Empates** e as vitórias de **O** durante a sessão.
7. Clique em **Nova Partida** (ou pressione a tecla **R**) para reiniciar o tabuleiro sem recarregar a página.
8. Clique em **Zerar Placar** para limpar a pontuação acumulada e começar uma nova série.


- Alternância automática de turnos entre **X** e **O**
- Verificação de vitória nas 8 combinações possíveis (linhas, colunas e diagonais) e detecção de empate
- Destaque visual nas casas da combinação vencedora
- Placar contínuo de vitórias e empates com opção de zerar
- Reinício de partida por código (sem recarregar a página)
- Suporte a mouse, toque e teclado (teclas `1`–`9` e `R`, além de navegação por `Tab`)
- Layout responsivo adaptado para telas maiores e celulares

## Estrutura do projeto

```text
jogo_da_velha/
├── index.html      # Estrutura da página e do tabuleiro
├── css/
│   └── estilo.css  # Estilização, destaques e responsividade
├── js/
│   └── jogo.js     # Lógica do jogo, estado, placar e eventos DOM
└── README.md       # Documentação do projeto
```

## Declaração de uso de inteligência artificial

Foi utilizado o assistente de IA **Antigravity (Google)** durante o desenvolvimento do projeto para:

- **Estruturação inicial (`css/estilo.css` e `js/jogo.js`)**: auxiliar na estilização do tabuleiro em grid e configuração inicial da manipulação do DOM com `addEventListener`.
- **Lógica do jogo (`js/jogo.js`)**: auxílio na implementação da verificação de vitória, detecção de empate, controle de placar e suporte a atalhos de teclado.
- **Refinamento visual e documentação (`css/estilo.css` e `README.md`)**: ajustes de responsividade para dispositivos móveis, destaque visual das casas vencedoras e organização deste README.
