# Admin - Withdrawals

Endpoints para gerenciamento de solicitações de saque dos creators.

## Fluxo Completo

### 1. Creator Solicita Saque
O creator solicita saque via `POST /creators/wallet/withdraw`. O sistema:
- Valida saldo mínimo (R$ 10,00)
- Verifica chave PIX cadastrada
- Cria solicitação com status `requested`
- **NÃO processa na Asaas ainda**

### 2. Admin Visualiza Solicitações
- `GET /admin/withdrawals?status=requested` - Lista solicitações pendentes
- `GET /admin/withdrawals/:id` - Visualiza detalhes

### 3. Admin Aprova ou Rejeita

**Aprovação** (`POST /admin/withdrawals/:id/approve`):
- Sistema cria transferência PIX na Asaas
- Registra payout no ledger (debita wallet do creator)
- Atualiza status para `processing`
- Envia notificação: "Saque aprovado"

**Rejeição** (`POST /admin/withdrawals/:id/reject`):
- Atualiza status para `rejected`
- Registra motivo (opcional)
- Envia notificação: "Saque rejeitado"

### 4. Webhook da Asaas Confirma
- Status `DONE` → `completed` + notificação de sucesso
- Status `FAILED` → `failed` + reverte ledger + notificação de falha

## Status Possíveis

- `requested` - Aguardando aprovação do admin
- `approved` - Aprovado pelo admin (transitório)
- `rejected` - Rejeitado pelo admin
- `processing` - Sendo processado na Asaas
- `completed` - Transferência concluída
- `failed` - Transferência falhou
- `cancelled` - Cancelado

## Notificações

### Para o Creator
- **Aprovação**: "Seu saque de R$ X foi aprovado e está sendo processado"
- **Rejeição**: "Seu saque de R$ X foi rejeitado. {motivo}"
- **Conclusão**: "Seu saque de R$ X foi concluído com sucesso"
- **Falha**: "Houve um problema ao processar seu saque. Contate o suporte."

## Permissões

Todos os endpoints requerem autenticação de admin via Bearer token.

