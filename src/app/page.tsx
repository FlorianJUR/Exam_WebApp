import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { pgtable } from "@/db/schema";
import { Form } from "@/components/Form";
import { List } from "@/components/List";
import { addAction } from "./actions";
// La page lit la base de données : on demande à Next.js de la calculer à chaque
// visite. Sans cette ligne, Next.js essaie de la fabriquer pendant le BUILD
// (dans GitHub / Docker, où la base n'existe pas) et le build plante.
export const dynamic = "force-dynamic";

// "async" : cette page est un Server Component, elle peut donc attendre
// la base de données directement avec "await" (pas besoin de useEffect)
export default async function HomePage() {
  // Équivalent SQL : SELECT * FROM books ORDER BY id DESC
  // desc = du plus récent (id le plus grand) au plus ancien.
  const allTableElem = await getDb()
    .select()
    .from(pgtable)
    .orderBy(desc(pgtable.id));

  return (
    <main className="container">
      <h1>Site de petites annonces pour les objets étudients</h1>

      <section className="card">
        <h2>Publier une annonce</h2>
        <Form action={addAction} buttonLabel="Ajouter" />
      </section>

      <section className="card">
        <h2>Liste des annonces</h2>
        <List pgtable={allTableElem} />
      </section>
    </main>
  );
}
