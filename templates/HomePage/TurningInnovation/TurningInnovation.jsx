import { Animation } from "@/components";
import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";

async function TurningInnovation() {
  const { body } = await getData();
  const { title, description, innovationList } = body?.turnningInnovation ?? {};
  const buttonFirst = body?.turnningInnovation?.buttonLabelFirst;
  const buttonSecond = body?.turnningInnovation?.buttonLabelSecond;
  return (
    <Section className="overflow-hidden bg-gradient-op-10">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
          <div>
            {title && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography className="text-black-900" as="h1" size={54}>
                  {title}
                </Typography>
              </Animation>
            )}
            {description && (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                data-aos-offset="50">
                <Typography size={20} className="text-black-600 mt-2">
                  {description}
                </Typography>
              </Animation>
            )}
            <div className="flex gap-6 xl:mt-15 flex-col md:mt-10 mt-6">
              {buttonFirst && (
                <Link
                  href={buttonFirst?.buttonPath}
                  target="_blank"
                  className="cursor-pointer h-[48px] bg-indigo-800 inline-flex px-4 items-center rounded-[8px] w-full md:w-[300px] group hover:bg-black-900">
                  <Typography
                    className="text-black-900 group-hover:text-white"
                    size={18}>
                    {buttonFirst?.buttonLabel}
                  </Typography>
                  <ArrowRight className="ml-auto group-hover:text-white text-black-900" />
                </Link>
              )}
              {buttonSecond && (
                <Link
                  href={buttonSecond?.buttonPath}
                  target="_blank"
                  className="cursor-pointer h-[48px] bg-white inline-flex px-4 items-center rounded-[8px] w-full md:w-[300px] group hover:bg-black-900">
                  <Typography
                    className="text-black-900 group-hover:text-white"
                    size={18}>
                    {buttonSecond?.buttonLabel}
                  </Typography>
                  <ArrowRight className="ml-auto group-hover:text-white text-black-900" />
                </Link>
              )}
            </div>
          </div>
          <div className="max-h-[450px] overflow-auto color-scrollbar">
            {innovationList?.map((item, index) => (
              <Link target="_blank" href={item.path} key={index} className="border-t border-black-900/30 mt-3 py-3 first:mt-0 first:border-none mr-5">
                {item.title && (
                  <div>
                    <Typography
                      className="text-black-900 transition-colors duration-500 capitalize"
                      size={24}>
                      {item.title}
                    </Typography>
                  </div>
                )}
                {item.description && (
                  <Typography
                    className="text-black-600 xl:leading-30 line-clamp-5 transition-colors duration-500"
                    size={18}>
                    {item.description}
                  </Typography>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
export default TurningInnovation;
