import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '@/database';
import { users } from '@/database/schema/users';
import { accounts } from '@/database/schema/accounts';
import { sessions } from '@/database/schema/sessions';
import { verificationTokens } from '@/database/schema/verifications-tokens';

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      user: users,
      account: accounts,
      session: sessions,
      verification: verificationTokens,
    },
  }),
  emailAndPassword: {
    enabled: true,
  },
  secret: process.env.BETTER_AUTH_SECRET!,
  baseURL: process.env.BASE_URL || 'http://localhost:3000',
  advanced: {
    useSecureCookies: false,
    crossSubDomainCookies: {
      enabled: false,
    },
    disableCSRFCheck: true,
  },
});