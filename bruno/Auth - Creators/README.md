# Autenticação de Criadores - Better Auth

Documentação dos endpoints de autenticação para criadores usando Better Auth.

## Características

- **Base Path**: `/creator/auth`
- **Registro**: Habilitado via OTP (`disableSignUp: false`)
- **Métodos de Autenticação**: Email OTP e Telefone OTP
- **Cookie de Sessão**: Padrão do Better Auth
- **Duração da Sessão**: 7 dias
- **Verificação de Email**: Obrigatória (`requireEmailVerification: true`)

## Configurações Específicas

### Telefone
- **Auto-registro**: Cria conta automaticamente na verificação
- **Email temporário**: `{telefone}@temp.pimbell.com`
- **Nome temporário**: `User {telefone}`
- **Validação**: Formato brasileiro e internacional
- **Verificação inicial**: Não obrigatória (`requireVerification: false`)

### Sessão
- Cache de cookie por 5 minutos
- Atualização automática a cada 24h
- Suporte completo ao Expo/React Native
- Trusted origins incluem URLs do Expo

### Rate Limiting
- 100 requisições por minuto
- Janela de 60 segundos

### Trusted Origins
- Desenvolvimento: localhost:3000, localhost:8081, localhost:8082
- Expo: exp://localhost:8081, exp://127.0.0.1:8081
- React Native: com.pimbell.app://
- Configurável via `CREATOR_TRUSTED_ORIGINS`

## Fluxos de Autenticação

### Email
1. **Sign Up/In**: Enviar email para receber OTP
2. **Verify**: Verificar código OTP recebido
3. **Session**: Obter dados da sessão ativa
4. **Sign Out**: Encerrar sessão

### Telefone
1. **Sign Up**: Enviar telefone para receber SMS
2. **Verify**: Verificar código SMS (cria conta automaticamente)
3. **Session**: Obter dados da sessão ativa
4. **Sign Out**: Encerrar sessão

## Variáveis de Ambiente

- `CREATOR_AUTH_SECRET`: Chave secreta para JWT
- `CREATOR_TRUSTED_ORIGINS`: Origins adicionais (separados por vírgula)
- `CREATOR_GOOGLE_CLIENT_ID`: ID do cliente Google (opcional)
- `CREATOR_GOOGLE_CLIENT_SECRET`: Secret do Google (opcional)

## Observações

- SMS em desenvolvimento apenas loga no console
- Produção requer configuração de serviço SMS real
- Suporte completo a aplicações mobile via Expo