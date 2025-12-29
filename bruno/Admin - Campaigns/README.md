# Admin - Campaigns API

API endpoints para administradores gerenciarem campanhas na plataforma.

## Autenticação

Todas as rotas desta coleção requerem autenticação de administrador via Bearer token:

```
Authorization: Bearer {{adminBearer}}
```

## Endpoints

### 1. List Campaigns
`GET /admin/campaigns`

Lista todas as campanhas com paginação, busca e filtros.

**Query Parameters:**
- `page` (number, opcional): Número da página (padrão: 1)
- `limit` (number, opcional): Itens por página (padrão: 10)
- `search` (string, opcional): Busca por nome da campanha ou nome da organização
- `status` (string, opcional): Filtro por status da campanha
- `type` (string, opcional): Filtro por tipo (barter, paid, hybrid)
- `organizationId` (string, opcional): Filtro por ID da organização
- `approvalStatus` (string, opcional): Filtro por status de aprovação
- `isActive` (boolean, opcional): Filtrar campanhas ativas/inativas
- `visible` (boolean, opcional): Filtrar campanhas visíveis/invisíveis

**Resposta:**
```json
{
  "data": [
    {
      "id": "cmp_123",
      "name": "Campanha Verão 2024",
      "type": "paid",
      "status": "active",
      "approvalStatus": "approved",
      "paymentStatus": "not_applicable",
      "isActive": true,
      "visible": true,
      "organizationId": "org_456",
      "organizationName": "Empresa XPTO",
      "organizationLogo": "https://...",
      "creatorsCount": 5,
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-20T15:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

### 2. Get Campaign Details
`GET /admin/campaigns/:id`

Retorna detalhes completos de uma campanha incluindo organização, deliverables e estatísticas.

**URL Parameters:**
- `id` (string): ID da campanha

**Dados retornados:**
- Informações básicas da campanha
- Tipo, status, aprovação, pagamento
- Objetivo, direitos de imagem, comissão
- Briefing completo
- Imagem de capa
- Período da campanha (início e fim)
- **Organização**: id, nome, logo, email
- **Deliverables**: lista completa com tipos de plataforma
- **Estatísticas de parcerias**:
  - Total de parcerias
  - Parcerias ativas
  - Parcerias concluídas
  - Parcerias canceladas

### 3. Update Campaign
`PUT /admin/campaigns/:id`

Atualiza campos administrativos de uma campanha.

**URL Parameters:**
- `id` (string): ID da campanha

**Body (todos os campos são opcionais):**
```json
{
  "status": "active",
  "approvalStatus": "approved",
  "paymentStatus": "not_applicable",
  "isActive": true,
  "visible": true
}
```

**Campos editáveis (somente admin):**
- `status`: Status da campanha no ciclo de vida
- `approvalStatus`: Status de aprovação pela equipe admin
- `paymentStatus`: Status de pagamento
- `isActive`: Ativa/desativa a campanha no sistema
- `visible`: Controla visibilidade para criadores

**Resposta:**
Retorna os dados completos atualizados da campanha (mesmo formato do endpoint de detalhes).

## Status da Campanha

### Status (Ciclo de Vida)
- `draft` - Rascunho (criada mas não publicada)
- `pending` - Pendente (aguardando aprovação/ação)
- `active` - Ativa (disponível para criadores)
- `in_progress` - Em Progresso (com parcerias ativas)
- `completed` - Concluída (finalizada com sucesso)
- `cancelled` - Cancelada

### Approval Status
- `pending` - Pendente de aprovação
- `approved` - Aprovada pela equipe admin
- `rejected` - Rejeitada
- `needs_adjustments` - Precisa de ajustes antes da aprovação

### Payment Status
- `pending` - Pagamento pendente
- `paid` - Pago
- `refunded` - Reembolsado
- `not_applicable` - Não aplicável (ex: campanhas barter)

## Tipos de Campanha

- `barter` - Permuta (troca de produtos/serviços)
- `paid` - Paga (pagamento em dinheiro)
- `hybrid` - Híbrida (combinação de permuta e pagamento)

## Objetivos

- `reach` - Alcance (maximizar visualizações)
- `conversion` - Conversão (gerar vendas/ações)
- `engagement` - Engajamento (interações)
- `ads_content` - Conteúdo para Anúncios

## Permissões Admin

### O que o ADMIN PODE editar:
✅ `status` - Controlar ciclo de vida da campanha
✅ `approvalStatus` - Aprovar/rejeitar campanhas
✅ `paymentStatus` - Status de pagamento
✅ `isActive` - Ativar/desativar campanha
✅ `visible` - Controlar visibilidade na plataforma

### O que o ADMIN NÃO PODE editar:
❌ Campos de negócio (nome, briefing, tipo, objetivo)
❌ Deliverables
❌ Valores, comissões, produtos
❌ Datas de período
❌ Organização dona

**Esses campos são gerenciados exclusivamente pela empresa através da API de Companies.**

## Filtros e Busca

### Busca por Texto (`search`)
A busca é case-insensitive e procura em:
- Nome da campanha
- Nome da organização

### Filtros Combinados
Você pode combinar múltiplos filtros em uma única requisição:

```
GET /admin/campaigns?status=active&type=paid&approvalStatus=approved&isActive=true&page=1&limit=20
```

### Exemplos de Uso

**Listar campanhas ativas aprovadas:**
```
GET /admin/campaigns?status=active&approvalStatus=approved
```

**Buscar campanhas de uma organização específica:**
```
GET /admin/campaigns?organizationId=org_123
```

**Listar campanhas pendentes de aprovação:**
```
GET /admin/campaigns?approvalStatus=pending&status=pending
```

**Buscar campanhas inativas ou invisíveis:**
```
GET /admin/campaigns?isActive=false
GET /admin/campaigns?visible=false
```

**Aprovar uma campanha:**
```
PUT /admin/campaigns/cmp_123
{
  "approvalStatus": "approved",
  "status": "active",
  "visible": true
}
```

**Desativar uma campanha:**
```
PUT /admin/campaigns/cmp_123
{
  "isActive": false,
  "visible": false
}
```

## Notas

- Todas as datas são retornadas em formato ISO 8601 (UTC)
- Valores monetários são em formato decimal string
- A paginação começa em 1, não em 0
- A busca é case-insensitive
- Apenas campos fornecidos no PUT serão atualizados
- Admin não tem acesso a endpoints de métricas/dashboard (não implementado por design)
