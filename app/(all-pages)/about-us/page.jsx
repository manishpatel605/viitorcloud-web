import AboutUs from "@/templates/AboutUs";
import getMetadata from "@/utils/getMetadata";
import { getData } from "@/utils/useServer";

export default async function AboutUsPage() {
  return <AboutUs />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
