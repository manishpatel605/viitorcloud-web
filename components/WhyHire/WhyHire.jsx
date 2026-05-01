import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { scrollToContact } from "@/utils";
import { getData } from "@/utils/useServer";
import Animation from "../Animation";
import CommonBlock from "./CommonBlock";

async function WhyHire({ isBtn }) {
  const data = await getData();
  const { body } = data;
  const { title, subTitle, contentList } = body?.whyHire ?? {};
  return (
    <Section>
      <div className="container">
        <div className="grid grid-cols-12 gap-0 xl:gap-8">
          <div className="col-span-12 xl:col-span-7">
            {title && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography
                  className="mb-6 xl:mb-0 xl:mr-10 text-black-900"
                  as="h2"
                  size={54}>
                  {title?.first} {title?.second}
                </Typography>
              </Animation>
            )}
          </div>
          <div className="col-span-12 xl:col-span-5">
            {subTitle && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography
                  className="pt-2 text-justify text-black-700"
                  size={20}>
                  {subTitle}
                </Typography>
              </Animation>
            )}
          </div>
        </div>

        {Boolean(contentList?.length) > 0 && (
          <div className="pt-8 xl:pt-15 md:pt-10">
            <Animation data-aos="fade-up">
              <div className="grid grid-cols-1 gap-8 xl:grid-cols-3 md:grid-cols-2 ">
                <CommonBlock data={contentList} />
              </div>
            </Animation>
          </div>
        )}
        {isBtn && (
          <div className="pt-8 xl:pt-8 md:pt-10 ">
            <Button
              label="Let's discuss project"
              intent="blackOutline"
              onClick={scrollToContact}
              endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
            />
          </div>
        )}
      </div>
    </Section>
  );
}

export default WhyHire;
