# ADR-002 — PostgreSQL + Redis como bancos de dados

**Data:** 2026-03-24   
**Status:** ✅ Aceito  
**Autor:** Zeus Shop Team

---

## Contexto

O sistema precisa armazenar diferentes tipos de dados com características distintas:
- Dados transacionais (pedidos, pagamentos) que exigem consistência forte
- Dados temporários e de alta frequência de acesso (carrinho, cache, sessões)

---

## Decisão

Usar **PostgreSQL** como banco relacional principal e **Redis** como banco de dados em memória para cache e dados temporários.

---

## PostgreSQL

**Usado para:** usuários, produtos, categorias, pedidos, itens de pedido, endereços, pagamentos

**Motivos:**
- Suporte completo a transações ACID — essencial para operações financeiras
- Relacionamentos complexos entre entidades (pedido → itens → produtos)
- Maturidade, confiabilidade e amplo suporte da comunidade
- Excelente integração com Prisma ORM
- Suporte nativo a JSON para campos flexíveis quando necessário

**Alternativas consideradas:**
- MySQL: descartado por ter suporte ligeiramente inferior a features avançadas do PostgreSQL
- MongoDB: descartado pois os dados têm relacionamentos claros que se beneficiam do modelo relacional

---

## Redis

**Usado para:** carrinho de compras, cache de listagens, sessões, blacklist de refresh tokens, rate limiting, filas (BullMQ)

**Motivos:**
- Operações em memória com latência sub-milissegundo
- Estruturas de dados nativas (Hash, List, Set, Sorted Set) ideais para carrinho e filas
- TTL nativo para expiração automática de cache e sessões
- BullMQ usa Redis como backend para filas de jobs

**Alternativas consideradas:**
- Memcached: descartado por não suportar estruturas de dados complexas nem persistência
- RabbitMQ para filas: descartado para simplificar a stack (Redis já cobre o caso de uso)

---

## Consequências

**Positivas:**
- Stack enxuta com apenas 2 bancos cobrindo todos os casos de uso
- PostgreSQL garante consistência nos dados críticos
- Redis garante performance nas operações de alta frequência

**Negativas:**
- Redis é in-memory: dados podem ser perdidos em caso de falha sem configuração de persistência (RDB/AOF)
- Mitigação: dados críticos nunca ficam apenas no Redis; ele é usado apenas para cache e dados temporários
