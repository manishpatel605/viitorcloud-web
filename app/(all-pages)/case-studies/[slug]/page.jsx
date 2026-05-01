import { Detail } from "@/templates/CaseStudy";
import getPageSlugs from "@/utils/getPageSlugs";
import { getData } from "@/utils/useServer";
import getMetadata from "@/utils/getMetadata";

export async function generateStaticParams() {
  const slugs = await getPageSlugs("./data/case-studies");
  return slugs;
}

export default async function CaseStudyPage() {
  return <Detail />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
