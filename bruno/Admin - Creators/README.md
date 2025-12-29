# Admin - Creators API

API endpoints para administradores gerenciarem creators (influencers) na plataforma.

## Autenticação

Todas as rotas desta coleção requerem autenticação de administrador via Bearer token:

```
Authorization: Bearer {{adminBearer}}
```

## Endpoints

### 1. List Creators
`GET /admin/creators`

Lista todos os creators com paginação, busca e filtros.

**Query Parameters:**
- `page` (number, opcional): Número da página (padrão: 1)
- `limit` (number, opcional): Itens por página (padrão: 10)
- `search` (string, opcional): Busca por nome, email, displayName ou cidade
- `isVerified` (boolean, opcional): Filtro por status de verificação
- `isActive` (boolean, opcional): Filtro por status ativo
- `category` (string, opcional): Filtro por categoria

**Resposta:**
```json
{
  "data": [
    {
      "id": "creator_123",
      "userId": "user_456",
      "displayName": "Maria Silva",
      "email": "maria@example.com",
      "phoneNumber": "+5511999999999",
      "profilePicture": "https://...",
      "city": "São Paulo",
      "state": "SP",
      "isVerified": true,
      "isActive": true,
      "categories": ["beauty", "lifestyle"],
      "totalCampaigns": 5,
      "createdAt": "2024-01-15T10:00:00Z"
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

### 2. Get Creator Details
`GET /admin/creators/:id`

Retorna detalhes completos de um creator incluindo dados agregados.

**URL Parameters:**
- `id` (string): ID do creator profile

**Dados retornados:**
- Informações básicas (perfil, contato, endereço)
- Status de verificação e ativo
- Categorias
- Chave PIX (se cadastrada)
- Wallet e saldo atual
- Contas sociais conectadas (Instagram, TikTok, etc.)
- Estatísticas de campanhas:
  - Total de campanhas participadas
  - Campanhas ativas
  - Campanhas completadas
  - Campanhas canceladas
  - Total ganho (em centavos)
- Última atividade (timestamp da última sessão)

### 3. Update Creator
`PUT /admin/creators/:id`

Atualiza informações de um creator. Administradores podem atualizar campos especiais como `isVerified` e `isActive`.

**URL Parameters:**
- `id` (string): ID do creator profile

**Body (todos os campos são opcionais):**
```json
{
  "displayName": "Maria Silva Atualizada",
  "bio": "Influencer de beleza, lifestyle e fitness",
  "city": "Rio de Janeiro",
  "state": "RJ",
  "country": "Brasil",
  "gender": "female",
  "isVerified": true,
  "isActive": true,
  "categories": ["beauty", "lifestyle", "fitness"]
}
```

**Campos especiais (somente admin):**
- `isVerified`: Marca o creator como verificado
- `isActive`: Ativa/desativa o creator

**Resposta:**
Retorna os dados completos atualizados do creator.

## Categorias Disponíveis

As categorias comuns incluem:
- `beauty` - Beleza
- `lifestyle` - Estilo de vida
- `fitness` - Fitness
- `food` - Comida
- `travel` - Viagem
- `fashion` - Moda
- `tech` - Tecnologia
- `gaming` - Games
- `music` - Música
- `art` - Arte

## Status do Creator

### isVerified
Indica se o creator foi verificado pela equipe administrativa. Creators verificados podem ter acesso a recursos premium ou prioridade em campanhas.

### isActive
Indica se a conta do creator está ativa. Creators inativos não podem participar de novas campanhas ou acessar a plataforma.

## Dados de Wallet

O saldo da wallet é retornado em centavos:
- `availableCents`: Saldo disponível para saque (em centavos)
- `accountingCents`: Saldo contábil total (em centavos)

Para converter para reais: `valor_em_reais = centavos / 100`

## Estatísticas de Campanhas

As estatísticas incluem:
- `total`: Total de campanhas que o creator participou
- `active`: Campanhas atualmente ativas
- `completed`: Campanhas finalizadas com sucesso
- `cancelled`: Campanhas canceladas
- `totalEarnedCents`: Total ganho em todas as campanhas (em centavos)

## Exemplos de Uso

### Buscar creators verificados
```
GET /admin/creators?isVerified=true&page=1&limit=20
```

### Buscar creators por cidade
```
GET /admin/creators?search=São Paulo&page=1
```

### Buscar creators de beleza
```
GET /admin/creators?category=beauty&isActive=true
```

### Verificar um creator
```
PUT /admin/creators/creator_123
{
  "isVerified": true
}
```

### Desativar um creator
```
PUT /admin/creators/creator_123
{
  "isActive": false
}
```

## Notas

- Todas as datas são retornadas em formato ISO 8601 (UTC)
- Valores monetários são sempre em centavos
- A paginação começa em 1, não em 0
- A busca é case-insensitive e busca em múltiplos campos
