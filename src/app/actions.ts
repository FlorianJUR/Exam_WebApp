// aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa

// "use server" = TOUT ce fichier s'exécute uniquement sur le SERVEUR (jamais dans
// le navigateur). C'est pour ça qu'on peut y parler directement à la base de données.
"use server";

import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { books } from "@/db/schema";

// Cette fonction est appelée automatiquement quand on envoie le formulaire.
// Next.js lui donne un "formData" : un objet qui contient ce qui a été tapé
// dans les champs. Chaque valeur est retrouvée grâce à l'attribut name="..." du champ.
export async function addBook(formData: FormData) {
  // 1. Récupérer ce que l'utilisateur a écrit
  const title = String(formData.get("title"));
  const author = String(formData.get("author"));
  const dates = String(formData.get("dates"));

  // 2. Écrire dans la base : équivalent SQL de
  //    INSERT INTO books (title, author) VALUES ('...', '...')
  //    (l'id est ajouté automatiquement par PostgreSQL)
  await getDb().insert(books).values({ title, author, dates });

  // 3. Dire à Next.js : "la page / a changé, recalcule-la".
  //    Sans cette ligne, le nouveau livre n'apparaîtrait pas dans la liste.
  revalidatePath("/");
}
