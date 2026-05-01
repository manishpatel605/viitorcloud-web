import { HomePage } from "@/templates";
import getMetadata from "@/utils/getMetadata";
import { getData } from "@/utils/useServer";

export default async function HomeMain() {
  return <HomePage />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data ?? {};
  return getMetadata(head);
}
