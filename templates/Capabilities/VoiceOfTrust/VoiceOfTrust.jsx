import { Animation } from "@/components";
import { ArrowTop } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";
async function VoiceOfTrust() {
  const { body } = await getData();
  const {
    voiceOfTrust: { title, clients },
  } = body;
  const randomIndex = Math.floor(Math.random() * clients.length);
  const client = clients[randomIndex];
  const {
    description,
    position,
    address,
    descriptionSecond,
    logo,
    logoAlt,
    imageSrc,
    path,
    button,
  } = client ?? {};
  return (
    <Section className="relative bg-black-800">
      <div className="flex items-center h-full ">
        <div className="container z-[1]">
          <div className>
            {logo && (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                className="relative mb-4 xl:mb-10 md:md-6">
                <Image
                  src={getImageSrc(logo)}
                  alt={logoAlt}
                  width={140}
                  height={120}
                />
              </Animation>
            )}
            {description && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography
                  className="mb-4 text-white xl:mb-10 md:md-6"
                  size={30}>
                  {description}
                </Typography>
              </Animation>
            )}
            {(position || address) && (
              <div className="my-4 xl:my-8 md:my-6">
                {position && (
                  <Animation data-aos="fade-up" data-aos-duration="500">
                    <Typography className="text-white xl:leading-30" size={22}>
                      {position}
                    </Typography>
                  </Animation>
                )}
                {address && (
                  <Animation data-aos="fade-up" data-aos-duration="500">
                    <Typography className="text-white xl:leading-30" size={22}>
                      {address}
                    </Typography>
                  </Animation>
                )}
              </div>
            )}
            {/* <Animation data-aos="fade-up" data-aos-duration="500">
              <Link href={`${path}`} target="_blank" passHref>
                <Button
                  label={button}
                  intent="label"
                  size="medium2"
                  className="!p-0 mt-3  bg-transparent xl:mt-6 text-indigo-800 hover:!text-white !min-h-0 group"
                  endIcon={
                    <ArrowTop className="p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-white text-black-900  group-hover:bg-indigo-800 transform rotate-90" />
                  }
                  type="button"
                />
              </Link>
            </Animation> */}
          </div>
        </div>
      </div>
    </Section>
  );
}
export default VoiceOfTrust;
