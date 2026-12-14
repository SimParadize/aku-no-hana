# Aku no Hana, app para celular

Este pacote transforma o tracker em um app instalável (PWA). Ele abre em tela cheia, com ícone na tela inicial, e funciona sem internet depois da primeira abertura.

## 1. Colocar os arquivos no repositório

No repositório `SimParadize/aku-no-hana`, coloque na **raiz** estes arquivos:

- `index.html`
- `manifest.webmanifest`
- `sw.js`
- `icon-192.png`
- `icon-512.png`
- `icon.svg`
- `icon-192-maskable.png`
- `icon-512-maskable.png`

Se já existir um `index.html` no repositório, substitua pelo deste pacote. **Não apague a pasta `paginas/`**, ela tem as imagens publicadas.

Pode usar "Add file > Upload files" no próprio GitHub.

## 2. Ativar o GitHub Pages (se ainda não estiver ativo)

Repositório > **Settings** > **Pages** > em *Build and deployment*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e clique em **Save**.

O endereço será:

`https://simparadize.github.io/aku-no-hana/`

## 3. Instalar no celular

**Android (Chrome):** abra o endereço, toque em **⋮** > **Instalar app** (ou **Adicionar à tela inicial**).

**iPhone (Safari):** abra o endereço **no Safari** (outros navegadores não instalam no iPhone), toque em **Compartilhar** > **Adicionar à Tela de Início**.

## Observações importantes

- **Primeira abertura com internet.** Depois, o app abre mesmo sem internet. Para receber uma atualização, abra o app com internet.
- **Os dados ficam no navegador do aparelho.** Progresso, marcadores e imagens importadas não se sincronizam sozinhos entre celular e computador. Use **Backup** (copia o texto) para guardar, e **Publicar** para que o site mostre as páginas em outros aparelhos.
- **As imagens não entram no Backup.** Para guardá-las, mantenha as pastas originais no seu computador.
- **Publicar** pede o token pessoal do GitHub em **Configurar publicação**. O token fica só no aparelho onde você o digitou. Não coloque o token em nenhum arquivo do repositório.
- **Importar pasta de capítulo** pode não funcionar no iPhone. Nesse caso, use **Páginas avulsas** e selecione as imagens de uma vez.
- **Não é um app da Play Store nem da App Store.** É um app instalado pelo navegador, com o mesmo funcionamento.

## Removedor de texto de mangá

Na barra do topo, toque em **Removedor de texto**, digite a senha e o removedor abre em tela cheia. Para sair, toque em **← Voltar** (canto inferior direito). Depois de digitar a senha uma vez, ela não é pedida de novo enquanto o app estiver aberto.

Digitar `#editor` no fim do endereço também pede a senha.

A senha não fica escrita em nenhum arquivo: no código do app só existe o resumo SHA-256 dela. O "Modo editor" usa outra senha, separada.
