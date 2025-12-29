# Companies - Campaigns API Collection

Esta coleção contém todos os endpoints relacionados ao gerenciamento de campanhas por empresas no Pimbell.

## ✅ Documentação Atualizada
Esta documentação foi atualizada para ficar 100% alinhada com o código atual do controller.

## Configuração Inicial

### Variáveis de Ambiente Necessárias

Antes de usar os endpoints, configure estas variáveis no environment (dev.bru ou prod.bru):

```
companyBearer: <JWT_TOKEN_DA_EMPRESA>
campaignId: <ID_DA_CAMPANHA>
influencerId: <ID_DO_CREATOR>
creatorProfileId: <ID_DO_CREATOR_PROFILE>
offerId: <ID_DA_OFERTA>
taskId: <ID_DA_TAREFA>
```

## Fluxo Típico de Uma Campanha

### 1. Criação da Campanha (Endpoints 01-07)
1. **Create Campaign Basic** - Cria campanha com dados básicos
2. **Update Campaign Purchase** - Define se requer compra do produto
3. **Update Campaign Cover** - Adiciona imagem de capa
4. **Set Campaign Deliverables** - Define deliverables padrão da campanha

### 2. Ativação (Endpoint 15)
5. **Activate Campaign** - Ativa campanha para receber propostas

### 3. Gestão de Ofertas (Endpoints 08-11, 20)
6. **Create Offer** - Empresa cria oferta para creator específico
7. **Accept/Reject/Negotiate Offer** - Empresa decide sobre propostas
8. **Cancel Offer** - Cancela oferta aceita se necessário

### 4. Gestão de Tarefas (Endpoints 12-14)
9. **Create Task** - Cria tarefa específica da oferta aceita
10. **Submit Task** - Creator submete entrega
11. **Approve Task** - Empresa aprova e libera pagamento

### 5. Monitoramento (Endpoints 16-27)
- **Get Campaign Wallet** - Monitora saldos e transações
- **List Offers/Tasks/Deliverables** - Acompanha progresso
- **Get Company Invites for Creator** - Lista convites para creator específico
- **Get Available Campaigns for Creator** - Lista campanhas disponíveis para convidar creator

## Permissões Necessárias

- `campaigns.create` - Para criar campanhas
- `campaigns.update` - Para atualizar campanhas
- Token de empresa válido com organização ativa

## Observações Importantes

1. **Escrow**: Ao aceitar ofertas, o valor é retido no escrow
2. **Pagamentos**: Liberados apenas após aprovação de tarefas
3. **Cancelamentos**: Ofertas aceitas podem ser canceladas se sem tarefas aprovadas

## Endpoints Específicos

### 26 - Get Company Invites for Creator
- **Método**: GET
- **Endpoint**: `/companies/campaigns/invites/creator/{creatorProfileId}`
- **Autenticação**: Bearer Token (Company)
- **Descrição**: Lista todos os convites que a empresa fez para um creator específico

#### Parâmetros de Rota
- `creatorProfileId`: ID do perfil do creator (obrigatório)

#### Parâmetros de Query (Opcionais)
- `page`: Número da página (padrão: 1)
- `limit`: Número de itens por página (padrão: 10, máximo: 100)
- `search`: Busca por nome da campanha ou nome do creator

#### Exemplo de Uso
```
GET {{baseUrl}}/companies/campaigns/invites/creator/creator-profile-123?page=1&limit=10
Authorization: Bearer {{companyBearer}}
```

#### Resposta
Retorna informações detalhadas sobre todos os convites da empresa para o creator (ordem decrescente - mais recente primeiro), incluindo:
- **Dados do convite**: Status, datas, mensagens
- **Informações da campanha**: Nome, tipo, briefing, imagem
- **Dados do creator**: Nome, bio, verificação
- **Última oferta**: Preço, status, entregáveis detalhados

#### Casos de Uso
- Acompanhar histórico de negociação com um creator específico
- Ver status de todas as campanhas propostas para um creator
- Analisar entregáveis acordados em propostas
- Monitorar prazos de expiração dos convites

### 27 - Get Available Campaigns for Creator
- **Método**: GET
- **Endpoint**: `/companies/campaigns/invites/available-for-creator/{creatorProfileId}`
- **Autenticação**: Bearer Token (Company)
- **Descrição**: Lista campanhas da empresa disponíveis para convidar um creator específico

#### Parâmetros de Rota
- `creatorProfileId`: ID do perfil do creator (obrigatório)

#### Parâmetros de Query (Opcionais)
- `page`: Número da página (padrão: 1)
- `limit`: Número de itens por página (padrão: 10, máximo: 100)
- `search`: Busca por nome da campanha ou briefing

#### Exemplo de Uso
```
GET {{baseUrl}}/companies/campaigns/invites/available-for-creator/creator-123?page=1&limit=10
Authorization: Bearer {{companyBearer}}
```

#### Resposta
Retorna campanhas da empresa que ainda não têm convites para o creator, incluindo:
- **Dados da campanha**: Nome, tipo, status, briefing, imagem
- **Entregáveis padrão**: Configurados para a campanha
- **Informações financeiras**: Valor base para creators

#### Casos de Uso
- Empresa quer convidar um creator específico para suas campanhas
- Ver quais campanhas estão disponíveis para propostas
- Verificar entregáveis que serão propostos ao creator

## Observações Importantes

1. **Escrow**: Ao aceitar ofertas, o valor é retido no escrow
2. **Pagamentos**: Liberados apenas após aprovação de tarefas
3. **Cancelamentos**: Ofertas aceitas podem ser canceladas se sem tarefas aprovadas
4. **Validações**: Campanhas pagas precisam de funding antes da ativação

## Endpoints por Categoria

### Gestão Básica
- 01-07: CRUD da campanha e deliverables
- 15: Ativação

### Ofertas
- 08: Criar oferta
- 09-11: Aceitar/Rejeitar/Negociar
- 18: Listar ofertas
- 20: Cancelar oferta

### Tarefas
- 12-14: Criar/Submeter/Aprovar tarefas
- 19: Listar tarefas

### Monitoramento
- 16: Wallet da campanha
- 17: Listar deliverables
