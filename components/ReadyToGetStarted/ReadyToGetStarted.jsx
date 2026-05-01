import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Animation from "../Animation";
import Video from "../Video";
import ReadyToGetButton from "./ReadyToGetButton";

async function ReadyToGetStarted({
  videoSrc,
  titleSize = "54",
  titleClass = "",
  isBtn,
  id,
  onClick,
}) {
  const data = await getData();
  const { body } = data;
  const { title, content, subHead, subContent, button, chatWithUs, img } =
    body?.readyToGetStarted ?? {};

  return (
    <Section className="relative" id={id}>
      <div className="absolute top-0 left-0 z-[-1] w-full h-full">
        <div className="relative w-full h-full">
          {img && (
            <Image
              src={getImageSrc(img)}
              alt="Ready to go "
              className="object-cover"
              fill
            />
          )}
          {videoSrc && (
            <div className="absolute top-0 left-0 w-full h-full videoWrapper">
              <Video url={videoSrc} />
            </div>
          )}
        </div>
      </div>
      {videoSrc && (
        <div className="absolute top-0 left-0 w-full h-full ready-to-get-background "></div>
      )}
      <div className="flex items-center h-full ">
        <div className="container z-10">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              {subHead && (
                <Animation data-aos="fade-up" data-aos-duration="500">
                  <Typography className="pb-4 text-grey-500 xl:pb-6" size={22}>
                    {subHead}
                  </Typography>
                </Animation>
              )}
              {title && (
                <Animation data-aos="fade-up" data-aos-duration="500">
                  <Typography
                    as="h3"
                    className={`text-white pb-4 xl:pb-10 ${titleClass}`}
                    size={titleSize}>
                    {title?.first} {title?.second}
                  </Typography>
                </Animation>
              )}
              {content && (
                <Animation data-aos="fade-up" data-aos-duration="500">
                  <Typography className="text-grey-100" size={20}>
                    {content}
                  </Typography>
                </Animation>
              )}
              {subContent && (
                <Animation data-aos="fade-up" data-aos-duration="500">
                  <Typography
                    className="mt-0 text-grey-100 md:mt-15 "
                    size={20}>
                    {subContent}
                  </Typography>
                </Animation>
              )}
              {isBtn && (
                <Animation data-aos="fade-up" data-aos-duration="500">
                  <ReadyToGetButton
                    button={button}
                    path={chatWithUs}
                    onClick={onClick}
                  />
                </Animation>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default ReadyToGetStarted;
