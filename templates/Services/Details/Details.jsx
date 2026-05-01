import {
  ContactUs,
  DevelopmentMethodology,
  DownloadCaseStudy,
  HireAndServiceBanner,
  HireSection,
  HiringModel,
  KeyBenefits,
  OurDevelopersExpertise,
  OurHiringProcess,
  OurLatestBlog,
  ReadyToGetStarted,
  RelatedServices,
  ServiceInclude,
  TheOutCome,
} from "@/components";
import { scrollToContact } from "@/utils";
import { getData } from "@/utils/useServer";

export default async function Details() {
  const data = await getData();
  const {
    body: {
      requestQuote,
      developmentService,
      ourPortfolio,
      keyBenefits,
      readyToGetStarted,
      developerExpertise,
      pricingModel,
      developmentMethodologies,
      hiringProcess,
      latestBlog,
      relatedHireServices,
    },
  } = data;
  return (
    <>
      <HireAndServiceBanner />
      {requestQuote && <HireSection sectionClass="bg-verdigris-900/[0.04]" />}
      {developmentService && (
        <ServiceInclude developmentService={developmentService} />
      )}
      {ourPortfolio && <TheOutCome ourPortfolio={ourPortfolio} />}
      <DownloadCaseStudy />
      {keyBenefits && <KeyBenefits />}
      {readyToGetStarted && (
        <ReadyToGetStarted isBtn onClick={scrollToContact} />
      )}
      {developerExpertise && <OurDevelopersExpertise isServicePage />}
      {pricingModel && <HiringModel pricingModel={pricingModel} />}
      {developmentMethodologies && <DevelopmentMethodology />}
      {hiringProcess && <OurHiringProcess showSteps />}
      {relatedHireServices && <RelatedServices />}
      <ContactUs />
      {latestBlog && <OurLatestBlog />}
      <div>
        Test
      </div>
    </>
  );
}
