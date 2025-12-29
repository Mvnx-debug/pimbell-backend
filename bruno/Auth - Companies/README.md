# Autenticação de Empresas - Better Auth

Documentação dos endpoints de autenticação para empresas usando Better Auth.

## Características

- **Base Path**: `/company/auth`
- **Registro**: Desabilitado via OTP (`disableSignUp: true`)
- **Métodos de Autenticação**: Email OTP apenas
- **Cookie de Sessão**: `company-session`
- **Duração da Sessão**: 7 dias
- **Verificação de Email**: Obrigatória

## Configurações Específicas

### Sessão
- Suporte a `activeOrganizationId` e `activeOrganizationRole`
- Cache de cookie por 5 minutos
- Atualização automática a cada 24h
- Cookies seguros em produção
- Suporte a subdomínios (*.pimbell.com)

### Rate Limiting
- 100 requisições por minuto
- Janela de 60 segundos

### Trusted Origins
- Desenvolvimento: localhost:3000, localhost:3333
- Produção: pimbell.com e subdomínios
- Configurável via `COMPANY_TRUSTED_ORIGINS`

## Fluxo de Autenticação

1. **Sign In**: Enviar email para receber OTP
2. **Verify**: Verificar código OTP recebido
3. **Session**: Obter dados da sessão ativa
4. **Sign Out**: Encerrar sessão

## Variáveis de Ambiente

- `COMPANY_AUTH_SECRET`: Chave secreta para JWT
- `COMPANY_TRUSTED_ORIGINS`: Origins adicionais (separados por vírgula)
- `COMPANY_GOOGLE_CLIENT_ID`: ID do cliente Google (opcional)
- `COMPANY_GOOGLE_CLIENT_SECRET`: Secret do Google (opcional)