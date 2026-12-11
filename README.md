# Método Amigurumi & Crochê Criativo

Página de vendas digital para o Método Amigurumi & Crochê Criativo.

## Projeto Lovable de destino

- **Projeto:** Moldesparaonatal
- **ID:** `2fcf877f-ab6c-4a9c-9ee9-b8d6df0b2ea3`
- **Editor:** https://lovable.dev/projects/2fcf877f-ab6c-4a9c-9ee9-b8d6df0b2ea3
- **Prévia:** https://id-preview--2fcf877f-ab6c-4a9c-9ee9-b8d6df0b2ea3.lovable.app
- **Status consultado em 10/12/2026:** projeto `ready`, ainda não publicado.

> Este repositório é a cópia de código preparada para o projeto Moldesparaonatal. A integração entre este repositório `oferta-nova` e o projeto Lovable deve ser confirmada na área Git da Lovable antes de assumir que todo push sincroniza o editor. Os arquivos da rota principal, da oferta, da página e da mídia foram conferidos entre as duas fontes; a sincronização integral dos metadados e da publicação não está confirmada.

## Repositório

- **GitHub:** `suporte24horas50-sudo/oferta-nova`
- **Branch principal:** `main`
- **Pacote:** `metodo-amigurumi-croche`

Este repositório não deve ser reutilizado por outras ofertas ou projetos.

## Oferta atual

| Plano | Preço | Acesso |
|---|---:|---|
| Básico | R$ 19,90 | 6 meses |
| Completo | R$ 37,90 | Vitalício + atualizações |

Os links de checkout ainda não foram fornecidos. Eles ficam vazios em `src/config/offer.ts` intencionalmente. Não reutilize links Cakto de ofertas anteriores.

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

O GitHub Actions executa os testes e o build ao enviar alterações para `main`, abrir um pull request ou disparar o workflow manualmente.

## Pendências para venda/publicação

1. Inserir os dois links de checkout novos da Cakto em `src/config/offer.ts` (pendência externa; nenhum link foi fornecido ainda).
2. Testar os dois botões e o rastreamento UTM/InitiateCheckout depois de inserir os links.
3. Conferir a página no celular e no desktop.
4. Confirmar no painel Git da Lovable que o projeto Moldesparaonatal está ligado a este repositório e à branch `main`.
5. Publicar o projeto na Lovable e, só então, definir os metadados canônicos com o domínio público confirmado.
