import { IMAGE_URL } from "@/config";
import { Csr } from "@/templates";
import { getData } from "@/utils/useServer";
import getMetadata from "@/utils/getMetadata";
export default function LeadershipPage() {
  return <Csr />;
}
export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
