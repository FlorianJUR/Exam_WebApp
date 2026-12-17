// "use server" = TOUT ce fichier s'exécute uniquement sur le SERVEUR (jamais dans le navigateur)

"use server";

import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { pgtable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function addAction(formData: FormData) {
  // 1. Récupérer ce que l'utilisateur a écrit
  const title = String(formData.get("title"));
  const description = String(formData.get("description"));
  const date = String(formData.get("date"));

  // 2. Écrire dans la db
  await getDb().insert(pgtable).values({ title, description, date });
  revalidatePath("/");
}

export async function updateAction(formData: FormData) {
  // 1. Récupérer les nouvelles valeurs tapées dans le formulaire
  const id = Number(formData.get("id"));
  const title = String(formData.get("title"));
  const description = String(formData.get("description"));
  const date = String(formData.get("date"));

  await getDb()
    .update(pgtable)
    .set({ title, description, date })
    .where(eq(pgtable.id, id));

  // 3. Recalculer la liste, puis retourner sur la page d'accueil
  revalidatePath("/");
  redirect("/");
}

export async function deleteAction(formData: FormData) {
  const id = Number(formData.get("id"));
  await getDb().delete(pgtable).where(eq(pgtable.id, id));
  revalidatePath("/");
}
