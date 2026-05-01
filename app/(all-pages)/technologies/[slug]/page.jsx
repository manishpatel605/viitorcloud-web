import { Details } from "@/templates/Technologies";
import getMetadata from "@/utils/getMetadata";
import getPageSlugs from "@/utils/getPageSlugs";
import { getData } from "@/utils/useServer";
export async function generateStaticParams() {
  const slugs = await getPageSlugs("./data/technologies");
  return slugs;
}

export default async function TechnologiesDetailPage() {
  return <Details />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
