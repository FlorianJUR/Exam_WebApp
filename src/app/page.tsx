import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { books } from "@/db/schema";
import { BookForm } from "@/components/BookForm";
import { BookList } from "@/components/BookList";

// La page lit la base de données : on demande à Next.js de la recalculer à
// chaque visite. (Sans ça, Next essaierait de lire la base pendant le build
// de l'image Docker, où elle n'existe pas, et le build échouerait.)
export const dynamic = "force-dynamic";

// "async" : cette page est un Server Component, elle peut donc attendre
// la base de données directement avec "await" (pas besoin de useEffect).
export default async function HomePage() {
  // Équivalent SQL : SELECT * FROM books ORDER BY id DESC
  // desc = du plus récent (id le plus grand) au plus ancien.
  const allBooks = await getDb().select().from(books).orderBy(desc(books.id));

  return (
    <main className="container">
      <h1>Ma Bibliothèque</h1>

      <section className="card">
        <h2>Ajouter un livre</h2>
        <BookForm />
      </section>

      {/* La liste est EN DESSOUS du formulaire */}
      <section className="card">
        <h2>Mes livres</h2>
        <BookList books={allBooks} />
      </section>
    </main>
  );
}
