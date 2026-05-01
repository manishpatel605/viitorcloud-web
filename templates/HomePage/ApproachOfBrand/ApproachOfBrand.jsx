import { Animation } from "@/components";
import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";

export default async function ApproachOfBrand() {
  const data = await getData();
  const { approachOfBrand } = data?.body ?? {};
  const { description, title, title1, button, path } = approachOfBrand ?? {};
  return (
    <Section size="large" id="approach" className="overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-12 md:gap-8 gap-y-4 gap-x-0">
          {title && (
            <div className="col-span-12 md:col-span-6">
              <Animation
                data-aos="fade-up"
                data-aos-offset="50"
                data-aos-duration="500"
                data-aos-anchor-placement="top-bottom">
                <Typography className="gradient-text-blue" size={54}>
                  {title} <span className="font-bold uppercase">{title1}</span>
                </Typography>
              </Animation>
            </div>
          )}
          <div className="col-span-12 md:col-span-5 xl:col-start-8">
            <Animation
              data-aos="fade-up"
              data-aos-offset="50"
              data-aos-duration="500"
              data-aos-offset-mobile="10"
              data-aos-anchor-placement="top-bottom">
              {Boolean(description?.length) &&
                description?.map((paragraph, index) => (
                  <div key={index}>
                    <Typography className="mb-4 text-black-900" size={20}>
                      {paragraph}
                    </Typography>
                  </div>
                ))}
            </Animation>
            {button && (
              <Animation
                data-aos="fade-up"
                data-aos-offset="50"
                data-aos-duration="500"
                data-aos-offset-mobile="10"
                data-aos-anchor-placement="top-bottom">
                <Link href={path} passHref target="_blank">
                  <Button
                    intent="primaryFillWhite"
                    label={button}
                    size="medium2"
                    className="xl:mt-10 md:mt-6 mt-4 w-full md:w-[350px] justify-center"
                    endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                    type="button"
                  />
                </Link>
              </Animation>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
