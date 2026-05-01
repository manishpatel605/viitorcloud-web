import { Solutions } from "@/templates/Solutions";
import getMetadata from "@/utils/getMetadata";
import { getData } from "@/utils/useServer";
export default async function SolutionsMainPage() {
  return <Solutions />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
