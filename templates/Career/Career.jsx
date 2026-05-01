import { ReadyToGetStarted, WhyHire } from "@/components";
import { getData } from "@/utils/useServer";
import Banner from "./Banner";
import ContactInfo from "./ContactInfo";
import CtoSpeaks from "./CtoSpeaks";
import EmployeeSpeaks from "./EmployeeSpeaks";
import FilterForm from "./FilterForm";
import LifeViitor from "./LifeViitor";
import LookingFor from "./LookingFor";

async function CareerTemplate() {
  const data = await getData();
  const {
    body: { lifeAtViitorCloud },
  } = data;
  return (
    <>
      <Banner />
      <FilterForm />
      <LifeViitor lifeAtViitorCloudData={lifeAtViitorCloud} />
      <CtoSpeaks />
      <WhyHire isBtn={false} />
      <LookingFor />
      <ContactInfo />
      <ReadyToGetStarted isBtn />
      <EmployeeSpeaks />
      {/* <ExploreViitorcloudCareer /> */}
    </>
  );
}

export default CareerTemplate;
