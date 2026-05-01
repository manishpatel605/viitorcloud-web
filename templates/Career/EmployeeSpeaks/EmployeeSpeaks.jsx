import { Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import React from "react";
import EmployeeCard from "./EmployeeCard";
import { Animation } from "@/components";
const settings = {
  className: "md:-mr-8 -mr-3 slider-component-full-height",
  dots: true,
  infinite: false,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 3,
  initialSlide: 0,
  arrows: false,
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 575,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 0,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

async function EmployeeSpeaks({
  sectionWrapper = "bg-grey-100/40",
  wrapperClass,
  id,
  logo,
  roundedClass,
  contentClass,
}) {
  const data = await getData();
  const { body } = data;
  const { employeeInfo, title } = body?.employeeSpeaks ?? {};

  return (
    <Section className={sectionWrapper} id={id}>
      <div className="container">
        <Animation data-aos="fade-up">
          <Typography
            className="mb-6 text-center xl:mb-10 md:mb-8"
            as="h2"
            size={54}>
            {title}
          </Typography>
        </Animation>
        <Animation data-aos="fade-up">
          {Boolean(employeeInfo?.length) && (
            <SliderComponent size={3} sliderSettings={settings}>
              {employeeInfo?.map((employee, index) => (
                <React.Fragment key={index}>
                  <div className="pr-3 md:pr-8">
                    <EmployeeCard
                      employeeInfo={employee}
                      wrapperClass={wrapperClass}
                      roundedClass={roundedClass}
                      logo={logo}
                      contentClass={contentClass}
                    />
                  </div>
                </React.Fragment>
              ))}
            </SliderComponent>
          )}
        </Animation>
      </div>
    </Section>
  );
}
export default EmployeeSpeaks;
