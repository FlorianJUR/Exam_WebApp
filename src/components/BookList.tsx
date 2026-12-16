// La liste des livres. Elle ne lit pas la base elle-même :
// la page lui donne les livres dans la "prop" books.
import type { Book } from "@/db/schema";

export function BookList({ books }: { books: Book[] }) {
  // Si la base est vide, on affiche un message au lieu d'une liste vide
  if (books.length === 0) {
    return <p className="empty">Aucun livre pour le moment.</p>;
  }

  return (
    <ul className="book-list">
      {/* .map() transforme chaque livre en un élément <li>.
          key={book.id} : React a besoin d'un identifiant unique par élément. */}
      {books.map((book) => (
        <li key={book.id} className="book-item">
          <strong>{book.title}</strong>
          <span>de {book.author}</span>
        </li>
      ))}
    </ul>
  );
}
