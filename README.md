# Landing Page — Detecção de Infiltração | Alexandro Lira

Página estática desenvolvida em HTML5, CSS3 e JavaScript puro, preparada para publicação no GitHub Pages.

## Arquivos

- `index.html` — estrutura e conteúdo da página.
- `style.css` — identidade visual, layout e responsividade.
- `script.js` — links do WhatsApp, validação do formulário e montagem da mensagem.

## Como visualizar localmente

1. Baixe ou extraia os arquivos.
2. Mantenha os três arquivos na mesma pasta.
3. Abra `index.html` no navegador.

Para uma experiência mais próxima da publicação, use a extensão Live Server do VS Code ou um servidor local simples.

## Publicação no GitHub Pages

1. Crie um repositório no GitHub, por exemplo `landing-infiltracao`.
2. Envie `index.html`, `style.css` e `script.js` diretamente para a raiz do repositório.
3. Acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`.
6. Salve e aguarde a publicação.

O GitHub exibirá o endereço público da página na própria área Pages.

## WhatsApp

O número configurado é **(71) 98705-5787**. Todos os botões levam ao link exclusivo da Landing Page de infiltração:

`https://wa.me/5571987055787?text=Ol%C3%A1%21%20Encontrei%20seu%20contato%20pela%20Landing%20Page%20de%20infiltra%C3%A7%C3%A3o%20e%20gostaria%20de%20solicitar%20um%20atendimento`

O formulário não envia dados para servidor nem armazena informações. Ele valida os campos no navegador e abre o WhatsApp com uma mensagem preenchida. O visitante ainda precisa revisar e tocar em enviar no WhatsApp.

## Imagens reais

Para inserir fotografias reais posteriormente:

- Substitua o bloco `.about-placeholder` por uma imagem real de Alexandro.
- Substitua os blocos `.gallery-slot` por fotografias autorizadas de inspeções e equipamentos.
- Se adicionar imagens, use textos alternativos (`alt`) descritivos e mantenha os arquivos em uma pasta, por exemplo `assets/`.

A arte conceitual da primeira dobra é construída em CSS e não representa uma fotografia de atendimento. Não foram criadas avaliações, clientes ou registros fictícios. A seção de depoimentos foi omitida até que existam avaliações reais para publicar.

## Personalização

- Cores e estilos: `style.css`, no bloco `:root`.
- Número e link de WhatsApp: `script.js`, nas constantes `WHATSAPP_NUMBER` e `LANDING_PAGE_LINK`.
- Conteúdo: `index.html`.

## Observações

- A página não utiliza frameworks, bibliotecas de interface, backend ou banco de dados.
- A fonte DM Sans é carregada pelo Google Fonts; se a conexão externa não estiver disponível, o navegador utiliza Arial como alternativa.
- O formulário utiliza a validação nativa do navegador.
- A página inclui meta description, Open Graph básico, hierarquia de títulos, navegação por âncoras, rótulos de formulário e suporte a `prefers-reduced-motion`.
