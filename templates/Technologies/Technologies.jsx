import { getData } from "@/utils/useServer";
import Banner from "../ContactUs/Banner";
import ConnectWithViitorcloud from "../HomePage/ConnectWithViitorcloud";
import Helping from "../Partners/Helping";
import InsightsDetails from "../Solutions/InsightsDetails";
import ClientReview from "./ClientReview";
import ResultsOrientedInnovation from "./ResultsOrientedInnovation";
import TechnologyDevelopment from "./TechnologyDevelopment";

async function Technologies() {
  const data = await getData();
  const { body } = data;
  const { insightsDetails } = body ?? {};
  return (
    <>
      <Banner
        breadcrumb={false}
        sectionHeight="min-h-100dvh h-100dvh md:min-h-[100dvh] md:h-[100dvh]"
      />
      <Helping />
      <TechnologyDevelopment />
      {insightsDetails && (
        <InsightsDetails wrapperClass="bg-[linear-gradient(110deg,rgba(58,119,238,0.10)_0%,rgba(103,40,245,0.10)_32.73%,rgba(12,179,183,0.10)_64.29%,rgba(0,235,210,0.10)_100%)]" />
      )}
      <ResultsOrientedInnovation />
      <ClientReview />
      <ConnectWithViitorcloud wrapperClass="bg-white" />
    </>
  );
}

export default Technologies;
