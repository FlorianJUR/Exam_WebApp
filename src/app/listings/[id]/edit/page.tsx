// Page de modification : /edit?id=3
// Le dossier "edit" + le fichier "page.tsx" créent automatiquement l'adresse /edit.
import { eq } from "drizzle-orm";
import Link from "next/link";
import { updateAction } from "@/app/actions";
import { Form } from "@/components/Form";
import { getDb } from "@/db";
import { pgtable } from "@/db/schema";

// La page lit la base : on la calcule à chaque visite (sinon le build plante)
export const dynamic = "force-dynamic";

export default async function EditPage({
  params,
}: {
  params: Promise<{ id?: string }>; // ce qui est écrit après le "?" dans l'adresse
}) {
  // 1. Lire l'id dans l'adresse (/edit?id=3 -> id = "3")
  const { id } = await params;

  // 2. Vérifier que c'est bien un nombre. Sinon : page "introuvable" (404)
  //if (!id || !/^\d{1,9}$/.test(id)) {
  //  notFound();
  //}

  // 3. Chercher la ligne dans la db. Équivalent SQL :
  //    SELECT * FROM pgtable WHERE id = 3
  const rows = await getDb()
    .select()
    .from(pgtable)
    .where(eq(pgtable.id, Number(id)));
  const item = rows[0];

  // 4. Si elle n'existe pas (ou plus) : page "introuvable" (404)
  //if (!item) {
  //  notFound();
  //}

  return (
    <main className="container">
      <h1>Modifier</h1>

      <section className="card">
        <Form action={updateAction} buttonLabel="Enregistrer" item={item} />
      </section>

      <p>
        <Link href="/">Retour à la liste</Link>
      </p>
    </main>
  );
}
