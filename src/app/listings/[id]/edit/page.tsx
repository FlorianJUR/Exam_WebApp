import { eq } from "drizzle-orm";
import Link from "next/link";
import { updateAction } from "@/app/actions";
import { Form } from "@/components/Form";
import { getDb } from "@/db";
import { pgtable } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function EditPage({
  params,
}: {
  params: Promise<{ id?: string }>;
}) {
  const { id } = await params;

  const rows = await getDb()
    .select()
    .from(pgtable)
    .where(eq(pgtable.id, Number(id)));
  const item = rows[0];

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
