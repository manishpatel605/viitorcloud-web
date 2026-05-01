import { Detail } from "@/templates";
import getMetadata from "@/utils/getMetadata";
import getPageSlugs from "@/utils/getPageSlugs";
import { getData } from "@/utils/useServer";

export async function generateStaticParams() {
  const slugs = await getPageSlugs("./data/services");
  return slugs;
}

export default async function ServiceDetail() {
  return <Detail />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
