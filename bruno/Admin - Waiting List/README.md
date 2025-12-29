# Admin - Waiting List

Coleção de endpoints para gerenciamento da waiting list de empresas por administradores.

## Autenticação

Todos os endpoints requerem autenticação de administrador via Bearer token:

```
Authorization: Bearer {{adminBearer}}
```

## Endpoints

### 1. List Waiting List
**GET** `/admin/waiting-list`

Lista empresas na waiting list com paginação e filtros.

**Query Parameters:**
- `page` (opcional): Número da página (padrão: 1)
- `limit` (opcional): Itens por página (padrão: 10)
- `status` (opcional): Filtro por status (pending, contacted, converted, rejected)
- `priority` (opcional): Filtro por prioridade (low, normal, high, urgent)
- `search` (opcional): Busca por nome, email ou empresa

### 2. Get Waiting List Entry
**GET** `/admin/waiting-list/:id`

Busca uma entrada específica da waiting list pelo ID.

**Path Parameters:**
- `id`: ID único da entrada na waiting list

### 3. Update Waiting List Entry
**PUT** `/admin/waiting-list/:id`

Atualiza uma entrada específica da waiting list.

**Path Parameters:**
- `id`: ID único da entrada na waiting list

**Body:**
```json
{
  "status": "contacted",
  "priority": "high",
  "additionalInfo": "Observações adicionais"
}
```

### 4. Add Waiting List Interaction
**POST** `/admin/waiting-list/:id/interactions`

Adiciona uma nova interação a uma entrada da waiting list.

**Path Parameters:**
- `id`: ID único da entrada na waiting list

**Body:**
```json
{
  "type": "email",
  "subject": "Assunto da interação",
  "description": "Descrição detalhada",
  "outcome": "positive",
  "nextActionDate": "2024-01-22T10:00:00Z",
  "performedBy": "admin_456"
}
```

### 5. Get Waiting List Interactions
**GET** `/admin/waiting-list/:id/interactions`

Lista todas as interações de uma entrada da waiting list.

**Path Parameters:**
- `id`: ID único da entrada na waiting list

### 6. Convert Waiting List to Customer
**POST** `/admin/waiting-list/:id/convert`

Converte uma entrada da waiting list em cliente ativo.

**Path Parameters:**
- `id`: ID único da entrada na waiting list

## Status da Waiting List

- **pending**: Aguardando contato inicial
- **contacted**: Já foi contactado
- **converted**: Convertido em cliente
- **rejected**: Rejeitado/descartado

## Prioridades

- **low**: Baixa prioridade
- **normal**: Prioridade normal
- **high**: Alta prioridade
- **urgent**: Prioridade urgente

## Tipos de Interação

- **email**: Interação por e-mail
- **call**: Interação por telefone
- **meeting**: Reunião presencial/virtual
- **demo**: Demonstração da plataforma
- **proposal**: Envio de proposta
- **follow-up**: Follow-up geral

## Resultados de Interação

- **positive**: Resultado positivo
- **negative**: Resultado negativo
- **neutral**: Resultado neutro
- **pending**: Aguardando resposta

## Variáveis de Ambiente

- `{{baseUrl}}`: URL base da API
- `{{adminBearer}}`: Token de autenticação do administrador

## Fluxo Típico de Conversão

1. **Listar leads** - Filtrar por status e prioridade
2. **Visualizar detalhes** - Ver informações completas do lead
3. **Adicionar interações** - Registrar contatos realizados
4. **Atualizar status** - Marcar como contactado
5. **Converter em cliente** - Criar organização e usuário

## Observações Importantes

- A conversão de lead em cliente é **irreversível**
- Todas as interações são registradas com timestamp
- O sistema mantém histórico completo de contatos
- Apenas administradores podem acessar estes endpoints
- Os dados são paginados para melhor performance
