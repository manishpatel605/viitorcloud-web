import { Detail } from "@/templates/Capabilities";
import getMetadata from "@/utils/getMetadata";
import getPageSlugs from "@/utils/getPageSlugs";
import { getData } from "@/utils/useServer";

export async function generateStaticParams() {
  const slugs = await getPageSlugs("./data/capabilities");
  return slugs;
}

export default async function CapabilitiesDetailPage() {
  return <Detail />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
