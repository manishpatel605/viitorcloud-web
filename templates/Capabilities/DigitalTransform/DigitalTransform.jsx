import { Animation } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowRight } from "@/icons";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import MultipleFactors from "./MultipleFactors";

async function DigitalTransform() {
  const { body } = await getData();
  const {
    title,
    description,
    multipleFactors,
    sources,
    descriptionSecond,
    contactBlock,
  } = body?.digitalTransform ?? {};
  return (
    <Section id="digital-transformation" className="overflow-hidden">
      <div className="container">
        {title && (
          <Animation
            data-aos-duration="500"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom">
            <Typography className="mb-6 text-black-900" as="h2" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {description &&
          description.map((description, index) => {
            return (
              <Animation
                data-aos-duration="500"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
                key={index}>
                <Typography
                  size={20}
                  className="mb-3 font-normal text-black-700">
                  {description}
                </Typography>
              </Animation>
            );
          })}
        {Boolean(multipleFactors?.length) && (
          <Animation
            data-aos-offset="50"
            data-aos-duration="500"
            data-aos-anchor-placement="top-bottom"
            data-aos="fade-up"
            className="py-5 xl:py-15 md:py-10">
            <MultipleFactors multipleFactors={multipleFactors} />
            {sources && (
              <div className="flex mt-2">
                <Typography size={16} className="text-indigo-900 min-w-fit">
                  Sources:
                </Typography>
                <Typography size={16} className="text-black-700">
                  &nbsp;
                  {sources}
                </Typography>
              </div>
            )}
          </Animation>
        )}
        {descriptionSecond && (
          <Animation
            data-aos-duration="500"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom">
            <Typography
              size={20}
              className="mb-5 font-normal text-black-700 xl:mb-15 md:mb-10">
              {descriptionSecond}
            </Typography>
          </Animation>
        )}
        {contactBlock && (
          <div className="flex flex-wrap items-center justify-between p-6 bg-indigo-900 md:py-3 md:px-5 rounded-[8px]">
            <Animation
              data-aos-duration="500"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom">
              <Typography size={20} className="text-white">
                {contactBlock?.description}
              </Typography>
            </Animation>
            {contactBlock?.title && (
              <ContactModal
                button={contactBlock?.title}
                buttonWrapperClass="text-center md:w-auto w-full"
                intent="whiteFill"
                className="mt-3 lg:mt-0 w-full md:w-[350px] max-w-[500px] justify-center"
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
              />
            )}
          </div>
        )}
      </div>
    </Section>
  );
}
export default DigitalTransform;
