import { getData } from "@/utils/useServer";
import Banner from "../ContactUs/Banner";
import ServicesDetailSection from "./ServicesDetailSection";
import NewContactSection from "../HomePage/NewContactSection";

export default async function Services() {
  const data = await getData();
  const {
    body: {},
  } = data;
  return (
    <>
      <Banner />
      <ServicesDetailSection />
      <NewContactSection sectionClass={"bg-white"} />
    </>
  );
}
