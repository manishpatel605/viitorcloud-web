import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import CountryLocation from "./CountryLocation";
import { IMAGE_URL } from "@/config";
import { getImageSrc } from "@/utils";
import { Animation } from "@/components";
async function Location() {
  const data = await getData();
  const { body } = data;
  const { title, description, country, map } = body?.location ?? {};
  return (
    <Section className="overflow-hidden ">
      <div className="container">
        <div className="grid grid-cols-12 md:gap-7 gap-y-4 gap-x-0">
          <div className="col-span-12 lg:col-span-5">
            {title && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography size={30} className="text-black-700">
                  {title}
                </Typography>
              </Animation>
            )}
            {description && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography
                  size={54}
                  className="mt-5 mb-5 text-black-900 lg:mb-20">
                  {description}
                </Typography>
              </Animation>
            )}
            {map && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Image
                  src={getImageSrc(map)}
                  alt="map"
                  width={490}
                  height={290}
                />
              </Animation>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6 xl:col-start-7">
            <div className="flex flex-wrap gap-8 lg:gap-16">
              {Boolean(country?.length) &&
                country?.map((data, index) => (
                  <CountryLocation key={index} data={data} />
                ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
export default Location;
