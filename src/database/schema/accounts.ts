import { pgTable, varchar, timestamp } from 'drizzle-orm/pg-core';
import { users } from './users';

/**
 * Tabela de contas de autenticação
 * Vincula usuários a provedores de autenticação (email/senha, OAuth, etc)
 */
export const accounts = pgTable('accounts', {
  id: varchar('id', { length: 255 }).primaryKey(),
  accountId: varchar('accountId', { length: 255 }).notNull(),
  providerId: varchar('providerId', { length: 255 }).notNull(),
  userId: varchar('userId', { length: 255 })
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  provider: varchar('provider', { length: 50 }).default('credential'),
  providerAccountId: varchar('providerAccountId', { length: 255 }).default(''),
  password: varchar('password', { length: 255 }),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
});
