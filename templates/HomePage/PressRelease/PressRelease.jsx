import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";

export default async function PressRelease() {
  const data = await getData();
  const {
    body: {
      pressRelease: { chipTitle, description, title, content, button, path },
    },
  } = data;
  return (
    <Section className="bg-violet-700/20" size="large">
      <div className="container">
        <div className="grid grid-cols-12 md:gap-8 gap-y-4 gap-x-0">
          <div className="md:col-span-6 col-span-12">
            {chipTitle && (
              <Typography
                className="bg-verdigris-900 uppercase w-fit p-1 text-white"
                size={22}
              >
                {chipTitle}
              </Typography>
            )}
            {title && (
              <Typography
                className="text-black-900 font-light my-4 md:my-6"
                size={54}
              >
                {title}
              </Typography>
            )}
            {description && (
              <Typography className="text-black-700 my-4 md:my-6" size={20}>
                {description}
              </Typography>
            )}
          </div>
          <div className="md:col-span-5 xl:col-start-8 col-span-12">
            <div>
              {content?.map((content, index) => (
                <Link href={content?.path} key={index} target="_blank">
                  <Typography
                    className="text-black-800 [&>*:last-child]:border-b-0 border-b py-5 [&>*:first-child]:pt-0 hover:text-verdigris-900"
                    size={18}
                  >
                    {content?.title}
                  </Typography>
                </Link>
              ))}
            </div>
            {button && (
              <Link href={path} target="_blank" passHref>
                <Button
                  label="See More"
                  className="xl:mt-10 md:mt-6 mt-4"
                  endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                >
                  {button}
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
