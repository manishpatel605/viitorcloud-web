import { Chip, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";

async function RelatedServices() {
  const data = await getData();
  const { body } = data;
  const {
    relatedHireServices: { title, slideImages },
  } = body;
  return (
    <Section size="verySmall" className="bg-grey-700">
      <div className="container">
        <div className="text-center">
          {title && (
            <Typography
              className="mb-4 font-light md:mb-5 text-black-900"
              as="h4"
              size={54}>
              {title}
            </Typography>
          )}
          {Boolean(slideImages?.length) && (
            <div className="flex justify-center flex-wrap [&>*:last-child]:xl:mr-0 [&>*:last-child]:md:mr-0 [&>*:last-child]:mr-0 ">
              {slideImages?.map((service, index) => {
                return (
                  service?.alt && (
                    <Link
                      href={`${service?.url}`}
                      legacyBehavior
                      passHref
                      key={index}>
                      <a className="xl:mr-8 md:mr-6 xl:mt-5 md:mt-6 mt-4 mr-4 block rounded-[73px]">
                        <Chip
                          className="rounded-[73px] capitalize  md:px-5"
                          intent="white"
                          size="medium"
                          label={service?.alt}
                        />
                      </a>
                    </Link>
                  )
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

export default RelatedServices;
