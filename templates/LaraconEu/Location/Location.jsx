import { Button, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import CountryLocation from "./CountryLocation";
import { IMAGE_URL } from "@/config";
import { getImageSrc } from "@/utils";
import { Animation } from "@/components";
import Link from "next/link";
import { ArrowRight } from "@/icons";
async function Location() {
  const data = await getData();
  const { body } = data;
  const { title, description, country, map, contactBlock } =
    body?.location ?? {};
  return (
    <Section className="overflow-hidden bg-grey-200">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 md:gap-8 gap-y-4 gap-x-0">
          <div className="">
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
                  className="font-semibold mt-5 mb-5 text-black-900 lg:mb-20">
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
          <div className="">
            <div className="flex flex-wrap gap-8 lg:gap-16">
              {Boolean(country?.length) &&
                country?.map((data, index) => (
                  <CountryLocation key={index} data={data} />
                ))}
            </div>
          </div>
        </div>
        {contactBlock && (
          <div className="flex flex-wrap items-center justify-between p-6 bg-indigo-900 md:py-3 md:px-5 rounded-[8px] gap-3 mt-10 md:mt-20">
            <Animation
              data-aos-duration="500"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom">
              <Typography size={20} className="text-white max-w-2xl">
                {contactBlock?.description}
              </Typography>
            </Animation>
            <Link href={contactBlock?.buttonPath} passHref>
              <Button
                intent="whiteFill"
                label={contactBlock?.title}
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
              />
            </Link>
          </div>
        )}
      </div>
    </Section>
  );
}
export default Location;
