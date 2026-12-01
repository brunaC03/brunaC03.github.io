# Entre a Vitória e a Glória

Jogo educativo em pixel art sobre os Jogos Olímpicos da Grécia Antiga.
Tema da pesquisa: **o esporte como instrumento de prestígio social**, ou seja, como as vitórias olímpicas construíam a reputação de atletas e de suas cidades.

## Arquivos

```
index.html          estrutura da página
style.css           identidade visual (HUD, caixas de diálogo, modo projetor)
script.js           lógica do jogo (telas, pontuação, equipes, cronômetro, conquistas, salvamento)
assets/data.js      todo o conteúdo histórico: personagens, fases, questões, decisões, fontes
assets/pixel.js     motor de pixel art: 5 cenários animados, retratos, ícones e partículas
assets/audio.js     efeitos sonoros e trilha chiptune gerados no navegador (Web Audio)
```

Não há imagens nem sons externos: toda a arte e a música são geradas em código e são originais.
Para corrigir ou ampliar um texto, edite `assets/data.js`.

## Como jogar

1. Abra `index.html` em um navegador (Chrome, Edge, Firefox ou Safari). Não precisa instalar nada.
2. Conecte o computador ao projetor e ative o **Modo projetor** (tecla `P`) e a **tela cheia** (tecla `F`).
3. Escolha de 1 a 4 equipes. A vez passa automaticamente a cada desafio.

### Atalhos do apresentador

| Tecla | Ação |
|---|---|
| `1`–`4` ou `A`–`D` | escolher alternativa |
| `Enter` | continuar |
| `P` | modo projetor |
| `F` | tela cheia |
| `S` | placar |
| `M` | efeitos sonoros |
| `T` | pausar o cronômetro |
| `H` | opções e atalhos |
| `Esc` | fechar janela |

O progresso fica salvo no navegador. Use **Continuar partida** na tela inicial para retomar.

## Publicar gratuitamente

### Opção 1: Netlify Drop (mais rápida, sem conta de programador)
1. Acesse https://app.netlify.com/drop
2. Arraste a pasta inteira do jogo para a página.
3. Copie o link gerado (algo como `https://nome-aleatorio.netlify.app`). Criando uma conta gratuita, o link fica permanente e pode ser renomeado.

### Opção 2: GitHub Pages
1. Crie um repositório público no GitHub (por exemplo, `entre-a-vitoria`).
2. Envie todos os arquivos desta pasta mantendo a estrutura (`Add file → Upload files`).
3. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em um ou dois minutos o jogo estará em `https://SEU-USUARIO.github.io/entre-a-vitoria/`.

## Observações técnicas

- As fontes tipográficas vêm do Google Fonts. Sem internet, o jogo funciona normalmente com fontes do sistema.
- O áudio só começa depois do primeiro clique, por regra dos navegadores.
- O salvamento é local: cada navegador guarda a sua própria partida.
- "128-bit" aqui é uma direção de estilo: pixel art detalhada, com paleta ampla e animações, desenhada em resolução interna de 320 × 120 e ampliada sem suavização.
