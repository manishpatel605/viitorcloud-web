import { Details } from "@/templates/IndustrySolution";
import getMetadata from "@/utils/getMetadata";
import getPageSlugs from "@/utils/getPageSlugs";
import { getData } from "@/utils/useServer";

export async function generateStaticParams() {
  const slugs = await getPageSlugs("./data/industries");
  return slugs;
}
export default async function IndustriesDetailPage() {
  return <Details />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
