import { Animation } from "@/components";
import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";
import AriseCard from "./AriseCard";
async function Arise({ id }) {
  const data = await getData();
  const { body } = data;
  const { title, content, cardData, logo, subTitle, button, path } =
    body?.arise ?? {};

  return (
    <Section className="relative overflow-hidden bg-black-900" id={id}>
      <div className="flex items-center h-full">
        <div className="container z-10">
          <div className="mb-15">
            <Animation data-aos="fade-up" data-aos-duration="500">
              <div className="flex flex-col items-center justify-center mt-3 xl:mb-6 md:mt-4 md:flex-row">
                {logo && (
                  <div>
                    <div className="xl:w-[190px] xl:h-[48px] md:w-[120px] md:h-[36px] w-[90px] h-[23px] relative mr-3 mb-3 md:mb-0">
                      <Image
                        src={getImageSrc(logo)}
                        fill
                        alt="arise"
                        sizes="auto"
                      />
                    </div>
                  </div>
                )}
                {title && (
                  <Typography
                    className="text-white md:flex md:items-center md:justify-center"
                    size={54}>
                    <span className="hidden md:inline-flex ms-2 me-3"> - </span>
                    {title}
                  </Typography>
                )}
              </div>
            </Animation>
            {subTitle && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography
                  className="mb-5 font-light text-center text-grey-100"
                  size={30}>
                  {subTitle}
                </Typography>
              </Animation>
            )}
            {content && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography
                  className="my-6 font-light text-center xl:my-15 md:my-10 text-grey-100"
                  size={20}>
                  {content}
                </Typography>
              </Animation>
            )}
          </div>
          {Boolean(cardData?.length) && <AriseCard data={cardData} />}

          {button && (
            <div className="flex justify-center">
              <Link href={`${path}`} passHref>
                <Button
                  intent="primaryFill"
                  label={button}
                  size="medium2"
                  className="xl:mt-15 md:mt-10 mt-6 md:w-[350px] justify-center"
                  endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                />
              </Link>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

export default Arise;
