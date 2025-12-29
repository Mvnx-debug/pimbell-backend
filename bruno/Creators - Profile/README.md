# Creators - Profile API Collection

Esta coleção contém todos os endpoints relacionados ao gerenciamento de perfis de creators no Pimbell.

## Configuração Inicial

### Variáveis de Ambiente Necessárias

Antes de usar os endpoints, configure estas variáveis no environment (dev.bru ou prod.bru):

```
creatorBearer: <JWT_TOKEN_DO_CREATOR>
profileId: <ID_DO_PERFIL_PARA_TESTES>
```

## Autenticação

Todos os endpoints desta pasta requerem autenticação via Bearer Token do creator. O token deve ser configurado na variável `{{creatorBearer}}` no ambiente do Bruno.

## Endpoints Disponíveis

### 1. Get My Profile
- **Método**: GET
- **Endpoint**: `/creators/profile`
- **Autenticação**: Bearer Token (Creator)
- **Descrição**: Obtém o perfil completo do creator autenticado

#### Exemplo de Uso
```
GET {{baseUrl}}/creators/profile
Authorization: Bearer {{creatorBearer}}
```

#### Exemplo de Resposta
```json
{
  "id": "creator-profile-123",
  "userId": "creator-user-456", 
  "displayName": "João Creator",
  "bio": "Criador de conteúdo focado em tecnologia",
  "profilePicture": "https://example.com/avatar.jpg",
  "birthDate": "1995-03-15",
  "city": "São Paulo",
  "state": "SP",
  "gender": "male",
  "isVerified": true,
  "isActive": true,
  "categories": ["technology", "lifestyle"],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### 2. Get Profile by ID
- **Método**: GET
- **Endpoint**: `/creators/profile/id/{profileId}`
- **Autenticação**: Bearer Token (Creator)
- **Descrição**: Obtém um perfil específico de creator por ID

#### Parâmetros de Rota
- `profileId`: ID do perfil do creator (obrigatório)

#### Exemplo de Uso
```
GET {{baseUrl}}/creators/profile/id/creator-profile-123
Authorization: Bearer {{creatorBearer}}
```

### 3. Create Profile
- **Método**: POST
- **Endpoint**: `/creators/profile`
- **Autenticação**: Bearer Token (Creator)
- **Descrição**: Cria um novo perfil para o creator autenticado

#### Campos Obrigatórios
- `displayName`: Nome de exibição do creator

#### Campos Opcionais
- `bio`: Biografia do creator (máximo 1000 caracteres)
- `profilePicture`: URL da foto de perfil
- `categories`: Array de categorias (chaves válidas)

#### Exemplo de Request Body:
```json
{
  "displayName": "João Silva",
  "bio": "Criador de conteúdo focado em lifestyle e tecnologia",
  "profilePicture": "https://example.com/profile.jpg",
  "birthDate": "1995-03-15",
  "city": "São Paulo",
  "state": "SP",
  "gender": "male"
}
```

### 4. Update Profile
- **Método**: PUT
- **Endpoint**: `/creators/profile`
- **Autenticação**: Bearer Token (Creator)
- **Descrição**: Atualiza o perfil do creator autenticado

#### Campos Atualizáveis (todos opcionais)
- `displayName`: Nome de exibição do creator
- `bio`: Biografia do creator
- `profilePicture`: URL da foto de perfil
- `categories`: Array de categorias (substitui todas as atuais)

#### Campos Opcionais:
- `displayName`: Nome de exibição do creator
- `bio`: Biografia do creator
- `profilePicture`: URL da foto de perfil
- `birthDate`: Data de nascimento (formato YYYY-MM-DD)
- `city`: Cidade do creator
- `state`: Estado do creator
- `gender`: Gênero (male, female, non_binary, prefer_not)
- `street`: Rua do endereço
- `neighborhood`: Bairro
- `postalCode`: CEP
- `complement`: Complemento do endereço
- `houseNumber`: Número da casa

#### Comportamento
- Apenas campos fornecidos são atualizados
- Campos não fornecidos mantêm valores atuais
- Categories são substituídas completamente se fornecidas
- `updatedAt` é sempre atualizado

#### Exemplo de Request Body:
```json
{
  "displayName": "João Silva Atualizado",
  "bio": "Bio atualizada - Criador de conteúdo focado em lifestyle e tecnologia",
  "city": "Rio de Janeiro",
  "state": "RJ"
}
```

### 5. Delete Profile
- **Método**: DELETE
- **Endpoint**: `/creators/profile`
- **Autenticação**: Bearer Token (Creator)
- **Descrição**: Remove o perfil do creator autenticado

#### ⚠️ ATENÇÃO
Esta operação é **irreversível**. O creator precisará criar um novo perfil se desejar usar a plataforma novamente.

#### Efeitos
- Perfil é removido permanentemente
- Relacionamentos com categorias são removidos
- Campanhas e convites existentes podem ser afetados

## Fluxo Típico de Uso

### 1. Primeiro Acesso
1. Creator faz login e obtém token
2. Usa "Get My Profile" para verificar se já tem perfil
3. Se não tiver, usa "Create Profile" para criar
4. Se tiver, pode usar "Update Profile" para atualizar

### 2. Gestão do Perfil
1. "Get My Profile" para visualizar dados atuais
2. "Update Profile" para fazer alterações
3. "Get Profile by ID" para visualizar perfis de outros creators

### 3. Casos Especiais
1. "Delete Profile" apenas em casos extremos (saída da plataforma, reset completo)

## Validações

### Display Name
- Obrigatório na criação
- Mínimo 2 caracteres
- Usado como nome principal de exibição

### Bio
- Opcional
- Máximo 1000 caracteres
- Suporta texto livre

### Profile Picture
- Opcional
- Deve ser URL válida
- Recomendado usar serviços de CDN

### Location
- Opcional
- Texto livre (cidade, estado, país)
- Máximo 100 caracteres

### Categories
- Opcional
- Array de strings
- Devem existir no sistema (validação no backend)
- Substitui completamente as categorias atuais quando fornecido

## Códigos de Resposta

### Sucesso
- **200**: Operação realizada com sucesso (GET, PUT, DELETE)
- **201**: Perfil criado com sucesso (POST)

### Erro do Cliente
- **400**: Dados inválidos ou categoria inexistente
- **401**: Token de autenticação inválido ou ausente
- **404**: Perfil não encontrado
- **409**: Creator já possui um perfil (apenas no POST)

### Erro do Servidor
- **500**: Erro interno do servidor

## Relacionamento com Outros Endpoints

Este conjunto de endpoints se relaciona com:
- **Auth - Creators**: Autenticação necessária para acesso
- **Creators - Categories**: Categorias usadas nos perfis
- **Companies - Campaigns**: Perfis usados para convites e campanhas
- **Creators - Campaigns**: Perfis usados para participação em campanhas

## Observações Importantes

1. **Perfil Único**: Cada creator pode ter apenas um perfil
2. **Categorias**: Devem estar pré-cadastradas no sistema
3. **Imagens**: URLs devem ser acessíveis publicamente
4. **Cache**: Considere cache do lado cliente para dados do próprio perfil
5. **Validação**: Todos os campos são validados no backend
6. **Timestamps**: `createdAt` e `updatedAt` são gerenciados automaticamente

## Variáveis de Ambiente

Certifique-se de configurar as seguintes variáveis no Bruno:

- `baseUrl`: URL base da API (ex: `http://localhost:3333`)
- `creatorBearer`: Token de autenticação do creator
- `profileId`: ID de um perfil existente (para testar endpoint de busca por ID)
