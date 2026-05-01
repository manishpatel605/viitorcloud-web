import { Services } from "@/templates/Services";
import getMetadata from "@/utils/getMetadata";
import { getData } from "@/utils/useServer";
export default async function ServiceMainPage() {
  return <Services />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
