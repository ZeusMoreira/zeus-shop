# ADR-003 — Stripe como provedor de pagamento

**Data:** 2026-03-24
**Status:** ✅ Aceito  
**Autor:** Zeus Shop Team

---

## Contexto

O sistema precisa processar pagamentos com cartão de crédito de forma segura.  
É necessário escolher um provedor de pagamento que seja confiável, seguro e com boa documentação para aprendizado.

---

## Decisão

Usar **Stripe** como provedor de pagamento via Payment Intents API.

---

## Motivos

| Critério | Stripe | PagSeguro | Mercado Pago |
|---|---|---|---|
| Qualidade da API | ✅ Excelente | 🟡 Boa | 🟡 Boa |
| Documentação | ✅ Excelente | 🟡 Regular | 🟡 Boa |
| Ambiente de testes | ✅ Robusto | 🟡 Básico | 🟡 Básico |
| Webhooks | ✅ Confiáveis | 🟡 Ok | 🟡 Ok |
| Reconhecimento no mercado | ✅ Global | 🟡 Brasil | 🟡 Brasil |
| SDKs | ✅ Excelentes | 🟡 Ok | 🟡 Ok |

---

## Fluxo de pagamento escolhido: Payment Intents

```
1. Backend cria PaymentIntent no Stripe → recebe client_secret
2. Frontend usa client_secret para renderizar formulário seguro (Stripe Elements)
3. Dados do cartão vão direto para o Stripe (nunca passam pelo nosso servidor)
4. Stripe processa e envia webhook confirmando o pagamento
5. Backend recebe webhook, valida assinatura e atualiza o pedido
```

---

## Segurança

- Dados de cartão **nunca trafegam pelo servidor** (PCI DSS compliance)
- Webhooks são validados via assinatura HMAC (Stripe-Signature header)
- Idempotency Keys garantem que o mesmo pagamento não seja processado duas vezes

---

## Consequências

**Positivas:**
- Segurança máxima: dados sensíveis ficam no Stripe
- Webhooks confiáveis para confirmar pagamentos de forma assíncrona
- Excelente para demonstrar em portfolio (reconhecido globalmente)
- Ambiente de testes completo com cartões de teste

**Negativas:**
- Stripe não opera no Brasil com conta local (para produção real seria necessário conta internacional ou usar alternativa brasileira)
- Para portfolio e aprendizado, isso não é um problema
