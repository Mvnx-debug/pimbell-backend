# Bruno API Documentation

This directory contains Bruno API documentation for the Pimbell backend.

## Structure

### Authentication
- `Auth - Companies/` - Company authentication endpoints (Better Auth)
- `Auth - Creators/` - Creator authentication endpoints (Better Auth)
- `Auth - Admins/` - Admin authentication endpoints (Better Auth)

### Business Logic
- `Companies - Campaigns/` - Campaign management endpoints for companies
- `Ledger/` - Financial ledger and wallet operations
- `Payments/` - Payment processing with Asaas integration
- `Reconciliation/` - Financial reconciliation processes
- `Webhooks/` - Webhook handlers for external services

### Configuration
- `environments/` - Environment configurations (dev, prod)

## 🌍 Environments

### Development (dev.bru)
- **baseUrl**: `http://localhost:3000`
- Ambiente local para desenvolvimento

### Production (prod.bru)
- **baseUrl**: `https://api.pimbell.com`
- Ambiente de produção

## 🔧 Configuração

### 1. Instalar Bruno
```bash
# Via npm
npm install -g @usebruno/cli

# Via Homebrew (macOS)
brew install bruno
```

### 2. Abrir a Coleção
1. Abra o Bruno
2. Clique em "Open Collection"
3. Selecione a pasta `/bruno` deste projeto

### 3. Configurar Variáveis
Edite o ambiente desejado e preencha as variáveis:

```
adminBearer=seu_token_admin_aqui
companyId=id_da_empresa
campaignId=id_da_campanha
influencerId=id_do_influencer
asaasWebhookSecret=sua_secret_webhook_asaas
# ... outras variáveis conforme necessário
```

## 🚀 Fluxo de Uso Típico

### 1. Setup Inicial
1. Configure `adminBearer` com um token válido
2. Crie um customer usando "Create customer (Asaas)"
3. Anote o `asaasCustomerId` retornado

### 2. Fluxo de Depósito
1. Use "Create payment (Asaas)" para criar um pagamento
2. Simule confirmação com "Deposit webhook"
3. Verifique saldos com "Wallet balance"

### 3. Fluxo de Campanha
1. Aloque fundos com "Allocation - company → campaign"
2. Retenha fundos com "Hold - campaign principal → escrow"
3. Libere pagamento com "Release - escrow → influencer"
4. Processe saque com "Payout - influencer → asaas"

### 4. Reconciliação
1. Execute "Run D+1" no dia seguinte
2. Verifique relatórios de discrepâncias

## 📝 Notas Importantes

- **Idempotência**: Todas as operações de escrita usam `idempotencyKey` geradas automaticamente
- **Timestamps**: Scripts pre-request geram timestamps únicos automaticamente
- **Assinatura Webhook**: Webhooks incluem assinatura HMAC-SHA256 válida
- **Environments**: Sempre selecione o environment correto antes de executar requisições

## 🐛 Debugging

- Verifique se todas as variáveis de ambiente estão preenchidas
- Confirme que o `adminBearer` está válido e não expirado
- Para webhooks, certifique-se que `asaasWebhookSecret` está correto
- Use o console do Bruno para debug de scripts pre-request

## 🔄 Migrando do Postman

Se você estava usando a coleção do Postman:
1. As variáveis têm os mesmos nomes
2. Os payloads são idênticos
3. Scripts foram convertidos para sintaxe do Bruno
4. Documentação foi expandida em cada requisição
