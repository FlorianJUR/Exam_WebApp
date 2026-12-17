import { pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

export const pgtable = pgTable("db_annonces", {
  id: serial("id").primaryKey(),

  title: varchar("title", { length: 255 }).notNull(),

  description: varchar("description", { length: 255 }).notNull(),
  price: varchar("price", { length: 255 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Table = typeof pgtable.$inferSelect;
