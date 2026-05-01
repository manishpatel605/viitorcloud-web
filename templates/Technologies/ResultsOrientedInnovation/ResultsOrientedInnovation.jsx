import { Animation } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowRight } from "@/icons";
import { Section, Typography } from "@/packages/core";
import Factors from "@/templates/Solutions/Factors";
import { getData } from "@/utils/useServer";

async function ResultsOrientedInnovation() {
  const data = await getData();
  const { body } = data;
  const {
    title,
    description,
    points,
    multipleFactors,
    buttonText,
    popupTitle,
  } = body?.resultsOrientedInnovation ?? {};
  return (
    <Section className="bg-white">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="mb-4 text-black-900 xl:mb-10 md:mb-6"
              as="h3"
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

        <div className="grid grid-cols-12">
          <div className="order-2 col-span-12 lg:col-span-6 lg:order-1">
            {Boolean(points?.length) && (
              <ul className="[&>*:last-child]:mb-0 lg:my-10 mt-5 md:mt-8 pl-5">
                {points?.map((contentPoints, index) => (
                  <li key={index}>
                    <Animation
                      data-aos="fade-up"
                      data-aos-duration="500"
                      className="relative pl-4 mb-4 md:pl-6">
                      <div className="absolute w-[5px] h-[5px] md:w-2 md:h-2 bg-verdigris-900 rounded-full top-[8px] md:top-[8px] lg:top-[7.5px] xl:top-[10.5px] left-0 content-['']"></div>
                      <Typography
                        size={20}
                        className="flex font-normal text-black-900">
                        {contentPoints}
                      </Typography>
                    </Animation>
                  </li>
                ))}
              </ul>
            )}
            <ContactModal
              title={popupTitle}
              button={buttonText}
              intent="primaryFillWhite"
              className="w-full md:w-[350px] justify-center mt-5 lg:mt-0"
              endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
            />
          </div>
          <div className="order-1 col-span-12 lg:col-span-6 lg:order-2">
            {Boolean(multipleFactors?.length) && (
              <Factors
                boxClass="md:col-span-6 col-span-12 bg-blue-200/40 p-4 rounded-[8px]"
                multipleFactors={multipleFactors}
                gridClass="grid grid-cols-12 md:gap-8 gap-y-4"
              />
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default ResultsOrientedInnovation;
