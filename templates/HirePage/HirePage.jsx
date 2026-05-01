import {
  ContactUs,
  DevelopmentMethodology,
  DownloadCaseStudy,
  Faq,
  FlowChain,
  HireAndServiceBanner,
  HireSection,
  HiringModel,
  IndustriesExperts,
  KeyBenefits,
  OurDevelopersExpertise,
  OurHiringProcess,
  OurLatestBlog,
  ReadyToGetStarted,
  RelatedServices,
  ServiceInclude,
  ServiceIncludeNew,
  TechnicalExpertise,
  TheOutCome,
  WhyHire,
} from "@/components";
import { scrollToContact } from "@/utils";
import { getData } from "@/utils/useServer";
import Brands from "../HomePage/Brands";
import IndustryImpact from "../IndustrySolution/IndustryImpact";
import LaravelEcosystem from "../ManageImpactTeams/LaravelEcosystem";
export default async function HirePage() {
  const data = await getData();
  const { body } = data;
  const {
    industriesExpertise,
    requestQuote,
    developmentService,
    readyToGetStarted,
    ourPortfolio,
    keyBenefits,
    whyHire,
    hireDeveloperWithExpertise,
    pricingModel,
    developerExpertise,
    faq,
    relatedHireServices,
    latestBlog,
    developmentMethodologies,
    hiringProcess,
    industryImpact,
    brands,
    laravelEcosystem,
  } = body ?? {};

  return (
    <>
      <HireAndServiceBanner />
      {brands && (
        <Brands
          brands={brands}
          sectionWrapper="bg-grey-200"
          sectionSize="small"
          textBackground="bg-transparent"
          imageWrapper="lg:w-[178px] h-[100px]"
          titleWrapper="bg-grey-200 mb-5 xl:mb-0"
        />
      )}
      <FlowChain />
      {requestQuote && <HireSection sectionClass="bg-verdigris-900/[0.04]" />}
      {developmentService && (
        <ServiceIncludeNew developmentService={developmentService} />
      )}
      {laravelEcosystem && (
        <LaravelEcosystem
          laravelEcosystem={laravelEcosystem}
          sectionClass="bg-verdigris-900/[0.04]"
        />
      )}

      {industriesExpertise && (
        <IndustriesExperts
          industriesExpertise={industriesExpertise}
          ourPortfolio={ourPortfolio}
        />
      )}
      {/* {ourPortfolio && (
        <TheOutCome
          ourPortfolio={ourPortfolio}
          industriesExpertise={industriesExpertise}
        />
      )} */}
      {/* <DownloadCaseStudy /> */}
      {industryImpact && (
        <IndustryImpact
          sectionWrapper="bg-verdigris-900/[0.04]"
          arrowHide={true}
        />
      )}
      {keyBenefits && <KeyBenefits />}
      {whyHire && <WhyHire />}
      {readyToGetStarted && (
        <ReadyToGetStarted
          buttonType="ButtonOutline"
          isBtn
          onClick={scrollToContact}
        />
      )}
      {pricingModel && <HiringModel pricingModel={pricingModel} />}
      {/* {developerExpertise && <OurDevelopersExpertise />} */}
      {hiringProcess && <OurHiringProcess showSteps />}
      {developmentMethodologies && <DevelopmentMethodology />}
      {faq && <Faq faq={faq} />}
      {relatedHireServices && <RelatedServices />}
      <ContactUs />
      {latestBlog && <OurLatestBlog />}
    </>
  );
}
