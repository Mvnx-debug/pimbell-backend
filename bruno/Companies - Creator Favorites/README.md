# Companies - Creator Favorites API

Esta pasta contém os testes de API para o módulo de listas de criadores favoritos das empresas.

## Autenticação

Todos os endpoints desta pasta requerem autenticação via Bearer Token da empresa. O token deve ser configurado na variável `{{companyBearer}}` no ambiente do Bruno.

## Endpoints Disponíveis

### 1. Create Favorite List
- **Método**: POST
- **URL**: `{{baseUrl}}/companies/creator-favorites/lists`
- **Descrição**: Cria uma nova lista de criadores favoritos
- **Autenticação**: Bearer Token (Company)

**Exemplo de Request Body**:
```json
{
  "name": "Influencers de Moda",
  "description": "Lista de creators especializados em conteúdo de moda"
}
```

**Exemplo de Response**:
```json
{
  "id": "cfl_abc123def456",
  "name": "Influencers de Moda",
  "description": "Lista de creators especializados em conteúdo de moda",
  "organizationId": "org_xyz789",
  "createdById": "cu_user123",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### 2. Add Creator to List
- **Método**: POST
- **URL**: `{{baseUrl}}/companies/creator-favorites/lists/{listId}/creators`
- **Descrição**: Adiciona um creator profile à lista de favoritos especificada
- **Autenticação**: Bearer Token (Company)

**Parâmetros de URL**:
- `listId`: ID da lista de favoritos

**Exemplo de Request Body**:
```json
{
  "creatorProfileId": "cp_example123",
  "notes": "Creator com boa performance em campanhas de moda"
}
```

**Exemplo de Response**:
```json
{
  "id": "cfli_abc123def456",
  "listId": "cfl_abc123def456",
  "creatorProfileId": "cp_example123",
  "notes": "Creator com boa performance em campanhas de moda",
  "addedById": "cu_user123",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### 3. Get User Lists
- **Método**: GET
- **URL**: `{{baseUrl}}/companies/creator-favorites/lists`
- **Descrição**: Lista todas as listas de favoritos do usuário logado, incluindo os creator profiles contidos em cada lista
- **Autenticação**: Bearer Token (Company)

**Exemplo de Response**:
```json
{
  "lists": [
    {
      "id": "cfl_abc123def456",
      "name": "Influencers de Moda",
      "description": "Lista de creators especializados em conteúdo de moda",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z",
      "totalCreators": 2
    }
  ],
  "totalLists": 1
}
```

### 4. Get List by ID
- **Método**: GET
- **URL**: `{{baseUrl}}/companies/creator-favorites/lists/{listId}?page={page}&limit={limit}`
- **Descrição**: Busca uma lista específica de favoritos do usuário logado, com paginação dos creator profiles contidos na lista
- **Autenticação**: Bearer Token (Company)

**Parâmetros de URL**:
- `listId`: ID da lista de favoritos

**Parâmetros de Query (opcionais)**:
- `page`: Número da página (padrão: 1)
- `limit`: Número de creators por página (padrão: 20)

**Exemplo de Response**:
```json
{
  "id": "cfl_abc123def456",
  "name": "Influencers de Moda",
  "description": "Lista de creators especializados em conteúdo de moda",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z",
  "totalCreators": 25,
  "page": 1,
  "limit": 20,
  "creators": [
    {
      "id": "cp_example123",
      "name": "Maria Silva",
      "username": "maria_fashion",
      "profilePicture": "https://example.com/avatar.jpg",
      "notes": "Creator com boa performance em campanhas de moda",
      "addedAt": "2024-01-15T11:00:00Z"
    },
    {
      "id": "cp_example456",
      "name": "João Santos",
      "username": "joao_lifestyle",
      "profilePicture": "https://example.com/avatar2.jpg",
      "notes": "Especialista em lifestyle e viagens",
      "addedAt": "2024-01-15T12:00:00Z"
    }
  ]
}
```

## Variáveis de Ambiente

Certifique-se de configurar as seguintes variáveis no Bruno:

- `baseUrl`: URL base da API (ex: `http://localhost:3000`)
- `companyBearer`: Token de autenticação da empresa
- `listId`: ID de uma lista de favoritos existente (para testar o endpoint de adicionar creator)

## Como Usar

1. Configure as variáveis de ambiente no Bruno
2. Execute os testes na ordem numérica
3. Verifique os resultados nos testes automatizados

## Validações

- Nome da lista é obrigatório
- Não pode haver duas listas com o mesmo nome na mesma organização
- Usuário deve estar autenticado e ter uma organização ativa