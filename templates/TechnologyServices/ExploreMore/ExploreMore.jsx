import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowRight, CrossRightArrow } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";

async function ExploreMore({ sectionWrapper = "bg-turquoise-700/40" }) {
  const { body } = await getData();
  const { exploreBlock } = body?.exploreMore ?? {};

  return (
    <Section className={`${sectionWrapper}`}>
      <div className="container">
        {Boolean(exploreBlock?.length) && (
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8 md:gap-y-0 gap-y-4">
            {exploreBlock?.map(
              ({ link, title, img, contactUsButton, popupTitle }) => (
                <div
                  key={title}
                  id="main-banner"
                  className={`flex items-end relative min-h-[336px] md:min-h-[336px] rounded-[8px] overflow-hidden`}>
                  {img && (
                    <div className="absolute top-0 right-0 z-[0] w-full h-full flex">
                      <div className="relative w-full h-full ml-auto">
                        <div className="absolute top-0 right-0 w-full z-[1] h-full block content-[''] bg-black-900/50" />
                        <Image
                          unoptimized
                          src={getImageSrc(img)}
                          alt="alt"
                          className="object-cover"
                          fill
                          sizes="auto"
                        />
                      </div>
                    </div>
                  )}

                  <div className="">
                    {link?.name && (
                      <div className="relative p-8">
                        {title && (
                          <Typography
                            size={24}
                            className="text-white mb-6 max-w-[350px] z-[2]">
                            {title}
                          </Typography>
                        )}

                        {contactUsButton === "true" ? (
                          <ContactModal
                            title={popupTitle}
                            button={link?.name}
                            intent="primaryFillWhite"
                            className="w-full lg:w-[350px] justify-center z-[4]"
                            endIcon={
                              <CrossRightArrow className="xl:w-[26px] w-5" />
                            }
                          />
                        ) : (
                          <Link href={link?.path} passHref>
                            <Button
                              label={link?.name}
                              intent="primaryFillWhite"
                              className="w-full lg:w-[350px] justify-center z-[4]"
                              size="medium2"
                              endIcon={
                                <ArrowRight className="xl:w-[26px] w-5" />
                              }
                            />
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </Section>
  );
}
export default ExploreMore;
