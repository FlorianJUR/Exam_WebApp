// Le formulaire. Il sert pour AJOUTER et pour MODIFIER :
//  - ajouter  : on ne donne pas "item" -> les champs sont vides
//  - modifier : on donne "item"        -> les champs sont déjà remplis
import type { Table } from "@/db/schema";

// Les "props" = les informations que la page donne au composant
type FormProps = {
  action: (formData: FormData) => Promise<void>; // la fonction à appeler à l'envoi
  buttonLabel: string; // le texte du bouton ("Ajouter", "Enregistrer"...)
  item?: Table; // le "?" veut dire : facultatif
};

export function Form({ action, buttonLabel, item }: FormProps) {
  return (
    // action={action} : à l'envoi, Next.js appelle la fonction reçue dans les props
    <form action={action} className="form">
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <input
        name="title"
        placeholder="Titre"
        required
        defaultValue={item?.title}
        className="input"
      />

      <input
        name="description"
        placeholder="Description"
        required
        defaultValue={item?.description}
        className="input"
      />

      <input
        name="prix"
        placeholder="Prix (€)"
        required
        defaultValue={item?.price ?? ""}
        className="input"
      />

      <button type="submit" className="btn btn-primary">
        {buttonLabel}
      </button>
    </form>
  );
}
