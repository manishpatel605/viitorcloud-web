import { getData } from "@/utils/useServer";
import getMetadata from "@/utils/getMetadata";
import { MainPage } from "@/templates/HirePage";

export default async function HireMain() {
  return <MainPage />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
