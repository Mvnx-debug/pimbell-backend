# Agenda API - Bruno Collection

Esta pasta contém todas as rotas da API de Agenda mapeadas para testes no Bruno.

## Configuração

1. **Ambiente Local**: Configure as variáveis no arquivo `environments/Local.bru`:
   - `baseUrl`: URL base da API (ex: http://localhost:3000)
   - `authToken`: Token JWT para autenticação
   - `agendaId`: ID de uma agenda existente para testes de GET/UPDATE/DELETE

## Rotas Disponíveis

### 1. Create Agenda
- **Método**: POST
- **Endpoint**: `/agenda`
- **Descrição**: Cria uma nova agenda
- **Body**: JSON com dados da agenda

### 2. Get All Agendas
- **Método**: GET
- **Endpoint**: `/agenda`
- **Descrição**: Lista todas as agendas com filtros opcionais
- **Query Params**: `creatorUserId`, `companyUserId`

### 3. Get Agenda by ID
- **Método**: GET
- **Endpoint**: `/agenda/:id`
- **Descrição**: Busca uma agenda específica por ID

### 4. Update Agenda
- **Método**: PATCH
- **Endpoint**: `/agenda/:id`
- **Descrição**: Atualiza uma agenda existente
- **Body**: JSON com campos a serem atualizados

### 5. Delete Agenda
- **Método**: DELETE
- **Endpoint**: `/agenda/:id`
- **Descrição**: Remove uma agenda

### 6. Get Agendas by Date Range
- **Método**: GET
- **Endpoint**: `/agenda/date-range`
- **Descrição**: Busca agendas em um intervalo de datas
- **Query Params**: `startDate`, `endDate`, `creatorUserId`, `companyUserId`

## Como Usar

1. Abra o Bruno e importe esta coleção
2. Configure o ambiente Local com suas variáveis
3. Execute as rotas na ordem sugerida:
   - Primeiro: Create Agenda (para ter dados)
   - Copie o ID retornado para a variável `agendaId`
   - Execute as demais rotas para testar funcionalidades

## Testes Automatizados

Cada rota inclui testes automatizados que verificam:
- Status codes corretos
- Estrutura da resposta
- Validação de dados
- Regras de negócio específicas

## Prioridades Disponíveis

- `low`: Baixa prioridade
- `medium`: Média prioridade  
- `high`: Alta prioridade
- `urgent`: Urgente

## Exemplo de Payload

```json
{
  "name": "Reunião com cliente",
  "creatorUserId": "creator-123",
  "companyUserId": "company-456",
  "type": "meeting",
  "priority": "high",
  "date": "2024-02-15T14:30:00.000Z"
}
```