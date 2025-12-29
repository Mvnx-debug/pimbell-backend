import { Elysia } from 'elysia';
import { auth } from '@/auth/auth';

export const meRoutes = new Elysia()
  .get('/me', async ({ request, set }) => {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      set.status = 401;
      return { error: 'Não autenticado' };
    }

    return {
      user: session.user,
      session: session.session,
    };
  });
