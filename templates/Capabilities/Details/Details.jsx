import {
  BrandingSection,
  HireSection,
  OurHiringProcess,
  OurSuccessStory,
  PageSectionNavbar,
  Role,
} from "@/components";
import FooterMenu from "@/components/FooterMenu";
import { footerData } from "@/data/common/footer";
import BusinessLeaders from "@/templates/HomePage/BusinessLeaders";
import ExploreMore from "@/templates/TechnologyServices/ExploreMore";
import { getData } from "@/utils/useServer";
import Banner from "../Banner";
import Brands from "../Brands";
import BusinessTransform from "../BusinessTransform";
import ClientReview from "../ClientReview";
import FindSolutions from "../FindSolutions";
import LeadersBlog from "../LeadersBlog";
import ManagementSlider from "../ManagementSlider";
import PlatformAndTechnologies from "../PlatformAndTechnologies";
import PlayBookNew from "../PlayBookNew";
import ServicesOffer from "../ServicesOffer";
import TechConsulting from "../TechConsulting";
import WhyChooseUse from "../WhyChooseUse";
import Faq from "@/templates/Csr/Faq";
import NewContactSection from "@/templates/HomePage/NewContactSection";
// import Brands from "@/templates/HomePage/Brands";

export default async function Details() {
  const data = await getData();
  const { body } = data;
  const {
    pageHeader,
    requestQuote,
    hiringProcess,
    ourPartners,
    whyChooseUs,
    ourSuccessStory,
    offerings,
    role,
    brands,
    leadersBlog,
    cloudServices,
    businessTransform,
    exploreMore,
    latestThinking,
    findSolutions,
    vittorcloudPlayBook,
    clientReview,
    techConsulting,
    partnersAndTechnologies,
    managementSliderSection,
    faqData,
  } = body ?? {};

  const { socialLink, footerPagesLink } = footerData;

  return (
    <>
      <Banner />
      <PageSectionNavbar data={pageHeader}>
        <FooterMenu
          footerPagesLink={footerPagesLink}
          socialLink={socialLink}
          hideFooterText={true}
        />
      </PageSectionNavbar>
      {requestQuote && (
        <HireSection sectionClass="bg-white" id="introduction" />
      )}
      <Brands brands={brands} sectionWrapper="bg-black-900" />
      {ourSuccessStory && (
        <OurSuccessStory
          // child={<Brands brands={brands} />}
          data={ourSuccessStory}
          id="successStory"
          sectionClass="bg-[linear-gradient(110deg,rgba(58,119,238,0.10)_0%,rgba(103,40,245,0.10)_32.73%,rgba(12,179,183,0.10)_64.29%,rgba(0,235,210,0.10)_100%)]"
          // sectionClass="bg-white"
          titleClass="text-black-900 group-hover:text-indigo-900 transition-colors duration-300"
          titleSize={22}
          descriptionClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
          descriptionSize={18}
        />
      )}
      {/* {offerings && <Offering id="offerings" />} */}
      {offerings && <ServicesOffer id="offerings" />}
      {hiringProcess && (
        <OurHiringProcess
          sectionCLass="bg-white"
          id="approach"
          showSteps
          titleWrapper="text-left"
          stepWrapper="bg-white"
          stepClass="text-black-900"
        />
      )}
      {findSolutions && <FindSolutions findSolutions={findSolutions} />}
      {/* <BusinessLeaders sectionClass="bg-turquoise-700/40" /> */}
      {role && (
        <Role
          sectionClass="bg-[linear-gradient(110deg,rgba(58,119,238,0.04)_0%,rgba(103,40,245,0.04)_32.73%,rgba(12,179,183,0.04)_64.29%,rgba(0,235,210,0.04)_100%)]"
          id="introduction"
        />
      )}
      {managementSliderSection && <ManagementSlider />}
      {leadersBlog && <LeadersBlog />}

      {/* {vittorcloudPlayBook && <PlayBook />} */}
      {/* {vittorcloudPlayBook && (
        <PlayBookNew id="approach" vittorcloudPlayBook={vittorcloudPlayBook} />
      )} */}
      {whyChooseUs && <WhyChooseUse />}
      {/* {cloudServices && <IndustryEvolution id="industry" />} */}
      {techConsulting && (
        <TechConsulting techConsulting={techConsulting} id="industry" />
      )}
      {clientReview && <ClientReview />}
      {businessTransform && <BusinessTransform />}
      {ourPartners && <BrandingSection data={ourPartners} />}
      {/* {partnersAndTechnologies && (
        <PlatformAndTechnologies data={partnersAndTechnologies} />
      )} */}
      {partnersAndTechnologies && (
        <PlatformAndTechnologies data={partnersAndTechnologies} />
      )}
      {latestThinking && (
        <OurSuccessStory
          sectionClass={partnersAndTechnologies ? "bg-white" : "bg-grey-100/40"}
          id="latest-thinking"
          data={latestThinking}
          titleClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
          titleSize={18}
          descriptionClass="text-black-900 group-hover:text-indigo-900 transition-colors duration-300"
          descriptionSize={20}
        />
      )}
      {exploreMore && <ExploreMore />}
      {faqData && <Faq wrapperClass="bg-white" />}
      <NewContactSection sectionClass={"bg-grey-200"} />
    </>
  );
}
