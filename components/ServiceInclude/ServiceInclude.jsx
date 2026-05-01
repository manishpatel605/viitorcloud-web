import { Section, Typography } from "@/packages/core";
import SliderBlock from "./SliderBlock";

function ServiceInclude({ developmentService }) {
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
        <div className="flex flex-wrap items-center justify-center ">
          {serviceBlock &&
            serviceBlock?.map((service, index) => {
              return (
                <div
                  key={index}
                  className="xl:min-w-[220px] xl:max-w-[220px] md:min-w-[220px] md:max-w-[220px]  sm:min-w-[180px] sm:max-w-[180px] xl:mx-5 sm:mx-3 xl:my-5 my-3 min-w-1/2 w-1/2">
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

export default ServiceInclude;
