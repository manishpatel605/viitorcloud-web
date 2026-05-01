import {
  Footer,
  HireSection,
  OurSuccessStory,
  PageSectionNavbar,
} from "@/components";
import { getData } from "@/utils/useServer";

import { footerData } from "@/data/common/footer";

import ConnectWithViitorcloud from "@/templates/HomePage/ConnectWithViitorcloud";
import Exhibit from "../Exhibit";
import Objective from "../Objective";
import Overview from "../Overview";
import ValueProposition from "../ValueProposition";

import Banner from "../Banner";
import NewContactSection from "@/templates/HomePage/NewContactSection";
import ContentBlock from "../ContentBlock";

async function Details() {
  const data = await getData();
  const { ourSuccessStory, content, connectWithViitorcloud } = data?.body ?? {};
  const { socialLink, footerPagesLink } = footerData;
  return (
    <>
      <Banner
        showBackButton={true}
        titleSize={40}
        sectionHeightWrapper="min-h-[100vh] md:min-h-[580px] md:h-[580px]"
      />
      {/* <PageSectionNavbar data={pageHeader} showBackButton={false}>
        <Footer
          footerPagesLink={footerPagesLink}
          socialLink={socialLink}
          hideFooterText={true}
        />
      </PageSectionNavbar>
      <Overview id="overview" />
      <Objective id="objective" />
      {exhibit && <Exhibit id="exhibit" />}
      <ValueProposition id="valueProposition" />
      {requestQuote && (
        <HireSection sectionClass="bg-white" id="theOutcome" titleSize={30} />
      )} */}

      {content && <ContentBlock />}
      {ourSuccessStory && (
        <OurSuccessStory
          data={ourSuccessStory}
          id="successStory"
          sectionClass="bg-[linear-gradient(110deg,rgba(58,119,238,0.10)_0%,rgba(103,40,245,0.10)_32.73%,rgba(12,179,183,0.10)_64.29%,rgba(0,235,210,0.10)_100%)]"
          titleClass="text-black-900 group-hover:text-indigo-900 transition-colors duration-300"
          titleSize={22}
          descriptionClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
          descriptionSize={18}
        />
      )}
      <NewContactSection sectionClass={"bg-white"} />
      {connectWithViitorcloud && <ConnectWithViitorcloud />}
    </>
  );
}

export default Details;
