import {
  LatestThinking,
  MainPagesBanner,
  OurSuccessStory,
  ReadyToGetStarted,
  TransformingIndustriesWithAI,
} from "@/components";
import { getData } from "@/utils/useServer";
import Banner from "../HomePage/Banner";
import IndustryImpact from "./IndustryImpact";
import NicheTechnology from "./NicheTechnology";
export default async function IndustrySolution() {
  const data = await getData();
  const { body } = data;
  const {
    readyToGetStarted,
    innovateSection,
    hero,
    industryImpact,
    transformingIndustrieswithAI,
  } = body ?? {};
  return (
    <div>
      {/* <Banner titleSize={64} /> */}
      <MainPagesBanner hero={hero} />
      <NicheTechnology />
      <OurSuccessStory
        data={innovateSection}
        titleClass="group-hover:text-indigo-900 transition-colors duration-300"
        titleSize={22}
        descriptionClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
        descriptionSize={18}
      />
      {/* <SuccessStory data={innovateSection} /> */}
      {industryImpact && <IndustryImpact />}
      {transformingIndustrieswithAI && <TransformingIndustriesWithAI />}
      <ReadyToGetStarted
        imageSrc={readyToGetStarted?.background}
        buttonType="primaryFillWhite"
        isBtn
        chatWithUs={readyToGetStarted?.chatWithUs}
      />
      <LatestThinking />
    </div>
  );
}
