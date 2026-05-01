import { Animation } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowRight } from "@/icons";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

export default async function Helping() {
  const data = await getData();
  const { body } = data;
  const { title, description, button, hrefLink, popupTitle } =
    body?.helping ?? {};
  return (
    <Section className="overflow-hidden bg-blue-200/40">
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
        {Boolean(description?.length) && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            {description?.map((content, index) => (
              <Typography
                key={index}
                size={20}
                className="mb-4 md:mb-4 text-black-600">
                {content}
              </Typography>
            ))}
          </Animation>
        )}
        {Boolean(hrefLink) && (
          <div className="mt-8 md:mt-15">
            <ContactModal
              title={popupTitle}
              button={button}
              intent="primaryFillWhite"
              endIcon={<ArrowRight className="w-5" />}
              className="w-full md:w-[350px] justify-center min-h-[48px] !md:px-6 !px-4 ml-0 md:ml-0 mr-0 md:mr-0"
            />
          </div>
        )}
      </div>
    </Section>
  );
}
