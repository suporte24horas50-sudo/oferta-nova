# Método Amigurumi & Crochê Criativo

## Objetivo
Apresentar a oferta digital de Amigurumi e Crochê Criativo com uma página de vendas mobile-first, clara e visualmente alinhada à referência escura em grafite e verde.

## Projeto de destino
- Lovable: Moldesparaonatal
- Project ID: `2fcf877f-ab6c-4a9c-9ee9-b8d6df0b2ea3`
- GitHub repository editável nesta conexão: `suporte24horas50-sudo/oferta-nova`
- Branch principal: `main`
- A associação do remoto com o projeto Lovable deve ser confirmada no painel Git da Lovable.

## Estrutura ativa
- Rota: `src/routes/index.tsx`
- Landing page: `src/components/landing/AmigurumiLanding.tsx`
- Dados da oferta: `src/config/offer.ts`
- Mídia: `src/components/landing/amigurumiMedia.ts` e `src/assets/croche-*.asset.json`
- Estilos: `src/styles.css`
- Rastreamento: `src/lib/tracking/`

## Condições comerciais confirmadas
- Plano Básico: R$ 19,90, com 6 meses de acesso.
- Plano Completo: R$ 37,90, com acesso vitalício e atualizações.
- Garantia informada: 7 dias.
- Os links de checkout ainda não foram fornecidos; os campos permanecem vazios.
- Não mostrar escassez, avaliações, contagem de alunos ou resultados não comprovados.

## Regras de integridade
- Não reutilizar checkout de outras ofertas.
- Não disparar `Purchase` no front-end.
- Preservar Meta Pixel ID `1696434565234298`, UTMify e Microsoft Clarity sem duplicação.
- Exibir depoimentos somente quando reais e autorizados.
- Não misturar conteúdo de Natal, marmitas, cubas ou outras ofertas.
- Manter imagens ilustrativas identificadas como ilustração quando não forem fotos de alunas.

## Estado da implementação
- [x] Página de Amigurumi ligada à rota inicial.
- [x] Dados de planos, bônus, entregáveis e FAQ revisados.
- [x] Tema escuro e verde aplicado.
- [x] Testes e build aprovados no GitHub Actions (39 testes aprovados em 10/12/2026, horário de Fortaleza).
- [x] README, nome do pacote, lockfile, favicon e documentação atualizados.
- [x] Metadados de identificação do projeto adicionados ao repositório.
- [x] Checkout sem link mostra aviso, não dispara InitiateCheckout e não redireciona.
- [ ] Inserir os dois links novos de checkout da Cakto (ainda não fornecidos).
- [ ] Confirmar vínculo remoto `oferta-nova` ↔ projeto Moldesparaonatal no painel Git da Lovable.
- [ ] Revisar visualmente o preview mobile e desktop.
- [ ] Publicar a página depois da configuração dos checkouts e da conferência visual.
