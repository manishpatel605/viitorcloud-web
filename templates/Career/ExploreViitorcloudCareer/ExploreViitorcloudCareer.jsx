import { HeroSection } from "@/components";
import { Section } from "@/packages/core";
import { getData } from "@/utils/useServer";

async function ExploreViitorcloudCareer() {
  const data = await getData();
  const {
    body: { exploreCareer },
  } = data;

  return (
    <Section className="bg-black-900">
      <div className="container">
        <HeroSection
          details={exploreCareer}
          backgroundColor="black"
          btnVariant="primaryFillWhite"
        />
      </div>
    </Section>
  );
}

export default ExploreViitorcloudCareer;
