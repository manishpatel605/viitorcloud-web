import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Animation from "../Animation";
import ProcessBlock from "./ProcessBlock";
async function OurHiringProcess({
  showSteps,
  id,
  sectionCLass = "bg-grey-100/40",
  titleWrapper = "text-center",
  stepWrapper = "bg-black-900",
  stepClass = "text-white",
}) {
  const data = await getData();
  const { body } = data;
  const { title, subTitle, steps } = body?.hiringProcess ?? {};

  return (
    <Section className={sectionCLass} id={id}>
      <div className="container">
        <div className={`${titleWrapper} xl:mb-10 `}>
          {title && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography
                className="mb-4 xl:mb-6 text-black-900"
                as="h2"
                size={54}>
                {title}
              </Typography>
            </Animation>
          )}
          {subTitle && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography className="text-black-600" as="h3" size={20}>
                {subTitle}
              </Typography>
            </Animation>
          )}
        </div>

        <div className="grid grid-cols-12 mt-10 xl:mt-0">
          <div className="grid xl:col-span-12 xl:order-1 md:order-2 order-2 md:col-span-10 xl:grid-cols-4 md:grid-cols-1 col-span-9 gap-[30px] xl:mb-16 ">
            {Boolean(steps?.length) && (
              <ProcessBlock
                data={steps}
                className="xl:pl-0 md:pl-0 pl-2 xl:min-h-[auto] min-h-[290px] flex flex-col"
              />
            )}
          </div>
          {showSteps && (
            <div className="grid xl:col-span-12 xl:order-2 md:col-span-2 sm:col-span-2 xl:grid-cols-4 md:grid-cols-1 sm:grid-cols-1 gap-[30px] relative col-span-3">
              <Animation
                data-aos="fade-up"
                className="bg-grey-500 z-0 xl:h-[1px] md:h-[calc(75%_+_30px)]  h-[calc(75%_+_60px)] xl:w-[calc(75%_+_30px)] w-[1px]  absolute xl:-translate-y-2/4  xl:left-0 left-2/4 xl:top-2/4  top-[66px]"
              />
              {Boolean(steps?.length) &&
                steps.map((item, index) => (
                  <Animation
                    data-aos="fade-up"
                    key={index}
                    className="relative xl:mt-[0] mt-[66px]">
                    <div
                      className={`op-1/2 rounded border z-10 border-grey-500 md:w-fit w-full text-center  md:px-4 px-3  py-2 xl:ml-0 m-auto ${stepWrapper}`}>
                      <Typography
                        size={18}
                        className={`border-grey-500 ${stepClass}`}>
                        Step {item?.step}
                      </Typography>
                    </div>
                  </Animation>
                ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

export default OurHiringProcess;
