import { BrandingSection, OurSuccessStory } from "@/components";
import { getData } from "@/utils/useServer";
import Banner from "../ContactUs/Banner";
import ConnectWithViitorcloud from "../HomePage/ConnectWithViitorcloud";
import SuccessStory from "../IndustrySolution/SuccessStory";
import Faq from "./Faq";

export default async function Csr() {
  const data = await getData();
  const { body } = data;
  const { requestQuote, ourPartners, latestThinking } = body ?? {};

  return (
    <>
      <Banner smallImgWrapper="md:w-[200px] md:h-[75px] w-[150px] h-[65px]" />
      <SuccessStory wrapperClass="bg-grey-100/40" />
      {ourPartners && <BrandingSection data={ourPartners} />}
      {latestThinking && (
        <OurSuccessStory
          sectionClass="bg-turquoise-700/40"
          id="latest-thinking"
          data={latestThinking}
          titleClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
          titleSize={18}
          descriptionClass="text-black-900 group-hover:text-indigo-900 transition-colors duration-300"
          descriptionSize={20}
        />
      )}
      <Faq wrapperClass="bg-white" />
      <ConnectWithViitorcloud />
    </>
  );
}
