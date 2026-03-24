# ADR-001 — Monolito Modular ao invés de Microsserviços

**Data:** 2026-03-24  
**Status:** ✅ Aceito  
**Autor:** Zeus Shop Team

---

## Contexto

O Zeus Shop é um projeto de portfolio desenvolvido por 1 pessoa com prazo de aproximadamente 2,5 meses.  
Foi necessário decidir entre Monolito, Monolito Modular e Microsserviços.

---

## Decisão

Adotar **Monolito Modular** com NestJS, onde cada domínio de negócio é um módulo independente dentro da mesma aplicação.

---

## Motivos

| Fator | Monolito Modular | Microsserviços |
|---|---|---|
| Time de 1 pessoa | ✅ Ideal | ❌ Overhead alto |
| Prazo de 2,5 meses | ✅ Viável | ❌ Inviável |
| Complexidade operacional | ✅ Baixa (1 deploy) | ❌ Alta (N deploys) |
| Debugging | ✅ Simples | ❌ Complexo (tracing distribuído) |
| Demonstra organização | ✅ Sim (módulos bem separados) | ✅ Sim |
| Escalabilidade futura | ✅ Módulos podem ser extraídos | ✅ Já separado |

---

## Consequências

**Positivas:**
- Menor complexidade de desenvolvimento e operação
- Mais fácil de debugar e testar
- Deploy único simplifica o CI/CD
- Módulos bem separados permitem extração futura para microsserviços

**Negativas:**
- Para escalar, é necessário escalar a aplicação inteira mesmo que apenas 1 módulo precise
- Risco de acoplamento entre módulos se as fronteiras não forem respeitadas

---

## Mitigação dos riscos

- Cada módulo só se comunica com outros via interfaces de serviço (nunca acesso direto ao repositório de outro módulo)
- Testes de integração garantem que os contratos entre módulos sejam respeitados
