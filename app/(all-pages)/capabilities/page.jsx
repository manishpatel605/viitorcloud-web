import { Capabilities } from "@/templates/Capabilities";
import getMetadata from "@/utils/getMetadata";
import { getData } from "@/utils/useServer";

export default async function ServiceMainPage() {
  return <Capabilities />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
