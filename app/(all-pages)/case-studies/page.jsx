import { getData } from "@/utils/useServer";
import getMetadata from "@/utils/getMetadata";
import { CaseStudy } from "@/templates/CaseStudy";

export default async function CaseStudiesMain() {
  return <CaseStudy />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
