# Contribuindo com o Zeus Shop

Obrigado por dedicar seu tempo para contribuir! Este documento descreve os padrões e fluxos de trabalho que seguimos para manter o código limpo, consistente e profissional.

---

## 1. Estratégia de Branches

Seguimos um Git Flow simplificado com as seguintes branches:

| Branch | Propósito |
|---|---|
| `main` | Código pronto para produção. Nunca faça commit diretamente. |
| `develop` | Branch de integração. Todas as features são mergeadas aqui primeiro. |
| `feature/*` | Novas funcionalidades e mudanças de requisito. |
| `fix/*` | Correção de bugs durante o desenvolvimento ativo. |
| `hotfix/*` | Correções críticas aplicadas diretamente em produção. |

```
main
 └── develop
      ├── feature/autenticacao-usuario
      ├── feature/catalogo-produtos
      └── fix/bug-status-pedido
```

---

## 2. Criando Branches

Sempre crie a branch a partir de `develop`, exceto em caso de hotfix.

```bash
# Nova funcionalidade
git checkout develop
git pull origin develop
git checkout -b feature/descricao-curta

# Correção de bug durante desenvolvimento
git checkout develop
git checkout -b fix/descricao-curta

# Correção crítica em produção
git checkout main
git pull origin main
git checkout -b hotfix/descricao-curta
```

---

## 3. Convenção de Commits

Seguimos a especificação [Conventional Commits](https://www.conventionalcommits.org/).

```
tipo(escopo): descrição curta
```

### Tipos

| Tipo | Quando usar |
|---|---|
| `feat` | Uma nova funcionalidade |
| `fix` | Uma correção de bug |
| `docs` | Apenas mudanças na documentação |
| `refactor` | Mudança de código que não corrige bug nem adiciona funcionalidade |
| `test` | Adição ou atualização de testes |
| `chore` | Tarefas de manutenção (atualização de deps, configurações) |
| `perf` | Melhorias de performance |

### Exemplos

```bash
feat(auth): add JWT authentication with refresh token
fix(orders): correct stock decrement on order cancellation
docs(contributing): add git flow documentation
chore(deps): upgrade prisma to v6
test(products): add unit tests for product service
refactor(users): extract password hashing to shared utility
```

### Regras

- Use o **modo imperativo**: "add feature" e não "added feature"
- Mantenha a linha do assunto com menos de **72 caracteres**
- Não termine a linha do assunto com ponto final

---

## 4. Abrindo um Pull Request

1. Envie sua branch para o repositório remoto:

```bash
git push origin feature/descricao-curta
```

2. Abra um Pull Request apontando para a branch `develop` — **nunca** aponte diretamente para `main`.

3. Preencha a descrição do PR com:
   - **O que** foi feito
   - **Por que** foi feito
   - Prints ou observações relevantes

4. Aguarde a revisão antes de fazer o merge.

### Fluxo do Hotfix

Hotfixes apontam diretamente para `main` e devem ser mergeados de volta no `develop` para manter as branches sincronizadas.

```bash
# Após mergear o hotfix na main
git checkout develop
git merge hotfix/descricao-curta
```

---

## 5. Regras Gerais

- Nunca faça force push em `main` ou `develop`
- Mantenha os PRs pequenos e focados — uma responsabilidade por PR
- Delete a branch após o merge
- Todos os commits devem passar no lint antes de serem enviados (garantido pelo Husky)
