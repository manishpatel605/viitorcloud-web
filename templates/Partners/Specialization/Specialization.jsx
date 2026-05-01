import { Animation } from "@/components";
import { ArrowTop } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";

export default async function Specialization() {
  const data = await getData();
  const { body } = data;
  const { title, description, card } = body?.specialization ?? {};
  return (
    <Section className="overflow-hidden bg-grey-100/40">
      <div className="container">
        {title && (
          <Typography
            className="mb-4 text-black-900 xl:mb-10 md:mb-6"
            as="h3"
            size={54}>
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={20} className="mb-8 md:mb-15 text-black-600">
            {description}
          </Typography>
        )}
      </div>

      <div className="container">
        <div className="grid grid-cols-1 gap-4 mt-5 md:grid-cols-2 lg:grid-cols-3">
          {Boolean(card?.length) &&
            card?.map(
              ({ title, description, button, path, linkPath }, index) => (
                <Animation
                  key={index}
                  className="rounded-[8px] py-7 px-5 bg-white border border-grey-100"
                  data-aos="fade-up">
                  {path && (
                    <div className="relative w-[178px] h-[48px] mb-3 text-left">
                      <Image
                        src={getImageSrc(path)}
                        alt={title}
                        fill
                        sizes="100%"
                        className="object-contain object-left w-full"
                      />
                    </div>
                  )}
                  {title && (
                    <Typography size={18} className="uppercase">
                      {title}
                    </Typography>
                  )}
                  {description && (
                    <Typography size={16} className="my-3 text-black-600">
                      {description}
                    </Typography>
                  )}
                  {button && linkPath && (
                    <Link href={linkPath} className="mt-auto">
                      <Button
                        intent="label"
                        label={button}
                        size="medium2"
                        className="pl-0 bg-transparent hover:text-crayola-900"
                        endIcon={
                          <ArrowTop
                            className="p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90"
                            pathFill="white"
                          />
                        }
                      />
                    </Link>
                  )}
                </Animation>
              )
            )}
        </div>
      </div>
    </Section>
  );
}
