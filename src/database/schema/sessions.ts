import { pgTable, varchar, timestamp } from 'drizzle-orm/pg-core';
import { users } from './users';

/**
 * Tabela de sessões
 * Gerencia sessões ativas dos usuários autenticados
 */
export const sessions = pgTable('sessions', {
  id: varchar('id', { length: 255 }).primaryKey(),
  userId: varchar('userId', { length: 255 })
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  token: varchar('token', { length: 500 }).notNull().unique(),
  expiresAt: timestamp('expiresAt').notNull(),
  ipAddress: varchar('ipAddress', { length: 100 }),
  userAgent: varchar('userAgent', { length: 500 }),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
});
