import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import LaravelEcosystemCard from "./LaravelEcosystemCard";
function LaravelEcosystem({ id, laravelEcosystem, sectionClass }) {
  const { title, description, card } = laravelEcosystem;
  return (
    <Section
      className={`overflow-hidden ${sectionClass ? sectionClass : "bg-white"}`}
      id={id}
    >
      <div className="container">
        <div className="mb-10">
          {title && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography
                className="text-center text-black-900 mb-5 line-height"
                size={54}
              >
                {title}
              </Typography>
              <Typography
                className="text-center text-black-900 leading-[70px]"
                size={18}
              >
                {description}
              </Typography>
            </Animation>
          )}
        </div>
        {Boolean(card?.length) && <LaravelEcosystemCard cardData={card} />}
      </div>
    </Section>
  );
}

export default LaravelEcosystem;
