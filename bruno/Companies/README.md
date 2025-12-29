# Companies

Coleção de endpoints públicos e gerais relacionados a empresas na plataforma Pimbell.

## Endpoints Públicos

### 1. Add to Waiting List
**POST** `/companies/waiting-list`

Endpoint público para empresas se cadastrarem na lista de espera da plataforma.

**Características:**
- ✅ **Público** - Não requer autenticação
- 🔒 **Validação** - E-mail deve ser único
- 📧 **Notificação** - Pode disparar notificações para admins
- 🏷️ **Status inicial** - "pending" com prioridade "normal"

**Campos Obrigatórios:**
- `contactName`: Nome do responsável
- `contactEmail`: E-mail de contato (único)
- `corporateName`: Razão social da empresa

**Campos Opcionais:**
- `contactPhone`: Telefone de contato
- `contactJobTitle`: Cargo do responsável
- `fantasyName`: Nome fantasia
- `taxId`: CNPJ (apenas números)
- `companySize`: Tamanho (small, medium, large)
- `industry`: Setor da empresa
- `website`: Website (URL válida)
- `additionalInfo`: Informações adicionais
- `source`: Fonte de captação
- `utmSource`, `utmMedium`, `utmCampaign`: Parâmetros de tracking

## Tamanhos de Empresa

- **small**: Pequena empresa
- **medium**: Média empresa  
- **large**: Grande empresa

## Status da Waiting List

- **pending**: Aguardando contato inicial (padrão)
- **contacted**: Já foi contactado
- **converted**: Convertido em cliente
- **rejected**: Rejeitado/descartado

## Prioridades

- **low**: Baixa prioridade
- **normal**: Prioridade normal (padrão)
- **high**: Alta prioridade
- **urgent**: Prioridade urgente

## Fluxo de Cadastro

1. **Empresa acessa formulário** - Via website ou landing page
2. **Preenche dados** - Informações básicas da empresa e contato
3. **Submete para waiting list** - Endpoint público processa cadastro
4. **Confirmação** - Empresa recebe confirmação de cadastro
5. **Processamento admin** - Admins recebem notificação do novo lead
6. **Qualificação** - Admins podem atualizar status e prioridade
7. **Conversão** - Lead pode ser convertido em cliente ativo

## Integração com UTM

O endpoint suporta parâmetros UTM para tracking de campanhas:

- `utmSource`: Fonte do tráfego (google, facebook, etc.)
- `utmMedium`: Meio de marketing (cpc, email, social, etc.)
- `utmCampaign`: Nome da campanha específica

Exemplo de URL com UTMs:
```
https://pimbell.com/cadastro?utm_source=google&utm_medium=cpc&utm_campaign=brand-awareness
```

## Validações

### E-mail
- Deve ser um e-mail válido
- Deve ser único na waiting list
- Obrigatório

### Telefone
- Opcional
- Máximo 20 caracteres
- Formato livre (aceita formatação)

### CNPJ (taxId)
- Opcional
- Máximo 20 caracteres
- Recomendado apenas números

### Website
- Opcional
- Deve ser URL válida (com protocolo)
- Máximo 500 caracteres

### Textos
- `contactName`: Máximo 255 caracteres
- `corporateName`: Máximo 255 caracteres
- `fantasyName`: Máximo 255 caracteres
- `industry`: Máximo 255 caracteres
- `additionalInfo`: Sem limite específico

## Códigos de Resposta

- **201**: Empresa adicionada com sucesso
- **400**: Dados inválidos (falha na validação)
- **409**: E-mail já cadastrado na waiting list
- **500**: Erro interno do servidor

## Observações Importantes

- Este endpoint é **público** e não requer autenticação
- O e-mail é usado como identificador único
- Dados são automaticamente timestampados
- Sistema pode enviar notificações automáticas
- Admins podem gerenciar leads via endpoints específicos
- Conversão em cliente é feita através de endpoints administrativos

## Relacionamento com Outros Endpoints

Este endpoint se relaciona com:
- **Admin - Waiting List**: Gerenciamento administrativo dos leads
- **Auth - Companies**: Autenticação após conversão em cliente
- **Companies - Campaigns**: Funcionalidades após ativação da conta

## Variáveis de Ambiente

- `{{baseUrl}}`: URL base da API

## Exemplo de Integração Frontend

```javascript
const addToWaitingList = async (companyData) => {
  const response = await fetch(`${baseUrl}/companies/waiting-list`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(companyData)
  });
  
  if (!response.ok) {
    throw new Error('Erro ao cadastrar na waiting list');
  }
  
  return response.json();
};
```
