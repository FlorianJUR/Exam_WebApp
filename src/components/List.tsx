// La liste des livres. Elle ne lit pas la base elle-même :
// la page lui donne les livres dans la "prop" books.
import { deleteAction } from "@/app/actions";
import type { Table } from "@/db/schema";
import Link from "next/link";

export function List({ pgtable }: { pgtable: Table[] }) {
  // Si la base est vide, on affiche un message au lieu d'une liste vide
  if (pgtable.length === 0) {
    return <p className="empty">Aucun livre pour le moment.</p>;
  }
  // <Link href={`/edit?id=${table.id}`} dans le dossier app/edit/page.tsx
  return (
    <ul className="table-list">
      {pgtable.map((table) => (
        <li key={table.id} className="table-item">
          <div>
            <span>
              <strong>{table.title}</strong> Prix: {table.price}
              <p>{table.description}</p>
            </span>
            <p className="added-on">
              Ajouté le{" "}
              <time dateTime={table.createdAt.toISOString()}>
                {table.createdAt.toLocaleString("fr-BE", {
                  dateStyle: "short",
                  timeStyle: "short",
                  timeZone: "Europe/Brussels",
                })}
              </time>
            </p>
          </div>
          <div className="table-actions">
            <Link
              href={`/listings/${table.id}/edit`}
              className="btn btn-secondary"
            >
              Modifier
            </Link>

            <form action={deleteAction}>
              <input type="hidden" name="id" value={table.id} />
              <button type="submit" className="btn btn-danger">
                Supprimer
              </button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}
