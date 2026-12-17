import type { Table } from "@/db/schema";

type FormProps = {
  action: (formData: FormData) => Promise<void>;
  buttonLabel: string;
  item?: Table;
};

export function Form({ action, buttonLabel, item }: FormProps) {
  return (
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
        name="price"
        placeholder="Prix (€)"
        required
        defaultValue={item?.price}
        className="input"
      />

      <button type="submit" className="btn btn-primary">
        {buttonLabel}
      </button>
    </form>
  );
}
