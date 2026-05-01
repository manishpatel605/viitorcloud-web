import {
  HireSection,
  OurHiringProcess,
  PageSectionNavbar,
  VideoSection,
} from "@/components";
import ExploreSolutions from "@/components/ExploreSolutions";
import FooterMenu from "@/components/FooterMenu";
import GlobalEnterprise from "@/components/GlobalEnterprise";
import HologramProducts from "@/components/HologramProducts";
import RealLifeApplication from "@/components/RealLifeApplication";
import { footerData } from "@/data/common/footer";

import Banner from "@/templates/CaseStudy/Banner";
import ConnectWithViitorcloud from "@/templates/HomePage/ConnectWithViitorcloud";
import Goals from "@/templates/IndustrySolution/Goals";
import { getData } from "@/utils/useServer";
import AdvantagesSlider from "../AdvantagesSlider";
export default async function Details() {
  const data = await getData();
  const { body } = data;
  const {
    pageHeader,
    requestQuote,
    hiringProcess,
    goals,
    video,
    globalEnterprise,
    exploreSolutions,
    hologramProducts,
    realLifeApp,
    advantagesSlider,
  } = body ?? {};
  const { socialLink, footerPagesLink } = footerData;

  return (
    <>
      <Banner showBackButton={false} />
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
      {hiringProcess && (
        <OurHiringProcess
          id="features"
          sectionCLass="bg-turquoise-700/40"
          titleWrapper="text-left"
          stepWrapper="bg-white"
          stepClass="text-black-900"
          showSteps={false}
        />
      )}
      {video && <VideoSection id="video" video={video?.path} />}
      {advantagesSlider && <AdvantagesSlider id="advantages" />}
      {realLifeApp && <RealLifeApplication />}
      {hologramProducts && <HologramProducts id="products" />}
      {goals && <Goals data={goals} id="innovation" />}
      {globalEnterprise && <GlobalEnterprise />}
      {exploreSolutions && <ExploreSolutions id="solutions" />}
      <ConnectWithViitorcloud wrapperClass="bg-white" />
    </>
  );
}
