import {
  HireSection,
  LatestThinking,
  OurHiringProcess,
  PageSectionNavbar,
} from "@/components";
import FooterMenu from "@/components/FooterMenu";
import { footerData } from "@/data/common/footer";
import EmployeeSpeaks from "@/templates/Career/EmployeeSpeaks";
import Banner from "@/templates/ContactUs/Banner";
import ConnectWithViitorcloud from "@/templates/HomePage/ConnectWithViitorcloud";
import Technologies from "@/templates/Partners/Technologies";
import { getData } from "@/utils/useServer";
import Goals from "../Goals";
import Benefit from "@/templates/Technologies/Benefit";
import TechConsulting from "@/templates/Capabilities/TechConsulting";

export default async function Details() {
  const data = await getData();
  const { body } = data;
  const {
    pageHeader,
    requestQuote,
    hiringProcess,
    goals,
    techConsulting,
    technologies,
    latestThinking,
    employeeSpeaks,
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
      {requestQuote && <HireSection sectionClass="bg-white" id="overview" />}
      {/* <Goals data={goals} id="challenges" /> */}
      <Benefit id="challenges" />
      {techConsulting && (
        <TechConsulting techConsulting={techConsulting} id="oursolutions" />
      )}
      {hiringProcess && (
        <OurHiringProcess
          id="approach"
          sectionCLass="bg-white"
          titleWrapper="text-left"
          stepWrapper="bg-white"
          stepClass="text-black-900"
          showSteps={false}
        />
      )}
      {technologies && <Technologies id="technology" />}
      {latestThinking && (
        <LatestThinking
          latestThinking={latestThinking}
          id="latestThinking"
          sectionClass={"bg-grey-100/40"}
        />
      )}
      {employeeSpeaks && (
        <EmployeeSpeaks
          wrapperClass="bg-grey-100/40"
          sectionWrapper="bg-white"
          id="testimonial"
          roundedClass="rounded-0 w-auto !bg-transparent"
          logo={true}
          contentClass="text-left"
        />
      )}

      <ConnectWithViitorcloud />
    </>
  );
}
