# System Design — Zeus Shop

## 1. Visão Geral

O Zeus Shop é uma plataforma de e-commerce construída como Monolito Modular.  
A escolha foi baseada no contexto do projeto: time de 1 pessoa, prazo de ~2,5 meses e foco em aprendizado progressivo.

---

## 2. Perguntas que guiaram as decisões

| Pergunta | Resposta |
|---|---|
| Quantos usuários simultâneos esperados? | ~100 a 1.000 |
| O sistema precisa ser 24/7? | Sim |
| Tem partes que escalam diferente? | Sim (catálogo e pagamento têm mais tráfego) |
| Tamanho do time? | 1 pessoa |
| Prazo? | ~2,5 meses |

---

## 3. Arquitetura — Monolito Modular

O sistema é dividido em módulos independentes dentro de uma única aplicação.  
Cada módulo tem sua própria responsabilidade e não acessa o banco de dados de outro módulo diretamente.

```
src/
├── modules/
│   ├── auth/
│   ├── users/
│   ├── products/
│   ├── categories/
│   ├── cart/
│   ├── orders/
│   ├── payments/
│   └── notifications/
```

---

## 4. Diagrama de Arquitetura

```
                        ┌─────────────┐
                        │   Next.js   │  ← Frontend
                        │  (Browser)  │
                        └──────┬──────┘
                               │ HTTPS
                        ┌──────▼──────┐
                        │   NestJS    │  ← API (Monolito Modular)
                        │     API     │
                        └──────┬──────┘
               ┌───────────────┼───────────────┐
               │               │               │
        ┌──────▼─────┐  ┌──────▼─────┐  ┌─────▼──────┐
        │ PostgreSQL │  │   Redis    │  │   BullMQ   │
        │  (dados)   │  │  (cache/   │  │  (filas)   │
        └────────────┘  │  carrinho) │  └─────┬──────┘
                        └────────────┘        │
                                       ┌──────▼──────┐
                                       │   Workers   │
                                       └─────────────┘

        Serviços externos:
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │  Stripe  │  │  AWS S3  │  │   SMTP   │
        └──────────┘  └──────────┘  └──────────┘
```

---

## 5. Arquitetura em Camadas

Dentro de cada módulo, o código segue uma arquitetura em camadas:

```
HTTP Request
     │
     ▼
┌─────────────┐
│  Controller │  → recebe a requisição, valida o formato (DTOs)
└─────────────┘
     │
     ▼
┌─────────────┐
│   Service   │  → contém a lógica de negócio
└─────────────┘
     │
     ▼
┌─────────────┐
│ Repository  │  → faz as queries no banco via Prisma
└─────────────┘
     │
     ▼
┌─────────────┐
│  Database   │  → PostgreSQL / Redis
└─────────────┘
```

**Regra:** cada camada só se comunica com a camada imediatamente abaixo.  
Controller nunca acessa o banco diretamente.

---

## 6. Banco de Dados

### PostgreSQL — Dados relacionais e transacionais
**Usado para:** usuários, produtos, pedidos, pagamentos, endereços

**Motivo:**
- Pedidos precisam de transações ACID
- Dados têm relacionamentos claros
- Consistência é crítica em dados financeiros

### Redis — Cache e dados temporários
**Usado para:** carrinho, sessões, rate limiting, blacklist de tokens, filas

**Motivo:**
- Carrinho muda constantemente — não precisa de persistência forte
- Cache de listagem de produtos evita queries repetidas
- Extremamente rápido para leitura/escrita simples

### Regra de decisão de banco:
```
Precisa de transações / relacionamentos / consistência forte?
├── Sim → PostgreSQL
└── Não
    ├── Velocidade extrema / cache / temporário? → Redis
    ├── Busca full-text avançada? → Elasticsearch
    ├── Documentos flexíveis sem schema? → MongoDB
    └── Dados de série temporal? → InfluxDB
```

---

## 7. Fluxos Principais

### 7.1 Fluxo de Compra

```
Comprador                 API                    Serviços Externos
    │                      │                            │
    │── POST /checkout ───>│                            │
    │                      │── valida carrinho          │
    │                      │── reserva estoque          │
    │                      │── cria pedido (PENDING)    │
    │                      │── cria PaymentIntent ─────>│ Stripe
    │                      │<─ retorna client_secret ───│
    │<─ retorna checkout ──│                            │
    │                      │                            │
    │── confirma pagamento ──────────────────────────>  │ Stripe
    │                      │<── webhook: paid ──────────│
    │                      │── atualiza pedido (PAID)   │
    │                      │── debita estoque           │
    │                      │── envia email ────> Fila ──> Worker
    │<─ email confirmação ─│                            │
```

### 7.2 Fluxo de Cache de Produtos

```
GET /products
      │
      ▼
Tem no Redis? ── SIM ──→ retorna do cache (< 100ms)
      │
     NÃO
      │
      ▼
Busca no PostgreSQL
      │
      ▼
Salva no Redis (TTL: 5 min)
      │
      ▼
Retorna para o usuário
```

### 7.3 Fluxo de Autenticação

```
Login
  │── valida senha (bcrypt)
  │── gera access_token  (JWT, 15min)
  │── gera refresh_token (JWT, 7 dias)
  │── salva refresh_token no Redis
  └── retorna ambos os tokens

Request autenticado
  │── verifica access_token
  │   ├── válido → segue
  │   └── expirado → retorna 401

Renovação
  │── recebe refresh_token
  │── verifica se está no Redis (não foi revogado)
  │── gera novo access_token
  └── retorna novo access_token

Logout
  └── remove refresh_token do Redis (invalidação imediata)
```

### 7.4 State Machine do Pedido

```
PENDING ──(pagamento aprovado)──→ PAID
   │                                │
   └──(cancelado)──→ CANCELLED      └──→ SHIPPED ──→ DELIVERED
                                    │
                                    └──(cancelado)──→ CANCELLED
```

---

## 8. Serviços Externos

| Serviço | Uso | Motivo da escolha |
|---|---|---|
| Stripe | Processamento de pagamentos | API excelente, amplamente usado no mercado |
| AWS S3 | Storage de imagens de produtos | Escalável, barato e padrão de mercado |
| SMTP (SendGrid/SES) | Envio de emails transacionais | Confiável e com bom free tier |

---

## 9. Decisões Arquiteturais

Todas as decisões estão documentadas em `/docs/adr`:

| ADR | Decisão |
|---|---|
| [ADR-001](./adr/ADR-001-monolito-modular.md) | Monolito Modular ao invés de Microsserviços |
| [ADR-002](./adr/ADR-002-postgresql-redis.md) | PostgreSQL + Redis como bancos de dados |
| [ADR-003](./adr/ADR-003-stripe-pagamento.md) | Stripe como provedor de pagamento |
