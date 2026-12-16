// Le formulaire pour ajouter un livre.
import { addBook } from "@/app/actions";

export function BookForm() {
  return (
    // action={addBook} : quand on clique sur "Ajouter", Next.js envoie les champs
    // à la fonction addBook (dans actions.ts), qui s'exécute sur le serveur.
    <form action={addBook} className="form">
      {/* name="title" : c'est CE nom que addBook utilise pour lire la valeur.
          required : le navigateur refuse l'envoi si le champ est vide. */}
      <input
        name="title"
        placeholder="Titre du livre"
        required
        className="input"
      />
      <input name="author" placeholder="Auteur" required className="input" />

      {/* Un bouton de type "submit" envoie le formulaire */}
      <button type="submit" className="button">
        Ajouter
      </button>
    </form>
  );
}
