# Requisitos — Zeus Shop

## 1. Requisitos Funcionais

Requisitos funcionais descrevem **o que o sistema deve fazer**, as funcionalidades visíveis ao usuário.

| ID | Descrição |
|---|---|
| RF-01 | O sistema deve permitir cadastro de usuários com nome, email e senha |
| RF-02 | O sistema deve autenticar usuários via email e senha |
| RF-03 | O sistema deve permitir recuperação de senha via email |
| RF-04 | O sistema deve suportar três perfis de usuário: Comprador, Vendedor e Admin |
| RF-05 | O sistema deve permitir listagem de produtos com paginação |
| RF-06 | O sistema deve permitir busca de produtos por nome e descrição |
| RF-07 | O sistema deve permitir filtro de produtos por categoria e faixa de preço |
| RF-08 | O sistema deve exibir página de detalhe de produto |
| RF-09 | O sistema deve permitir adicionar e remover produtos do carrinho |
| RF-10 | O sistema deve manter carrinho anônimo e mesclá-lo ao fazer login |
| RF-11 | O sistema deve processar pagamentos via cartão de crédito (Stripe) |
| RF-12 | O sistema deve enviar email de confirmação após compra realizada |
| RF-13 | O sistema deve permitir acompanhamento de status do pedido |
| RF-14 | O sistema deve exibir histórico de pedidos do comprador |
| RF-15 | O sistema deve permitir ao vendedor cadastrar e gerenciar produtos |
| RF-16 | O sistema deve permitir ao vendedor atualizar status dos pedidos |
| RF-17 | O sistema deve exibir dashboard de vendas para o vendedor |
| RF-18 | O sistema deve permitir ao admin aprovar ou rejeitar produtos |
| RF-19 | O sistema deve permitir ao admin bloquear e desbloquear usuários |
| RF-20 | O sistema deve exibir painel de métricas gerais para o admin |

---

## 2. Requisitos Não-Funcionais

Requisitos não-funcionais descrevem **como o sistema deve se comportar** — qualidade, performance e restrições técnicas.

### 2.1 Performance
| ID | Descrição |
|---|---|
| RNF-01 | A API deve responder em menos de 500ms para 95% das requisições (p95) |
| RNF-02 | A listagem de produtos deve usar cache e responder em menos de 100ms |
| RNF-03 | O sistema deve suportar até 1.000 usuários simultâneos |

### 2.2 Disponibilidade
| ID | Descrição |
|---|---|
| RNF-04 | O sistema deve ter disponibilidade mínima de 99,5% (downtime máx: ~3,6h/mês) |
| RNF-05 | O sistema deve ter health check endpoint para monitoramento |

### 2.3 Segurança
| ID | Descrição |
|---|---|
| RNF-06 | Todas as senhas devem ser armazenadas com hash bcrypt (salt rounds: 12) |
| RNF-07 | Toda comunicação deve ser feita via HTTPS |
| RNF-08 | O sistema deve implementar rate limiting: 100 req/min por IP |
| RNF-09 | O sistema deve proteger contra as vulnerabilidades do OWASP Top 10 |
| RNF-10 | Dados de cartão nunca devem trafegar ou ser armazenados no servidor |

### 2.4 Manutenibilidade
| ID | Descrição |
|---|---|
| RNF-11 | O código deve ter cobertura mínima de 80% de testes |
| RNF-12 | O projeto deve seguir os princípios SOLID e Clean Code |
| RNF-13 | Todas as variáveis de ambiente devem estar documentadas no .env.example |

### 2.5 Escalabilidade
| ID | Descrição |
|---|---|
| RNF-14 | A arquitetura deve permitir extração de módulos para microsserviços no futuro |
| RNF-15 | Processamentos pesados (email, notificações) devem ser assíncronos via fila |

---

## 3. Restrições

| ID | Descrição |
|---|---|
| REST-01 | O projeto deve ser desenvolvido por 1 pessoa em aproximadamente 2,5 meses |
| REST-02 | O custo de infraestrutura deve ser mínimo (usar free tiers quando possível) |
| REST-03 | O sistema deve rodar em ambiente containerizado (Docker) |
