import { Detail } from "@/templates/Report";
import getMetadata from "@/utils/getMetadata";
import getPageSlugs from "@/utils/getPageSlugs";
import { getData } from "@/utils/useServer";

export async function generateStaticParams() {
  const slugs = await getPageSlugs("./data/report");
  return slugs;
}

export default async function ReportDetailPage() {
  return <Detail />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
