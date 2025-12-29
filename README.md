# Pimbell Backend

> API RESTful moderna com autenticação completa, desenvolvida com Bun, Elysia e Better Auth.

## 📋 Sobre o Projeto

Backend robusto para autenticação de usuários, construído com as tecnologias mais modernas do ecossistema JavaScript/TypeScript. Implementa autenticação baseada em sessões, gestão de usuários e documentação automática com Swagger.

### Principais Funcionalidades

✅ Autenticação completa (sign-up, sign-in, sign-out)  
✅ Gestão de sessões com cookies HttpOnly  
✅ Proteção de rotas com middleware  
✅ Hash de senhas com bcrypt  
✅ Documentação interativa (Swagger UI)  
✅ Validação de email único  
✅ Health check endpoint  

---

## 🚀 Tecnologias

| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| **[Bun](https://bun.sh)** | 1.3.5+ | Runtime JavaScript ultra-rápido |
| **[Elysia](https://elysiajs.com)** | 1.4.19+ | Framework web type-safe para Bun |
| **[Better Auth](https://better-auth.com)** | 1.4.9+ | Biblioteca de autenticação framework-agnostic |
| **[PostgreSQL](https://postgresql.org)** | 16+ | Banco de dados relacional |
| **[Drizzle ORM](https://orm.drizzle.team)** | Latest | ORM TypeScript-first |
| **[Docker](https://docker.com)** | - | Containerização do PostgreSQL |

---

## 📁 Estrutura do Projeto

```
pimbell-backend/
├── src/
│   ├── app.ts                      # Configuração principal do Elysia
│   ├── auth/
│   │   └── auth.ts                 # Setup do Better Auth
│   ├── database/
│   │   ├── index.ts                # Conexão PostgreSQL + Drizzle
│   │   ├── migrations/             # Migrations do banco
│   │   └── schema/
│   │       ├── users.ts            # Schema de usuários
│   │       ├── accounts.ts         # Schema de contas (OAuth)
│   │       ├── sessions.ts         # Schema de sessões
│   │       └── verifications-tokens.ts
│   └── routes/
│       ├── health.ts               # Endpoint de health check
│       └── me.ts                   # Rota protegida (perfil)
├── index.ts                        # Entry point do servidor
├── drizzle.config.ts               # Configuração do Drizzle
├── docker-compose.yml              # PostgreSQL containerizado
├── package.json
└── tsconfig.json
```

---

## ⚙️ Instalação e Configuração

### Pré-requisitos

- [Bun](https://bun.sh) >= 1.3.5
- [Docker](https://docker.com) (para PostgreSQL)
- [Git](https://git-scm.com)

### 1️⃣ Clonar o Repositório

```bash
git clone <seu-repositorio>
cd pimbell-backend
```

### 2️⃣ Instalar Dependências

```bash
bun install
```

### 3️⃣ Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Banco de Dados
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/pimbell

# Better Auth
BETTER_AUTH_SECRET=sua-chave-secreta-com-minimo-32-caracteres-aleatorios
BASE_URL=http://localhost:3000

# Servidor
PORT=3000
```

> **⚠️ Importante:** Gere um `BETTER_AUTH_SECRET` seguro. Use: `openssl rand -base64 32`

### 4️⃣ Iniciar Banco de Dados

```bash
# Iniciar PostgreSQL em background
docker-compose up -d

# Verificar se está rodando
docker ps
```

### 5️⃣ Executar Migrations

```bash
# Criar/atualizar tabelas no banco
bun run db:push

# Ou gerar migration SQL
bun run db:generate
bun run db:migrate
```

### 6️⃣ Iniciar Servidor

```bash
# Desenvolvimento (com hot reload)
bun run dev

# Produção
bun run start
```

### 🌐 Acessar a Aplicação

- **API Base**: http://localhost:3000
- **Swagger UI**: http://localhost:3000/swagger
- **Health Check**: http://localhost:3000/health

---

## 📚 Documentação da API

### Autenticação

#### Cadastro de Usuário

```http
POST /api/auth/sign-up/email
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "SenhaSegura123!",
  "name": "Marcos Nalin"
}
```

**Resposta (200):**
```json
{
  "user": {
    "id": "clx...",
    "email": "usuario@example.com",
    "name": "Marcos Nalin",
    "emailVerified": false
  },
  "session": {
    "token": "...",
    "expiresAt": "2025-01-29T..."
  }
}
```

#### Login

```http
POST /api/auth/sign-in/email
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "SenhaSegura123!"
}
```

#### Logout

```http
POST /api/auth/sign-out
Cookie: better-auth.session_token=<token>
```

#### Obter Sessão Atual

```http
GET /api/auth/get-session
Cookie: better-auth.session_token=<token>
```

### Rotas Protegidas

#### Perfil do Usuário

```http
GET /me
Cookie: better-auth.session_token=<token>
```

**Resposta (200):**
```json
{
  "user": {
    "id": "clx...",
    "email": "usuario@example.com",
    "name": "Marcos Nalin"
  },
  "session": {
    "userId": "clx...",
    "expiresAt": "2025-01-29T..."
  }
}
```

**Erro (401):**
```json
{
  "error": "Não autenticado"
}
```

---

## 🗄️ Schema do Banco de Dados

### Tabela: `users`

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | VARCHAR(255) PK | ID único do usuário |
| name | VARCHAR(255) | Nome completo |
| email | VARCHAR(320) UNIQUE | Email (RFC 5321) |
| emailVerified | BOOLEAN | Email verificado |
| image | VARCHAR(500) | URL da foto de perfil |
| createdAt | TIMESTAMP | Data de criação |
| updatedAt | TIMESTAMP | Última atualização |

### Relacionamentos

- `users` ← `accounts` (1:N) - Suporte a OAuth providers
- `users` ← `sessions` (1:N) - Sessões ativas
- `users` ← `verification_tokens` (1:N) - Tokens de verificação

---

## 🔐 Segurança

### Implementado

✅ **Hash de senhas** - Bcrypt com salt rounds  
✅ **Sessões seguras** - Tokens armazenados no banco  
✅ **Cookies HttpOnly** - Previne XSS  
✅ **Validação de email único** - Constraint no banco  
✅ **Expiração de sessões** - Timeout configurável  

### Recomendações para Produção

⚠️ Habilitar `useSecureCookies: true` (requer HTTPS)  
⚠️ Habilitar CSRF protection  
⚠️ Implementar rate limiting  
⚠️ Adicionar validação de schemas (Zod/Typebox)  
⚠️ Configurar CORS adequadamente  

---

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento
bun run dev          # Inicia servidor com hot reload

# Banco de Dados
bun run db:push      # Aplica schema ao banco (sem migrations)
bun run db:generate  # Gera arquivos de migration
bun run db:migrate   # Executa migrations pendentes
bun run db:studio    # Abre Drizzle Studio (GUI do banco)

# Produção
bun run start        # Inicia servidor (produção)

# Qualidade de Código
bun run lint         # Executa linter (se configurado)
bun run format       # Formata código (se configurado)
```

---

## 🐛 Troubleshooting

### Erro: "connect ECONNREFUSED ::1:5432"

**Problema:** PostgreSQL não está rodando.

**Solução:**
```bash
docker-compose up -d
docker ps  # Verificar se está rodando
```

### Erro: "relation 'users' does not exist"

**Problema:** Migrations não foram executadas.

**Solução:**
```bash
bun run db:push
```

### Erro: "Invalid session"

**Problema:** Cookie expirado ou inválido.

**Solução:** Faça login novamente via `/api/auth/sign-in/email`

---

## 🚀 Deploy

### Opções Recomendadas

- **[Railway](https://railway.app)** - Deploy automático + PostgreSQL
- **[Fly.io](https://fly.io)** - Suporte nativo a Bun
- **[Render](https://render.com)** - Free tier disponível

### Variáveis de Ambiente (Produção)

```env
DATABASE_URL=postgresql://user:pass@host:5432/db
BETTER_AUTH_SECRET=<gerar-novo-secret>
BASE_URL=https://seu-dominio.com
PORT=3000
NODE_ENV=production
```

---

## 📝 Próximos Passos

- [ ] Implementar validação de schemas (Zod)
- [ ] Adicionar testes (Bun test)
- [ ] Rate limiting com `@elysiajs/rate-limit`
- [ ] Upload de avatar de usuário
- [ ] Verificação de email
- [ ] OAuth (Google, GitHub)
- [ ] Refresh tokens
- [ ] Logs estruturados (Pino)

---

## 📄 Licença

Este projeto está sob a licença MIT.

---

## 👨‍💻 Desenvolvedor

Desenvolvido com 💙 usando Bun e Elysia.
