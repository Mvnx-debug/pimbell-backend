import { Elysia } from 'elysia';
import { swagger } from '@elysiajs/swagger';
import { cors } from '@elysiajs/cors';
import { auth } from './auth/auth';
import { healthRoutes } from './routes/health';
import { meRoutes } from './routes/me';

export const app = new Elysia()
  // CORS
  .use(cors())

  // Swagger - documentação da API
  .use(swagger({
    documentation: {
      info: {
        title: 'Pimbell API',
        version: '1.0.0',
        description: 'API com autenticação usando Better Auth',
      },
      tags: [
        { name: 'Auth', description: 'Autenticação' },
        { name: 'User', description: 'Usuário' },
        { name: 'Health', description: 'Status' },
      ],
    },
  }))

  // Rota inicial
  .get('/', () => ({
    message: 'Pimbell API',
    version: '1.0.0',
    docs: '/swagger',
  }))

  // Health check
  .use(healthRoutes)

  // Rotas de autenticação documentadas no Swagger
  .post('/api/auth/sign-up/email', ({ request }) => auth.handler(request), {
    detail: {
      tags: ['Auth'],
      summary: 'Cadastrar usuário',
      description: 'Cria uma nova conta com email e senha',
      requestBody: {
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                email: { type: 'string', example: 'usuario@example.com' },
                password: { type: 'string', example: 'senha123' },
                name: { type: 'string', example: 'Marcos Nalin' },
              },
              required: ['email', 'password', 'name'],
            },
          },
        },
      },
    },
  })

  .post('/api/auth/sign-in/email', ({ request }) => auth.handler(request), {
    detail: {
      tags: ['Auth'],
      summary: 'Fazer login',
      description: 'Autentica com email e senha',
      requestBody: {
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                email: { type: 'string', example: 'usuario@example.com' },
                password: { type: 'string', example: 'senha123' },
              },
              required: ['email', 'password'],
            },
          },
        },
      },
    },
  })

  .post('/api/auth/sign-out', ({ request }) => auth.handler(request), {
    detail: {
      tags: ['Auth'],
      summary: 'Fazer logout',
      description: 'Encerra a sessão atual',
    },
  })

  .get('/api/auth/get-session', ({ request }) => auth.handler(request), {
    detail: {
      tags: ['Auth'],
      summary: 'Obter sessão',
      description: 'Retorna informações da sessão atual',
    },
  })

  // Fallback para outras rotas do Better Auth
  .all('/api/auth/*', ({ request }) => auth.handler(request))

  // Rotas protegidas
  .use(meRoutes);
