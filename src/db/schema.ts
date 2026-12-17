// On importe de Drizzle les outils pour DÉCRIRE une table PostgreSQL :
//  - pgTable : crée la description d'une table
//  - serial  : un nombre entier qui s'incrémente tout seul (1, 2, 3...)
//  - varchar : un texte court (avec une longueur maximale)

// "books" = le nom de la table dans PostgreSQL.
// "export const books" = le nom qu'on utilisera dans le code TypeScript.
import { pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

export const pgtable = pgTable("db_annonces", {
  // Identifiant unique de chaque livre. PostgreSQL le génère tout seul.
  id: serial("id").primaryKey(),

  // Titre du livre. notNull() = obligatoire (la base refuse une valeur vide/absente).
  title: varchar("title", { length: 255 }).notNull(),

  // Auteur du livre. Obligatoire aussi.
  description: varchar("description", { length: 255 }).notNull(),
  price: varchar("price", { length: 255 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Table = typeof pgtable.$inferSelect;
