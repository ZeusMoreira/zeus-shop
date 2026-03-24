# User Stories — Zeus Shop

> **Formato:** `Como [persona], quero [ação] para [benefício]`  
> **Critérios de aceite:** condições que definem quando a história está concluída.

---

## Persona 1 — Comprador

### Autenticação

**US-01 — Cadastro**
> Como comprador, quero me cadastrar com nome, email e senha para ter acesso à plataforma.

**Critérios de aceite:**
- [ ] Email deve ser único no sistema
- [ ] Senha deve ter no mínimo 8 caracteres, 1 número e 1 caractere especial
- [ ] Deve receber email de boas-vindas após cadastro
- [ ] Não deve ser possível cadastrar com email já existente

---

**US-02 — Login**
> Como comprador, quero fazer login com email e senha para acessar minha conta.

**Critérios de aceite:**
- [ ] Deve retornar access token válido por 15 minutos
- [ ] Deve retornar refresh token válido por 7 dias
- [ ] Após 5 tentativas erradas, bloquear por 15 minutos
- [ ] Mensagem de erro genérica ("credenciais inválidas") — nunca indicar qual campo está errado

---

**US-03 — Recuperação de senha**
> Como comprador, quero recuperar minha senha via email para não perder acesso à conta.

**Critérios de aceite:**
- [ ] Deve enviar email com link de redefinição válido por 1 hora
- [ ] Link deve ser de uso único
- [ ] Após redefinir, todos os tokens ativos devem ser invalidados

---

### Catálogo

**US-04 — Listagem de produtos**
> Como comprador, quero ver uma lista de produtos disponíveis para encontrar o que desejo comprar.

**Critérios de aceite:**
- [ ] Exibir nome, imagem, preço e avaliação média
- [ ] Paginação de 20 produtos por página
- [ ] Ordenação por: mais relevante, menor preço, maior preço, mais novo
- [ ] Não exibir produtos com estoque zerado (ou exibir como "indisponível")

---

**US-05 — Busca de produtos**
> Como comprador, quero buscar produtos por nome ou descrição para encontrar rapidamente o que preciso.

**Critérios de aceite:**
- [ ] Busca deve ser case-insensitive
- [ ] Retornar resultados parciais (ex: "teni" encontra "tênis")
- [ ] Exibir mensagem amigável quando não houver resultados
- [ ] Busca deve responder em menos de 500ms

---

**US-06 — Filtro de produtos**
> Como comprador, quero filtrar produtos por categoria e faixa de preço para refinar minha busca.

**Critérios de aceite:**
- [ ] Filtrar por uma ou mais categorias simultaneamente
- [ ] Filtrar por preço mínimo e/ou máximo
- [ ] Filtros devem ser combináveis entre si
- [ ] URL deve refletir os filtros aplicados (para compartilhar)

---

**US-07 — Detalhe do produto**
> Como comprador, quero ver a página de detalhe de um produto para tomar a decisão de compra.

**Critérios de aceite:**
- [ ] Exibir: nome, descrição completa, preço, imagens, estoque disponível, avaliações
- [ ] Exibir produtos relacionados da mesma categoria
- [ ] Indicar claramente se o produto está indisponível

---

### Carrinho

**US-08 — Adicionar ao carrinho**
> Como comprador, quero adicionar produtos ao carrinho para comprá-los depois.

**Critérios de aceite:**
- [ ] Deve ser possível adicionar sem estar logado (carrinho anônimo)
- [ ] Ao fazer login, carrinho anônimo deve ser mesclado com o carrinho do usuário
- [ ] Não permitir adicionar quantidade maior que o estoque disponível
- [ ] Exibir contador de itens no ícone do carrinho

---

**US-09 — Gerenciar carrinho**
> Como comprador, quero alterar quantidades e remover itens do carrinho para ajustar minha compra.

**Critérios de aceite:**
- [ ] Atualizar preço total ao alterar quantidade
- [ ] Alertar se item ficou indisponível desde que foi adicionado
- [ ] Exibir subtotal por item e total geral
- [ ] Carrinho deve persistir por 7 dias

---

### Checkout e Pedidos

**US-10 — Finalizar compra**
> Como comprador, quero finalizar minha compra informando endereço e pagamento para receber meu pedido.

**Critérios de aceite:**
- [ ] Deve ser possível selecionar endereço salvo ou cadastrar novo
- [ ] Exibir resumo do pedido antes de confirmar
- [ ] Processar pagamento via cartão de crédito (Stripe)
- [ ] Estoque deve ser reservado ao iniciar o checkout e debitado ao confirmar pagamento
- [ ] Enviar email de confirmação com número do pedido

---

**US-11 — Acompanhar pedido**
> Como comprador, quero acompanhar o status do meu pedido para saber quando vou receber.

**Critérios de aceite:**
- [ ] Exibir histórico de status com data e hora de cada mudança
- [ ] Notificar por email a cada mudança de status
- [ ] Status visíveis: Aguardando pagamento → Pago → Em separação → Enviado → Entregue

---

**US-12 — Histórico de pedidos**
> Como comprador, quero ver meu histórico de pedidos para consultar compras anteriores.

**Critérios de aceite:**
- [ ] Listar pedidos do mais recente para o mais antigo
- [ ] Exibir: número do pedido, data, total e status atual
- [ ] Permitir acessar o detalhe de cada pedido

---

## Persona 2 — Vendedor

**US-13 — Cadastro de produto**
> Como vendedor, quero cadastrar novos produtos para disponibilizá-los na plataforma.

**Critérios de aceite:**
- [ ] Campos obrigatórios: nome, descrição, preço, estoque, categoria, ao menos 1 imagem
- [ ] Upload de até 5 imagens por produto
- [ ] Produto criado fica com status "Em análise" até aprovação do admin
- [ ] Validar que preço é maior que zero e estoque é inteiro não-negativo

---

**US-14 — Gerenciar produtos**
> Como vendedor, quero editar e desativar meus produtos para manter o catálogo atualizado.

**Critérios de aceite:**
- [ ] Só pode editar/desativar produtos próprios
- [ ] Ao desativar, produto some do catálogo mas histórico de pedidos é mantido
- [ ] Alteração de preço não afeta pedidos já realizados

---

**US-15 — Gerenciar pedidos recebidos**
> Como vendedor, quero visualizar e atualizar o status dos pedidos dos meus produtos para gerenciar as entregas.

**Critérios de aceite:**
- [ ] Visualizar apenas pedidos que contêm seus produtos
- [ ] Poder atualizar status para: "Em separação" e "Enviado" (com código de rastreio)
- [ ] Não pode cancelar pedido já enviado

---

**US-16 — Dashboard de vendas**
> Como vendedor, quero ver um resumo das minhas vendas para acompanhar meu desempenho.

**Critérios de aceite:**
- [ ] Exibir: total vendido no mês, número de pedidos, produto mais vendido
- [ ] Gráfico de vendas dos últimos 30 dias
- [ ] Filtrar por período

---

## Persona 3 — Admin

**US-17 — Aprovar produtos**
> Como admin, quero aprovar ou rejeitar produtos cadastrados por vendedores para garantir a qualidade do catálogo.

**Critérios de aceite:**
- [ ] Visualizar fila de produtos "Em análise"
- [ ] Ao rejeitar, informar motivo que será enviado ao vendedor por email
- [ ] Produto aprovado fica visível imediatamente no catálogo

---

**US-18 — Gerenciar usuários**
> Como admin, quero visualizar, bloquear e desbloquear usuários para manter a segurança da plataforma.

**Critérios de aceite:**
- [ ] Buscar usuário por nome ou email
- [ ] Ao bloquear, usuário perde acesso imediatamente (tokens invalidados)
- [ ] Registrar log de quem bloqueou, quando e por quê

---

**US-19 — Painel geral**
> Como admin, quero ver métricas gerais da plataforma para monitorar a saúde do negócio.

**Critérios de aceite:**
- [ ] Exibir: usuários ativos, pedidos do dia, receita do mês, taxa de conversão
- [ ] Alertas visuais para pedidos parados há mais de 48h
- [ ] Dados atualizados a cada 5 minutos

---

## Resumo Geral

| ID | Persona | Módulo | Prioridade |
|---|---|---|---|
| US-01 a 03 | Comprador | Auth | 🔴 Alta |
| US-04 a 07 | Comprador | Catálogo | 🔴 Alta |
| US-08 a 09 | Comprador | Carrinho | 🔴 Alta |
| US-10 a 12 | Comprador | Pedidos | 🔴 Alta |
| US-13 a 16 | Vendedor | Produtos/Pedidos | 🟡 Média |
| US-17 a 19 | Admin | Gestão | 🟡 Média |
