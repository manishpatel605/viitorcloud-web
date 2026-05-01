import { HiringModel, OurSuccessStory } from "@/components";
import PlatformAndTechnologies from "@/templates/Capabilities/PlatformAndTechnologies";
import Faq from "@/templates/Csr/Faq";
import ConnectWithViitorcloud from "@/templates/HomePage/ConnectWithViitorcloud";
import { getData } from "@/utils/useServer";
import Banner from "../Banner";
import Benefit from "../Benefit";
import DedicatedTeam from "../DedicatedTeam";
import Expertise from "../Expertise";
import OverviewSection from "../OverviewSection";
import TechService from "../TechService";
import FullyCommittedTeam from "../FullyCommittedTeam";
import Brands from "@/templates/HomePage/Brands";
import ExploreMore from "@/templates/TechnologyServices/ExploreMore";
import RelatedServices from "../RelatedServices";

async function Details() {
  const { body } = await getData();
  const {
    ourSuccessStory,
    pricingModel,
    partnersAndTechnologies,
    dedicatedTeam,
    hero,
    brands,
  } = body ?? {};
  return (
    <>
      <Banner
        breadcrumb={false}
        bannerWrapper="!bg-[linear-gradient(90deg,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_32.73%,rgba(0,0,0,0.9)_76.29%,rgba(0,0,0,0.85)_100%)]"
      />
      <OverviewSection id="overview" />
      {brands && <Brands brands={brands} />}
      <Benefit />
      <Expertise />
      <OurSuccessStory
        titleTag="h3"
        titleClass="text-black-900 group-hover:text-indigo-900 transition-colors duration-300"
        data={ourSuccessStory}
        titleSize={22}
        descriptionClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
        descriptionSize={18}
      />
      <TechService titleTag="h3" />
      {dedicatedTeam && <DedicatedTeam sectionClass="bg-white" />}
      {pricingModel && (
        <HiringModel
          pricingModel={pricingModel}
          buttonDisableClass="xl:hidden"
        />
      )}
      <FullyCommittedTeam hero={hero} />
      {partnersAndTechnologies && (
        <PlatformAndTechnologies data={partnersAndTechnologies} />
      )}
      <RelatedServices titleTag="h4" />
      <Faq wrapperClass="bg-grey-100/40" />
      {/* <ConnectWithViitorcloud wrapperClass="" /> */}
      <ExploreMore sectionWrapper="bg-white" />
    </>
  );
}

export default Details;
