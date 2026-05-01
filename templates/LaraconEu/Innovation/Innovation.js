import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import InnovationCard from "./InnovationCard";
function Innovation({ id, innovation }) {
  const { title, cardData } = innovation;
  return (
    <Section className="overflow-hidden bg-white" id={id}>
      <div className="container">
        <div className="mb-10">
          {title && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography className="text-center text-black-900" size={54}>
                {title}
              </Typography>
            </Animation>
          )}        
        </div>
        {Boolean(cardData?.length) && <InnovationCard cardData={cardData} />}
      </div>
    </Section>
  );
}

export default Innovation;
