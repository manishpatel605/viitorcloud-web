import { Animation, VisionCard } from "@/components";
import { Play } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";

export default async function OurMissionAndVision({ id }) {
  const data = await getData();
  const { body } = data;
  const { title, background, button, cards, path } =
    body?.ourMissionAndVision ?? {};

  return (
    <Section className="relative overflow-hidden" id={id}>
      <div className="absolute top-0 left-0 z-[-1] w-full h-full">
        <div className="relative w-full h-full">
          {background && (
            <Image
              src={getImageSrc(background)}
              alt="Ready to go"
              className="object-cover"
              fill
            />
          )}
        </div>
      </div>
      <div className="flex items-center h-full">
        <div className="container z-10">
          <div className="grid grid-cols-12 md:gap-8 gap-y-6">
            <div className="col-span-12 md:col-span-6">
              {title && (
                <Animation data-aos="fade-up" data-aos-duration="500">
                  <Typography as="h3" className={`text-white`} size={54}>
                    {title}
                  </Typography>
                </Animation>
              )}
              {button && (
                <Animation data-aos="fade-up" data-aos-duration="500">
                  <Link href={path} passHref target="_blank">
                    <Button
                      className="mt-6 md:mt-10 xl:mt-15 md:w-[350px] justify-center"
                      size="medium2"
                      intent="primaryFill"
                      startIcon={<Play className="xl:w-[26px] w-5" />}
                      label={button}
                    />
                  </Link>
                </Animation>
              )}
            </div>
            {Boolean(cards?.length) && (
              <div className="[&>*:last-child]:mb-0 md:col-start-8 md:col-span-5 col-span-12">
                {cards?.map((data, index) => (
                  <Animation
                    data-aos="fade-up"
                    data-aos-duration="500"
                    key={index}>
                    <div className="mb-6 md:mb-4">
                      <VisionCard cardData={data} />
                    </div>
                  </Animation>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
