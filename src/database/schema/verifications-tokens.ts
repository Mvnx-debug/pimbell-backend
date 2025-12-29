import { pgTable, varchar, timestamp, primaryKey } from 'drizzle-orm/pg-core';

/**
 * Tabela de tokens de verificação
 * Usada para verificação de email, reset de senha, etc
 */
export const verificationTokens = pgTable(
  'verification_tokens',
  {
    identifier: varchar('identifier', { length: 320 }).notNull(),
    token: varchar('token', { length: 500 }).notNull(),
    expiresAt: timestamp('expires_at').notNull(),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.identifier, table.token] }),
  })
);

