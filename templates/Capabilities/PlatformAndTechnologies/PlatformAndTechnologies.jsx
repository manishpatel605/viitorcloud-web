import { Animation } from "@/components";
import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import Image from "next/image";
import Link from "next/link";

function PlatformAndTechnologies({ data, id, titleTag = "h4" }) {
  const { title, content, platforms, buttonLabel, buttonPath } = data ?? {};
  return (
    <Section id={id} className="overflow-hidden bg-grey-100/40">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography as={titleTag} size={54} className="text-black-900">
              {title}
            </Typography>
          </Animation>
        )}
        {content && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="mt-6 text-black-600" size={20}>
              {content}
            </Typography>
          </Animation>
        )}
        <div className="[&>*:last-child]:mb-0">
          {platforms?.map(({ title, logos }) => (
            <div key={title} className="mb-10 ">
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography className="mt-6 mb-5 text-black-900" size={30}>
                  {title}
                </Typography>
              </Animation>
              <div className="flex flex-wrap gap-4 md:gap-x-0">
                {logos?.map((logo, index) => (
                  <Animation
                    data-aos="fade-up"
                    data-aos-duration="500"
                    key={index}
                    className="inline-flex md:mb-5 md:mr-5">
                    {logo?.link ? (
                      <Link href={logo?.link} passHref>
                        <div className="block relative w-[134px] h-[60px]">
                          <Image
                            fill
                            src={logo?.path}
                            alt={logo?.altName}
                            className="object-contain"
                            sizes="134px"
                          />
                        </div>
                      </Link>
                    ) : (
                      <>
                        {logo?.path && (
                          <div className="block relative md:w-[134px] md:h-[60px] w-[106px] h-[46px]">
                              <Image
                              fill
                              src={logo?.path}
                              alt={logo?.altName}
                              className="object-contain"
                              sizes="134px"
                              />
                          </div>
                        )}
                        {logo?.name && (
                          <div className="block relative md:min-w-[134px] md:h-[60px] min-w-[106px] w-full h-[46px]">
                              <Typography className="flex justify-center items-center bg-white h-full rounded-lg text-black-900 font-medium px-3">
                                {logo?.name}
                              </Typography>
                          </div>
                        )}
                      </>
                    )}
                  </Animation>
                ))}
              </div>
            </div>
          ))}
        </div>

        {buttonLabel && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mt-5 md:mt-10">
            <Link href={buttonPath} passHref>
              <Button
                intent="primaryFillWhite"
                label={buttonLabel}
                size="medium2"
                className="w-full md:w-[350px] justify-center"
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}></Button>
            </Link>
          </Animation>
        )}
      </div>
    </Section>
  );
}

export default PlatformAndTechnologies;
