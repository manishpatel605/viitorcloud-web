import { OurSuccessStory } from "@/components";
import { getData } from "@/utils/useServer";
import NewContactSection from "../HomePage/NewContactSection";
import About from "./About";
import Banner from "./Banner";
import Brands from "./Brands";
import Innovation from "./Innovation";
import WhyChoose from "./WhyChoose";
import WhyToWork from "./WhyToWork";
import HireSection from "./HireSection";
import OurCoreSection from "./OurCore";
import LaravelEcosystem from "./LaravelEcosystem";
import EmpoweryourSection from "./EmpoweryourSection";
export default async function ManageImpactTeams() {
  const data = await getData();
  const { body } = data;
  const {
    hero,
    about,
    innovation,
    clientGet,
    brands,
    contactBlock,
    whyChoose,
    whyToWork,
    hire,
    ourCore,
    laravelEcosystem,
    empoweryour
  } = body ?? {};
  return (
    <>
      <Banner hero={hero} />
      <About about={about} />      
      <Innovation innovation={innovation} />
      <OurSuccessStory
        sectionClass="bg-white"
        data={clientGet}
        titleClass="group-hover:text-indigo-900 transition-colors duration-300"
        titleSize={22}
        descriptionClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
        descriptionSize={18}
      />
      <HireSection hire={hire}/>
      <OurCoreSection ourCore={ourCore}/>
      <LaravelEcosystem  laravelEcosystem={laravelEcosystem}/>
      <WhyChoose whyChoose={whyChoose} />
      <EmpoweryourSection Empoweryour={empoweryour}/>
      <WhyToWork whyToWork={whyToWork} contactBlock={contactBlock} />      
      <Brands
        brands={brands}
        contactBlock={contactBlock}
        sectionWrapper="bg-grey-200"
      />
      <NewContactSection sectionClass={"bg-white"} />
    </>
  );
}