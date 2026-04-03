import { pgTable, serial, text, varchar, timestamp, jsonb, boolean, integer } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: text('password').notNull(),
  name: varchar('name', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow().$onUpdate(() => new Date()),
});

export const contents = pgTable('contents', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  // Flexible JSONB for bio, contact, portfolio, social links, etc.
  data: jsonb('data').notNull().default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow().$onUpdate(() => new Date()),
});

export const templates = pgTable('templates', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description'),
  previewImage: text('preview_image'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const userTemplates = pgTable('user_templates', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  templateId: integer('template_id').references(() => templates.id).notNull(),
  isActive: boolean('is_active').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow().$onUpdate(() => new Date()),
});

// Relations
export const userTemplatesRelations = relations(userTemplates, ({ one }) => ({
	user: one(users, { fields: [userTemplates.userId], references: [users.id] }),
	template: one(templates, { fields: [userTemplates.templateId], references: [templates.id] }),
}));

export const contentsRelations = relations(contents, ({ one }) => ({
	user: one(users, { fields: [contents.userId], references: [users.id] }),
}));
