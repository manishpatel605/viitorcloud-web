import { Section, Typography } from "@/packages/core";
import LifeCard from "./LifeCard";
import { Animation } from "@/components";

function LifeViitor({ lifeAtViitorCloudData: lifeAtViitorCloud }) {
  return (
    <Section className="bg-grey-100/40 overflow-hidden">
      <div className="container">
        <Animation data-aos="fade-up" data-aos-duration="500">
          <Typography className="xl:mb-10 md:mb-8 mb-6" as="h2" size={54}>
            {lifeAtViitorCloud?.title}
          </Typography>
        </Animation>
        <LifeCard lifeAtViitorCloud={lifeAtViitorCloud} />
      </div>
    </Section>
  );
}

export default LifeViitor;
