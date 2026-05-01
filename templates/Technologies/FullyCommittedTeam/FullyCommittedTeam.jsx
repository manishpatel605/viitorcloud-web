import { Animation } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { CrossRightArrow } from "@/icons";
import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import React from "react";

async function FullyCommittedTeam({
  sectionCLass,
  id,
  titleWrapper,
  hero,
  titleTag = "h3",
}) {
  const { body } = await getData();
  const { title, description, card, detailCards } =
    body?.fullyCommittedTeam ?? {};
  return (
    <Section className={sectionCLass} id={id}>
      <div className="container">
        <div className={`${titleWrapper} xl:mb-10 `}>
          {title && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography
                className="mb-4 xl:mb-6 text-black-900"
                as={titleTag}
                size={54}>
                {title}
              </Typography>
            </Animation>
          )}
          {description && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography
                size={20}
                className="mb-4 md:mb-10 xl:mb-15 text-black-800">
                {description}
              </Typography>
            </Animation>
          )}
        </div>
        <div className="rounded-[8px] overflow-hidden">
          <div className={`flex relative h-[340px] fully-committed-banner `}>
            <div className="absolute top-0 right-0 z-[-1] lg:w-1/2 w-full h-full bg-black-900 md:bg-transparent ">
              <div className="relative hidden w-full h-full md:block">
                <Image
                  src={card?.img}
                  alt={"card-image"}
                  className={`object-cover`}
                  fill
                />
              </div>
            </div>
            <div className="flex flex-col px-4 py-5 md:px-6 lg:py-10">
              <Typography size={30} className="mb-4 text-white uppercase ">
                {card?.title}
              </Typography>
              <div className="flex flex-wrap gap-2 lg:gap-4">
                {card?.developer?.map((developer) => (
                  <Typography
                    size={18}
                    key={developer}
                    className="px-2 py-1 lg:mb-4 mb-2 lg:px-5 lg:py-[10px] rounded-[6px] text-verdigris-900 bg-black-800 min-w-max">
                    {developer}
                  </Typography>
                ))}
              </div>
              <Typography size={18} className="mb-4 text-grey-500">
                {card?.description}
              </Typography>
              <ContactModal
                button={card?.buttonLabel}
                intent="primaryFill"
                iconClass="!ml-1"
                size="medium2"
                buttonWrapperClass="mt-auto"
                endIcon={<CrossRightArrow className="w-5" />}
              />
            </div>
          </div>
          <div className="bg-black-800">
            <Typography
              size={20}
              className="px-6 py-4 mb-4 text-center border-b text-grey-100 border-black-700">
              {detailCards?.title}
            </Typography>
            <div className="grid grid-cols-12 lg:gap-8">
              {detailCards?.smallCards?.map((card, index) => (
                <div className="col-span-12 lg:col-span-4" key={card?.teamName}>
                  <div className="h-full lg:py-4">
                    <div className="h-full py-4 border-b lg:py-0 lg:border-b-0 lg:border-r border-black-700">
                      <div className="px-6 lg:mb-3">
                        <Typography size={20} className="mb-3 text-grey-100">
                          {card?.teamName}
                        </Typography>
                        <Typography
                          size={18}
                          className="mb-5 text-verdigris-900">
                          {card?.teamInclude}
                        </Typography>
                        <Typography size={18} className="mb-2 text-grey-100">
                          {card?.responsibilities?.title}
                        </Typography>
                        <Typography size={18} className="text-grey-500">
                          {card?.responsibilities?.description}
                        </Typography>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default FullyCommittedTeam;
