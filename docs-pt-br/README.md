# Zeus Shop

> Plataforma de e-commerce completa construída para demonstrar domínio de engenharia de software — do planejamento ao deploy em produção.

---

## Arquitetura

Monolito Modular com **NestJS**, **PostgreSQL**, **Redis** e **BullMQ**.  
Todas as decisões arquiteturais estão documentadas em [`/docs/adr`](./docs/adr).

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

## O que esse projeto cobre

| Etapa | Descrição |
|---|---|
| Requisitos | Funcionais, não-funcionais e User Stories |
| System Design | Arquitetura, fluxos e decisões (ADRs) |
| Infraestrutura | Docker, Docker Compose, variáveis de ambiente |
| Autenticação | JWT com Access + Refresh Token, RBAC |
| Catálogo | Produtos, categorias, busca, filtros, cache Redis |
| Carrinho | Carrinho anônimo + autenticado com Redis |
| Pagamento | Stripe com Webhooks e idempotência |
| Pedidos | State machine, filas assíncronas com BullMQ |
| Testes | Unitários, integração e E2E |
| CI/CD | GitHub Actions com deploy automatizado |
| Monitoramento | Grafana + Prometheus + logs estruturados |
| Segurança | OWASP Top 10, Rate Limiting, Helmet |

---

## Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/zeus-shop.git
cd zeus-shop

# Copie as variáveis de ambiente
cp .env.example .env

# Suba os containers
docker-compose up -d

# Instale as dependências
npm install

# Rode as migrations
npx prisma migrate dev

# Inicie o servidor
npm run start:dev
```

---

## Como rodar os testes

```bash
# Testes unitários
npm run test

# Testes com cobertura
npm run test:cov

# Testes de integração
npm run test:integration

# Testes E2E
npm run test:e2e
```

---

## Documentação da API

Com o servidor rodando, acesse:  
`http://localhost:3000/api/docs` (Swagger UI)

---

## 📋 Documentação técnica

| Documento | Descrição |
|---|---|
| [Requisitos](./docs/requirements.md) | Requisitos funcionais e não-funcionais |
| [User Stories](./docs/user-stories.md) | Histórias de usuário por persona |
| [System Design](./docs/system-design.md) | Arquitetura e fluxos do sistema |
| [ADR-001](./docs/adr/ADR-001-monolito-modular.md) | Por que Monolito Modular |
| [ADR-002](./docs/adr/ADR-002-postgresql-redis.md) | Por que PostgreSQL + Redis |
| [ADR-003](./docs/adr/ADR-003-stripe-pagamento.md) | Por que Stripe |

---

## Roadmap

- [x] Fase 0 — Planejamento e documentação
- [ ] Fase 1 — Configuração do ambiente
- [ ] Fase 2 — Autenticação e autorização
- [ ] Fase 3 — Catálogo de produtos
- [ ] Fase 4 — Carrinho e pedidos
- [ ] Fase 5 — Pagamento com Stripe
- [ ] Fase 6 — Testes completos
- [ ] Fase 7 — CI/CD
- [ ] Fase 8 — Monitoramento
- [ ] Fase 9 — Segurança
- [ ] Fase 10 — Deploy e documentação final

---

## Stack Tecnológica

| Camada | Tecnologia |
|---|---|
| Frontend | Next.js (React) |
| Backend | NestJS (Node.js) |
| Banco Relacional | PostgreSQL |
| Cache / Filas | Redis + BullMQ |
| ORM | Prisma |
| Autenticação | JWT + Refresh Token |
| Pagamento | Stripe |
| Storage | AWS S3 |
| Containerização | Docker + Docker Compose |
| CI/CD | GitHub Actions |
| Monitoramento | Grafana + Prometheus |
| Testes | Jest + Supertest + Cypress |

---

*Projeto desenvolvido como portfolio de engenharia de software.*
