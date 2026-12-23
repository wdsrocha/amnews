import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getEdition, getOrganizations } from "@/lib/api";
import { format } from "date-fns";
import { redirect } from "next/navigation";
import { EditEditionForm } from "./form";
import { Separator } from "@/components/ui/separator";
import { slugify, stringToDate } from "@/lib/utils";

export default async function Page({
  params,
}: {
  params: Promise<{ organizationSlug: string; date: string }>;
}) {
  const { organizationSlug, date } = await params;
  const edition = await getEdition(organizationSlug, date);
  const organizations = await getOrganizations();

  if (!edition) {
    return (
      <div className="flex flex-col gap-y-2">
        <h1 className="font-semibold">Edição não encontrada</h1>
      </div>
    );
  }

  return (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/edicoes">Edições</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={`/edicoes/${slugify(edition.organization)}/`}>
              {edition.organization}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink
              href={`/edicoes/${slugify(edition.organization)}/${
                edition.date
              }/`}
            >
              {format(stringToDate(edition.date), "dd/MM/yyyy")}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Editar</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex flex-col gap-y-2">
        <h1 className="font-semibold">Editar Edição</h1>
        <Separator />
      </div>
      <EditEditionForm edition={edition} organizations={organizations} />
    </>
  );
}
