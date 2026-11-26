# Social Media Sports 2.0 — Landing Page

Página de vendas do curso **Social Media Sports 2.0**. Site estático (HTML, CSS e JavaScript puros), sem build.

## Estrutura

```
index.html   → estrutura e textos da página
style.css    → visual, cores, fontes e responsividade
script.js    → animações, notificações, galeria e link do checkout
assets/      → logo, foto do mentor, avatar e artes dos alunos
```

## Publicar no Cloudflare Pages

1. Envie o conteúdo desta pasta para um repositório no GitHub (o `index.html` precisa ficar na raiz do repositório).
2. No painel da Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** e escolha o repositório.
3. Em **Build settings**:
   - Framework preset: **None**
   - Build command: *(deixe vazio)*
   - Build output directory: `/`
4. Clique em **Save and Deploy**.

A cada novo commit no GitHub, a Cloudflare publica a versão atualizada automaticamente.

## Ajustes rápidos

- **Link do checkout:** no início do `script.js` (`CHECKOUT_URL`).
- **Preço e parcelas:** no `index.html`, atributos `data-installments`, `data-installment` e `data-cash` logo abaixo do comentário `PREÇO`.
