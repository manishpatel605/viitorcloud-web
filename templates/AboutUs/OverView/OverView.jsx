import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import ConsultingCard from "./ConsultingCard";

import { Animation } from "@/components";
import Cards from "./Cards";
async function OverView() {
  const data = await getData();
  const { body } = data;
  const { title, description, consultingFirm, cardsInfo } =
    body?.overview ?? {};
  return (
    <Section id="about" className="overflow-hidden">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="mb-6 text-black-900" as="h2" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {description && (
          <div className="[&>*:last-child]:mb-0">
            {description.map((content, index) => {
              return (
                <Animation
                  key={index}
                  data-aos="fade-up"
                  data-aos-duration="500">
                  <Typography
                    size={20}
                    className="mb-4 text-black-700 xl:mb-10 md:mb-6">
                    {content}
                  </Typography>
                </Animation>
              );
            })}
          </div>
        )}
        <div className="mt-6 xl:mt-15 md:mt-10">
          <div className="grid grid-cols-12 md:gap-8 gap-x-0 gap-y-4">
            {consultingFirm && (
              <div className="col-span-12 lg:col-span-4">
                <ConsultingCard details={consultingFirm} />
              </div>
            )}
            {cardsInfo && (
              <div className="col-span-12 lg:col-span-8">
                <Cards cardsInfo={cardsInfo} />
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default OverView;
