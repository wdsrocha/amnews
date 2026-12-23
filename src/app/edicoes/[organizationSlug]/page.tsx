import { Edition, getEditions } from "@/lib/api";
import { DataTable } from "../../../components/data-table";
import { columns } from "./../columns";
import { slugify } from "@/lib/utils";

export default async function Page({
  params,
}: {
  params: Promise<{ organizationSlug: string }>;
}) {
  const { organizationSlug } = await params;
  const editions = (await getEditions())
    .filter(
      (edition) => slugify(edition.organization) === organizationSlug
    )
    .sort((a: Edition, b: Edition) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

  if (!editions.length) {
    return (
      <div className="flex flex-col gap-y-2">
        <h1 className="font-semibold">Nenhuma edição encontrada</h1>
      </div>
    );
  }

  return (
    <DataTable
      title="Edições"
      description={editions[0].organization}
      columns={columns}
      data={editions}
    />
  );
}
