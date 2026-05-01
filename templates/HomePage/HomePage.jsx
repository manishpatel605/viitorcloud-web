import {
  AIInnovationStories,
  OurFocus,
  ReportsAndWhitepapers,
  SeehowWeCanHelpYouReachYourGoals,
  SeeWhatOurClientsSay,
  StayUpdatedwithAIInnovation,
  TransformingIndustriesWithAI,
} from "@/components";
import { getData } from "@/utils/useServer";
import Brands from "./Brands";
import Collabrate from "./Collabrate";
import Insights from "./Insights";
import NewTechnologyServices from "./NewTechnologyServices";
import SliderBanner from "./SliderBanner";

export default async function HomePage() {
  const data = await getData();
  const {
    hero,
    brands,
    ourSuccessStory,
    innovateSection,
    sliderHero,
    requestQuote,
    aIInnovationStoriesdata,
    transformingIndustrieswithAI,
    clientTestimonialsAndImpact,
    stayUpdatedwithAIInnovationData,
    seehowWeCanHelpYouReachYourGoals,
    reportsAndWhitepapers,
  } = data?.body ?? {};
  return (
    <>
      {/* <Banner hero={hero} /> */}
      <SliderBanner sliderHero={sliderHero} />
      <Brands
        brands={brands}
        sectionWrapper="bg-grey-200"
        sectionSize="small"
        textBackground="bg-transparent"
        imageWrapper="lg:w-[178px] h-[100px]"
        titleWrapper="bg-grey-200 mb-5 xl:mb-0"
      />
      {/* {requestQuote && <HireSection sectionClass="bg-white" />} */}
      {/* <ApproachOfBrand /> */}

      <AIInnovationStories />
      <NewTechnologyServices />
      <SeehowWeCanHelpYouReachYourGoals
        seehowWeCanHelpYouReachYourGoals={seehowWeCanHelpYouReachYourGoals}
      />
      <TransformingIndustriesWithAI />

      <OurFocus />
      <Insights />
      <SeeWhatOurClientsSay />

      {/* <BusinessLeaders /> */}
      {/* <NewSuccessStory
        data={ourSuccessStory}
        titleSize={22}
        sectionClass="bg-grey-200"
        titleClass="group-hover:text-indigo-900 transition-colors duration-300"
        descriptionClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
        descriptionSize={18}
      /> */}
      {/* <OurSuccessStory
        data={ourSuccessStory}
        titleSize={22}
        sectionClass="bg-grey-200"
        titleClass="group-hover:text-indigo-900 transition-colors duration-300"
        descriptionClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
        descriptionSize={18}
      /> */}
      {/* <TurningInnovation /> */}
      <Collabrate />

      {/* <OurSuccessStory
        sectionClass="bg-white"
        titleSize={22}
        titleClass="group-hover:text-indigo-900 transition-colors duration-300"
        descriptionClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
        descriptionSize={18}
        data={innovateSection}
      /> */}
      {/* <FindSolutions
        sectionClass="bg-white"
        titleSize={22}
        titleClass="group-hover:text-indigo-900 transition-colors duration-300"
        descriptionClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
        descriptionSize={18}
        data={innovateSection}
      /> */}
      {/* <NewContactSection sectionClass={"bg-white"} /> */}
      <ReportsAndWhitepapers
        reportsAndWhitepapersdata={reportsAndWhitepapers}
      />
      <StayUpdatedwithAIInnovation
        stayUpdatedwithAIInnovationData={stayUpdatedwithAIInnovationData}
      />
    </>
  );
}
