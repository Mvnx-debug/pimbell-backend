# Creators API

Endpoints para creators (influencers) gerenciarem suas informações e wallet.

## Wallet

### Saque

O sistema de saque permite que creators transfiram seu saldo disponível via PIX.

**Características:**
- Saque do valor total disponível
- Chave PIX deve ser CPF ou CNPJ
- Valor mínimo: R$ 10,00
- Taxa Asaas (R$ 3,67) descontada do creator
- Processamento imediato para PIX

**Fluxo:**
1. Creator solicita saque via `POST /creators/wallet/withdraw`
2. Sistema valida saldo e busca chave PIX
3. Cria transferência na Asaas
4. Registra payout no ledger (debita wallet do creator)
5. Webhook da Asaas confirma/falha transferência
6. Sistema atualiza status do saque
7. Se falhar, reverte lançamento no ledger

