import ManageImpactTeams from "@/templates/ManageImpactTeams";
import getMetadata from "@/utils/getMetadata";
import { getData } from "@/utils/useServer";

export default async function OnboardManagedImpactTeams() {
  return <ManageImpactTeams />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
