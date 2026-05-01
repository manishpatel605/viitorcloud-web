import {
  BrandingSection,
  LatestThinking,
  MainPagesBanner,
  OurSuccessStory,
} from "@/components";
import { getData } from "@/utils/useServer";
import Banner from "../HomePage/Banner";
import Capabilities from "../HomePage/Capabilities";
import DigitalTransform from "./DigitalTransform";
import ExperienceDigital from "./ExperienceDigital";
import Journey from "./Journey";
import VoiceOfTrust from "./VoiceOfTrust";

async function TechnologyServices() {
  const data = await getData();
  const { body } = data;
  const { ourCustomer, ourSuccessStory, hero } = body ?? {};

  return (
    <>
      {/* <Banner titleSize={64} /> */}
      <MainPagesBanner hero={hero} />
      <DigitalTransform />
      <Capabilities />
      <OurSuccessStory
        sectionClass="bg-white"
        data={ourSuccessStory}
        titleClass="text-black-900  group-hover:text-indigo-900 transition-colors duration-300"
        titleSize={22}
        descriptionClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
        descriptionSize={18}
      />
      <ExperienceDigital />
      <LatestThinking />
      <VoiceOfTrust />
      <Journey />
      <BrandingSection id="ourCustomer" data={ourCustomer} />
    </>
  );
}

export default TechnologyServices;
