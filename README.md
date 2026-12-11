# Método Amigurumi & Crochê Criativo

Página de vendas digital para o Método Amigurumi & Crochê Criativo.

## Projeto Lovable vinculado

- **Projeto:** Moldesparaonatal
- **ID:** `2fcf877f-ab6c-4a9c-9ee9-b8d6df0b2ea3`
- **Editor:** https://lovable.dev/projects/2fcf877f-ab6c-4a9c-9ee9-b8d6df0b2ea3
- **Prévia:** https://id-preview--2fcf877f-ab6c-4a9c-9ee9-b8d6df0b2ea3.lovable.app
- **Status de publicação (checado em 10/12/2026):** ainda não publicado
- **Branch principal:** `main`

Este repositório contém a rota principal e a landing page de Amigurumi e Crochê. Não deve ser reutilizado por outros projetos/ofertas da conta.

## Oferta atual

| Plano | Preço | Acesso |
|---|---:|---|
| Básico | R$ 19,90 | 6 meses |
| Completo | R$ 37,90 | Vitalício + atualizações |

Os links de checkout ainda não foram configurados. Eles ficam vazios em `src/config/offer.ts` intencionalmente. Não reutilize links Cakto de ofertas anteriores.

## Configuração importante

- Nome do produto, preços, bônus, entregáveis, FAQ, termos e avaliações: `src/config/offer.ts`.
- Landing page ativa: `src/components/landing/AmigurumiLanding.tsx`.
- Rota inicial: `src/routes/index.tsx`.
- Mídia de Amigurumi/Crochê: `src/components/landing/amigurumiMedia.ts` e `src/assets/croche-*.asset.json`.
- Estilos: `src/styles.css`.
- Meta Pixel: ID `1696434565234298`.
- UTMify e Microsoft Clarity permanecem carregados uma única vez em `src/routes/__root.tsx`.
- O site não dispara o evento `Purchase`; a confirmação de compra deve vir do provedor de pagamento.
- Avaliações só podem ser publicadas quando forem reais e autorizadas.

## Desenvolvimento local

Requer Bun.

```sh
bun install --frozen-lockfile
bun run dev
```

## Validação

```sh
bun run test
bun run build
```

O GitHub Actions executa os testes e o build ao enviar alterações para `main` ou abrir um pull request.

## Publicação e checkouts

Antes de anunciar a oferta:
1. Configurar os dois checkouts novos na Cakto em `src/config/offer.ts`.
2. Testar os botões e o rastreamento UTM/InitiateCheckout.
3. Conferir a página no celular e no desktop.
4. Publicar o projeto Moldesparaonatal na Lovable.
5. Confirmar a URL pública e atualizar os metadados canônicos se o domínio mudar.
