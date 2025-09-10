# Módulo de Tasks — Critérios de Aceite, Regras e Casos de Teste

## Critérios de Aceite

### 1. Entidade & Banco
- A tabela `tasks` deve conter:
  - `id` (UUID, PK, auto-gerado)
  - `name` (string, obrigatório)
  - `description` (texto, opcional)
  - `status` (enum: PENDING, IN_PROGRESS, DONE, default PENDING)
  - `priority` (enum: LOW, MEDIUM, HIGH, default MEDIUM)
  - `createdAt` e `updatedAt` (timestamps automáticos)
  - `deletedAt` (soft delete)
- Para SQLite, os campos enum são armazenados como `varchar`.

### 2. Use Cases
- **Criar Task:** Deve criar uma task válida e retornar o objeto salvo.
- **Atualizar Task:** Deve atualizar apenas os campos enviados.
- **Listar Tasks:** Deve retornar todas as tasks existentes, com filtros, paginação e ordenação.
- **Deletar Task:** Deve remover a task (soft delete), retornando erro caso não exista.
- **NotFoundException:** Deve ser lançado para update/delete de task inexistente.

### 3. Validações
- `name` é obrigatório e string.
- `status` aceita apenas valores do enum.
- `priority` aceita apenas valores do enum.
- Mensagens de erro customizadas nos DTOs.

### 4. REST API
- `POST /tasks` cria uma task e retorna 201 + objeto.
- `PUT /tasks/:id` atualiza e retorna a task.
- `DELETE /tasks/:id` remove e retorna 200.
- ID inexistente retorna 404.

### 5. GraphQL API
- Query `tasks(filters, page, limit, order, orderBy)` lista tasks com filtros, paginação e ordenação.
- Tipos e enums documentados no schema.

### 6. Testes Unitários
- Use Cases testados isoladamente.
- Service testa integração com use-cases.
- DTOs testam validação e mensagens.
- Cobertura mínima recomendada: 80%+.

### 7. Testes de Ponta a Ponta (E2E)
- Criar, atualizar, deletar via REST.
- Listar, filtrar, paginar, ordenar via GraphQL.
- Testes rodam em banco isolado (SQLite em memória).
- Todos os fluxos de erro (validação, 404, etc) são testados.

### 8. Qualidade & Robustez
- Módulo independente.
- Todos os testes devem passar com `npm run test` e `npm run test:e2e`.
- Código e erros documentados.

---

## Casos de Teste E2E

### REST
- [x] POST `/tasks` com dados válidos → 201 + objeto salvo
- [x] POST `/tasks` sem nome → 400 + mensagem de erro customizada
- [x] POST `/tasks` com status inválido → 400 + mensagem de erro customizada
- [x] PUT `/tasks/:id` atualiza nome/descrição/status/priority
- [x] PUT `/tasks/:id` com id inexistente → 404
- [x] DELETE `/tasks/:id` remove task
- [x] DELETE `/tasks/:id` com id inexistente → 404
- [x] POST `/tasks` com todos os campos omitidos → 400
- [x] POST `/tasks` com prioridade inválida → 400
- [x] PUT `/tasks/:id` atualiza apenas um campo (parcial)

### GraphQL
- [x] Query `tasks` sem filtros → retorna todas
- [x] Query `tasks(filters: { status: PENDING })` → apenas pendentes
- [x] Query `tasks(filters: { priority: HIGH })` → apenas alta prioridade
- [x] Query `tasks(filters: { search: "foo" })` → busca por nome
- [x] Query `tasks(page: 2, limit: 1)` → paginação
- [x] Query `tasks(order: ASC, orderBy: "name")` → ordenação
- [x] Mutation de criação, update e delete (se implementado)
- [x] GraphQL: Query `tasks` com múltiplos filtros combinados
- [x] GraphQL: Query `tasks` após soft delete não retorna removidas
- [x] GraphQL: Query `tasks` com paginação e ordenação
- [x] Testar limites de paginação (limit muito alto/baixo)
- [x] Testar busca case-insensitive no search

### Fluxos de Erro
- [x] POST/PUT com status/priority inválido → 400 + mensagem customizada
- [x] PUT/DELETE com id inexistente → 404
- [x] POST sem nome → 400
