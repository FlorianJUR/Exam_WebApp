// On importe de Drizzle les outils pour DÉCRIRE une table PostgreSQL :
//  - pgTable : crée la description d'une table
//  - serial  : un nombre entier qui s'incrémente tout seul (1, 2, 3...)
//  - varchar : un texte court (avec une longueur maximale)
import { pgTable, serial, varchar } from "drizzle-orm/pg-core";

// "books" = le nom de la table dans PostgreSQL.
// "export const books" = le nom qu'on utilisera dans le code TypeScript.
export const books = pgTable("books", {
  // Identifiant unique de chaque livre. PostgreSQL le génère tout seul.
  id: serial("id").primaryKey(),

  // Titre du livre. notNull() = obligatoire (la base refuse une valeur vide/absente).
  title: varchar("title", { length: 255 }).notNull(),

  // Auteur du livre. Obligatoire aussi.
  author: varchar("author", { length: 255 }).notNull(),
  dates: varchar("dates", { length: 255 }),
  test: varchar("test", { length: 255 }),
  test3: varchar("test3", { length: 255 }),
});

// Type TypeScript d'UNE ligne de la table : { id: number; title: string; author: string }
// Drizzle le déduit tout seul du schéma ci-dessus, on n'a rien à écrire en plus.
export type Book = typeof books.$inferSelect;
