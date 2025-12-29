# Creators - Campaigns

Esta pasta contém os endpoints relacionados às campanhas para creators.

## Endpoints Disponíveis

### 01 - Get Filtered Campaigns
- **Método**: GET
- **Endpoint**: `/creators/campaigns`
- **Autenticação**: Bearer Token (Creator)
- **Descrição**: Obtém campanhas filtradas baseadas em tipo e status

### 02 - Get Available Campaigns
- **Método**: GET
- **Endpoint**: `/creators/campaigns/available`
- **Autenticação**: Bearer Token (Creator)
- **Descrição**: Obtém campanhas disponíveis para o creator (sem convites existentes)

#### Parâmetros de Query (Opcionais)
- `type`: Tipo da campanha (barter, paid, hybrid)
- `status`: Status da campanha (pending, active, in_progress, completed)
- `page`: Número da página (padrão: 1)
- `limit`: Número de itens por página (padrão: 10, máximo: 100)

#### Exemplo de Uso
```
GET {{baseUrl}}/creators/campaigns?type=barter&status=active&page=1&limit=10
Authorization: Bearer {{creatorBearer}}
```

### 02 - Get Available Campaigns

#### Parâmetros de Query (Opcionais)
- Mesmos parâmetros do endpoint anterior

#### Exemplo de Uso
```
GET {{baseUrl}}/creators/campaigns/available?type=paid&status=active&page=1&limit=10
Authorization: Bearer {{creatorBearer}}
```

#### Diferenças do endpoint 01:
- **Filtra automaticamente**: Exclui campanhas onde o creator já possui convites
- **Campanhas disponíveis**: Mostra apenas oportunidades ainda não exploradas
- **Mesmo formato de resposta**: Mantém compatibilidade com a interface existente

### 03 - Get Creator Partnerships
- **Método**: GET
- **Endpoint**: `/creators/campaigns/partnerships`
- **Autenticação**: Bearer Token (Creator)
- **Descrição**: Obtém campanhas onde o creator possui convite aceito e parceria ativa

### 04 - Get Creator Partnership
- **Método**: GET
- **Endpoint**: `/creators/campaigns/partnerships/{campaignId}`
- **Autenticação**: Bearer Token (Creator)
- **Descrição**: Obtém detalhes de uma campanha específica com parceria ativa

### Get Creator Campaign
- **Método**: GET
- **Endpoint**: `/creators/campaigns/{campaignId}`
- **Autenticação**: Bearer Token (Creator)
- **Descrição**: Obtém detalhes de uma campanha específica

## Novos Endpoints de Partnerships

### Diferenças dos Endpoints de Partnerships

Os endpoints `03` e `04` são específicos para campanhas onde já existe uma parceria estabelecida:

#### Filtros Aplicados Automaticamente:
- **Convite aceito**: Inclui apenas campanhas onde o creator tem convite com status 'accepted'
- **Parceria existente**: Inclui apenas campanhas com partnership ativa
- **Campanhas válidas**: Exclui draft, cancelled e inativas

#### Dados Adicionais Retornados:
- `partnershipId`: ID da parceria estabelecida
- `partnershipStatus`: Status da parceria (active, completed, cancelled, paused)
- `agreedPrice`: Valor acordado na parceria (pode diferir do baseCreatorPayout)

#### Exemplo de Uso dos Partnerships:
```
GET {{baseUrl}}/creators/campaigns/partnerships?status=active&page=1&limit=10
Authorization: Bearer {{creatorBearer}}
```

```
GET {{baseUrl}}/creators/campaigns/partnerships/cm123abc456def
Authorization: Bearer {{creatorBearer}}
```

## Resposta dos Endpoints

### Resposta dos Endpoints Básicos (01, 02)

```json
{
  "data": [
    {
      "id": "campaign-id",
      "name": "Nome da Campanha",
      "type": "barter",
      "status": "active",
      "briefing": "Descrição da campanha...",
      "coverImage": "https://example.com/image.jpg",
      "periodEnd": "2024-12-31T23:59:59.000Z",
      "baseCreatorPayout": "500.00"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

### Resposta dos Endpoints de Partnerships (03, 04)

```json
{
  "data": [
    {
      "id": "campaign-id",
      "name": "Nome da Campanha",
      "type": "paid",
      "status": "active",
      "briefing": "Descrição da campanha...",
      "coverImage": "https://example.com/image.jpg",
      "periodEnd": "2024-12-31T23:59:59.000Z",
      "baseCreatorPayout": "500.00",
      "partnershipId": "partnership-id",
      "partnershipStatus": "active",
      "agreedPrice": "750.00"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

## Autenticação

Todos os endpoints desta pasta requerem autenticação via Bearer Token do creator. O token deve ser configurado na variável `{{creatorBearer}}` no ambiente do Bruno.

## Variáveis de Ambiente

- `{{baseUrl}}`: URL base da API
- `{{creatorBearer}}`: Token de autenticação do creator