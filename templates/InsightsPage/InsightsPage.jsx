import { getData } from "@/utils/useServer";
import SuccessStory from "../IndustrySolution/SuccessStory";
import DetailTabs from "./DetailTabs";
import Banner from "../HomePage/Banner";
import { MainPagesBanner } from "@/components";

const InsightsPage = async () => {
  const { body } = await getData();
  const { latestThinking, industriesExpertise, hero } = body ?? {};
  return (
    <div>
      {/* <Banner titleSize={64} /> */}
      <MainPagesBanner hero={hero} />
      <SuccessStory wrapperClass="bg-grey-100/40" />
      <DetailTabs latestThinking={latestThinking} />
    </div>
  );
};

export default InsightsPage;
