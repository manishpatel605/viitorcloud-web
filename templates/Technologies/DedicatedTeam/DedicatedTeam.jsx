import { Animation } from "@/components";
import { ArrowRight } from "@/icons";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import BusinessEmpowermentPopup from "../BusinessEmpowermentPopup";
import Developer from "./Developer";

async function DedicatedTeam({
  sectionClass = "bg-blue-200/40",
  id,
  titleTag = "h3",
}) {
  const { body } = await getData();
  const {
    title,
    description,
    developers,
    additionalBenefitTitle,
    additionalBenefitDescription,
    buttonText,
  } = body?.dedicatedTeam ?? {};
  const getCardNumber = (index) => {
    switch (index) {
      case 0:
        return { bgColor: "bg-blue-200", borderColor: "border-blue-200" };
      case 1:
        return { bgColor: "bg-violet-700", borderColor: "border-violet-700" };
      case 2:
        return { bgColor: "bg-indigo-500", borderColor: "border-indigo-500" };
      case 3:
        return { bgColor: "bg-crayola-700", borderColor: "border-crayola-700" };
      case 4:
        return { bgColor: "bg-blue-200", borderColor: "border-blue-200" };
      case 5:
        return { bgColor: "bg-violet-700", borderColor: "border-violet-700" };

      default:
        return null;
    }
  };
  return (
    <Section className={sectionClass} id={id}>
      <div className="container">
        <div className="mb-6 xl:mb-15 md:mb-10">
          {title && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography
                className="mb-4 text-black-900 md:mb-6"
                as={titleTag}
                size={54}>
                {title}
              </Typography>
            </Animation>
          )}
          {description && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography size={20} className=" text-black-600">
                {description}
              </Typography>
            </Animation>
          )}
        </div>
        <div className="grid grid-cols-12 md:gap-8 gap-y-8">
          {Boolean(developers?.length) &&
            developers?.map((developer, index) => {
              const { bgColor, borderColor } = getCardNumber(index);
              return (
                <div
                  key={developer?.title}
                  className="col-span-12 lg:col-span-4 md:col-span-6">
                  <Developer
                    data={developer}
                    wrapperClass={borderColor}
                    titleWrapperClass={bgColor}
                  />
                </div>
              );
            })}
        </div>
        <div className="bg-indigo-800 p-[30px] rounded-[8px] xl:mt-15 md:mt-10 mt-6">
          <div className="grid grid-cols-12 md:gap-8 gap-y-8">
            <div className="col-span-12 xl:col-span-7 md:col-span-6">
              <Typography className="font-semibold text-black-900" size={20}>
                {additionalBenefitTitle}
              </Typography>
              <Typography className="mt-3 text-black-700" size={18}>
                {additionalBenefitDescription}
              </Typography>
            </div>
            <div className="col-span-12 xl:col-span-5 md:col-span-6">
              <BusinessEmpowermentPopup
                button={buttonText}
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                buttonWrapperClass="flex justify-end items-center h-full"
                intent="whiteFill"
                className="w-full md:w-[350px] justify-center min-h-[48px]  h-fit"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default DedicatedTeam;
