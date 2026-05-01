import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import Factors from "@/templates/Solutions/Factors";
import { getData } from "@/utils/useServer";

async function OverviewSection({ id, sectionClass = "bg-white" }) {
  const { body } = await getData();

  const { title, description, multipleFactors } = body?.overviewSection ?? {};

  return (
    <Section className={sectionClass} id={id}>
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="mb-4 text-black-900 xl:mb-10 md:mb-6"
              as="h2"
              size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {Boolean(description?.length) &&
          description?.map((content, index) => (
            <Animation data-aos="fade-up" data-aos-duration="500" key={index}>
              <Typography size={20} className="mb-4 md:mb-4 text-black-600">
                {content}
              </Typography>
            </Animation>
          ))}
        <div className="col-span-12 xl:mt-10 md:mt-6 lg:col-span-6">
          {Boolean(multipleFactors?.length) && (
            <Factors
              boxClass="md:col-span-3 col-span-12 bg-blue-200 p-4 rounded-[8px]"
              multipleFactors={multipleFactors}
              gridClass="grid grid-cols-12 md:gap-8 gap-y-4"
            />
          )}
        </div>
      </div>
    </Section>
  );
}

export default OverviewSection;
