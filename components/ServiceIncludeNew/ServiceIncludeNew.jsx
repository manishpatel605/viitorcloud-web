import { Section, Typography } from "@/packages/core";
import SliderBlock from "./SliderBlock";

function ServiceIncludeNew({ developmentService }) {
  const { title, serviceBlock, serviceBlockLarge, content } =
    developmentService;

  return (
    <Section className="overflow-hidden bg-black-900">
      <div className="container mx-auto">
        <div className="mb-5 xl:mb-10 ">
          <Typography
            size={54}
            as="h2"
            className="mb-4 font-light text-center text-white xl:mb-6">
            {title?.first} {title?.second}
          </Typography>
          {content && (
            <Typography
              size={20}
              className="font-light text-center text-grey-100">
              {content}
            </Typography>
          )}
        </div>
        <div className="grid grid-cols-12 gap-x-8 gap-y-8">
          {serviceBlock &&
            serviceBlock?.map((service, index) => {
              return (
                <div
                  key={index}
                  className="col-span-12 md:col-span-6 xl:col-span-4">
                  <SliderBlock
                    service={service}
                    serviceBlockLarge={serviceBlockLarge}
                  />
                </div>
              );
            })}
        </div>
      </div>
    </Section>
  );
}

export default ServiceIncludeNew;
