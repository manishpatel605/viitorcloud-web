import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";

async function OpenSource() {
  const { body } = await getData();
  const { title, button, bgImage, path } = body?.openSource ?? {};
  return (
    <Section
      className="relative pb-0 mt-10 md:mt-20 bg-black-900 xl:pb-20 md:pb-10"
      id="open-source">
      <div className="container">
        <div className="grid grid-cols-12 gap-x-8 gap-y-0">
          <div className="col-span-12 md:col-span-7 ">
            <div className="py-10 text-left md:py-20">
              {title && (
                <Typography
                  as="h3"
                  className="font-light text-white mb-15"
                  size={54}>
                  {title}
                </Typography>
              )}
              {button && path && (
                <Link href={path} passHref>
                  <Button
                    intent="blackFill"
                    label={button}
                    className="text-white bg-transparent border border-white"
                    endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                  />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="text-right bg-verdigris-900 py-10 md:py-20 h-[300px] md:h-full relative md:absolute right-0 top-0 w-full md:w-2/5">
        <Image
          src={getImageSrc(bgImage)}
          width={500}
          height={500}
          alt="bgImage"
          className="absolute top-0 right-0 object-contain w-auto h-full"
        />
      </div>
    </Section>
  );
}
export default OpenSource;
