import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import { getImageSrc } from "@/utils";
async function Capabilities() {
  const data = await getData();
  const { body } = data;
  const { title, capabilitiesList } = body?.capabilities ?? {};
  return (
    <Section className="overflow-hidden bg-grey-200">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="text-center text-black-900" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        <div className="flex flex-wrap justify-center gap-4 lg:gap-8 mt-15">
          {capabilitiesList?.map((item, index) => (
            <Animation key={index} data-aos="fade-up" data-aos-duration="500">
              <div className="w-[150px] lg:w-[283px] h-[60px] lg:h-[106px]">
                <div className="relative w-full h-full">
                  <Image
                    src={getImageSrc(item.imgPath)}
                    alt={item.imgAlt}
                    layout="fill"
                  />
                </div>
              </div>
            </Animation>
          ))}
        </div>
      </div>
    </Section>
  );
}
export default Capabilities;
