# Autenticação de Administradores - Better Auth

Documentação dos endpoints de autenticação para administradores usando Better Auth.

## Características

- **Base Path**: `/admin/auth`
- **Registro**: Desabilitado (`disableSignUp: true`)
- **Métodos de Autenticação**: Email OTP apenas
- **Cookie de Sessão**: `admin-session`
- **Duração da Sessão**: 7 dias
- **Sistema de Roles**: Habilitado
- **Email/Password**: Desabilitado (`enabled: false`)

## Configurações Específicas

### Segurança
- Apenas administradores pré-cadastrados podem fazer login
- Sistema completo de roles e permissões
- Cookie específico para isolamento de sessão
- Logs de auditoria para ações administrativas

### Sessão
- Cache de cookie por 5 minutos
- Atualização automática a cada 24h
- Cookie seguro em produção (`sameSite: none`)
- Suporte a Expo para apps administrativos

### Database Schema
- Tabelas específicas para roles (`adminUsersRoles`)
- Relacionamento user-role (`adminUsersUserRoles`)
- Isolamento completo de dados administrativos

### Rate Limiting
- 100 requisições por minuto
- Janela de 60 segundos

### Trusted Origins
- Desenvolvimento: localhost:3000, localhost:8082
- Expo Admin: exp://localhost:8082, exp://127.0.0.1:8082
- React Native Admin: com.eyna.admin://
- Configurável via `ADMIN_TRUSTED_ORIGINS`

## Fluxo de Autenticação

1. **Sign In**: Enviar email para receber OTP (apenas admins cadastrados)
2. **Verify**: Verificar código OTP recebido
3. **Session**: Obter dados da sessão ativa (inclui roles)
4. **Sign Out**: Encerrar sessão (com logs de auditoria)

## Sistema de Roles

O sistema de administração inclui:
- Tabela de roles (`adminUsersRoles`)
- Relacionamento many-to-many user-role
- Permissões granulares por funcionalidade
- Validação de acesso baseada em roles

## Variáveis de Ambiente

- `ADMIN_AUTH_SECRET`: Chave secreta para JWT
- `ADMIN_AUTH_URL`: URL base para redirecionamentos
- `ADMIN_TRUSTED_ORIGINS`: Origins adicionais (separados por vírgula)
- `ADMIN_GOOGLE_CLIENT_ID`: ID do cliente Google (opcional)
- `ADMIN_GOOGLE_CLIENT_SECRET`: Secret do Google (opcional)

## Observações de Segurança

- Administradores devem ser criados manualmente no banco
- Não há auto-registro por questões de segurança
- Sessões administrativas são isoladas de outros tipos de usuário
- Logs de auditoria para todas as ações administrativas
- Suporte a aplicações administrativas mobile via Expo