import { getData } from "@/utils/useServer";
import WinningDigital from "../Portfolio/WinningDigital";
import Banner from "../ContactUs/Banner";

async function CaseStudy() {
  const data = await getData();
  const { body } = data;
  const { title, storyCards, filterTab } = body?.winningDigital ?? {};

  return (
    <>
      <Banner breadcrumb={false} />{" "}
      <WinningDigital
        title={title}
        storyCards={storyCards}
        filterTab={filterTab}
      />
    </>
  );
}

export default CaseStudy;
