import { OurSuccessStory } from "@/components";
import { getData } from "@/utils/useServer";
import MainBanner from "../Capabilities/MainBanner";
import IndustryImpact from "../IndustrySolution/IndustryImpact";
import InnovationBlock from "./InnovationBlock";
import InsightsDetails from "./InsightsDetails";
import ProcessToBring from "./ProcessToBring";

async function Solutions() {
  const data = await getData();
  const { body } = data;
  const { exploreSolutions, ourSuccessStory } = body ?? {};

  return (
    <>
      <MainBanner />
      <InnovationBlock />
      <ProcessToBring wrapperClass="bg-white" />
      <OurSuccessStory data={ourSuccessStory} />
      <IndustryImpact />
      <InsightsDetails wrapperClass="bg-grey-100/40" />
      {/* <LatestThinking /> */}
    </>
  );
}

export default Solutions;
