import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import ServiceBlock from "./ServiceBlock";

async function ServicesSection() {
  const { body } = await getData();
  const {
    servicesSection: { title, description, details },
  } = body;
  return (
    <Section className="bg-grey-100/40">
      <div className="container">
        <div className="xl:mb-10 md:mb-6 mb-4">
          {title && (
            <Typography
              className="mb-6 text-black-900 font-light"
              as="h3"
              size={54}
            >
              {title}
            </Typography>
          )}
          {description && (
            <Typography size={20} className=" text-black-800 font-normal">
              {description}
            </Typography>
          )}
        </div>
        <ServiceBlock details={details} />
      </div>
    </Section>
  );
}
export default ServicesSection;
