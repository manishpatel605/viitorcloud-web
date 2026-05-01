import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import LeaderShipCard from "./LeaderShipCard";
function LeaderShip({ id, leaderShip }) {
  const { title, content, cardData } = leaderShip;
  return (
    <Section className="overflow-hidden bg-grey-100/40" id={id}>
      <div className="container">
        <div className="mb-10">
          {title && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography className="mb-5 text-center text-black-900" size={54}>
                {title}
              </Typography>
            </Animation>
          )}
          {content && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography className="mb-5 text-center text-black-600" size={20}>
                {content}
              </Typography>
            </Animation>
          )}
        
        </div>
        {Boolean(cardData?.length) && <LeaderShipCard cardData={cardData} />}
      </div>
    </Section>
  );
}

export default LeaderShip;
