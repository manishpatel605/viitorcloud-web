import { Technologies } from "@/templates";
import getMetadata from "@/utils/getMetadata";
import { getData } from "@/utils/useServer";
export default async function TechnologiesPage() {
  return <Technologies />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
