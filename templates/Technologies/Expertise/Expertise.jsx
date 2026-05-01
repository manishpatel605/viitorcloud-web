import { Animation, ResponsiveContentRenderer } from "@/components";
import { Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import ExpertiseBlock from "./ExpertiseBlock";
import ViitorCloudConnect from "../ViitorCloudConnect";

const settings = {
  className: "md:-mr-8 -mr-3",
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 1,
  initialSlide: 0,
  autoplay: false,
  arrows: false,
  responsive: [
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
      },
    },
    {
      breakpoint: 0,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

async function Expertise({ id, sectionCLass = "bg-white", titleWrapper = "" }) {
  const { body } = await getData();
  const { title, description, cards, connect } = body?.expertise ?? {};
  const getCardNumber = (index) => {
    switch (index) {
      case 0:
        return { grid: "col-span-5", bgColor: "bg-blue-200" };
      case 1:
        return { grid: "col-span-7", bgColor: "bg-violet-700" };
      case 2:
        return { grid: "col-span-7", bgColor: "bg-indigo-500" };
      case 3:
        return { grid: "col-span-5", bgColor: "bg-crayola-700" };
      case 4:
        return { grid: "col-span-5", bgColor: "bg-blue-200" };
      case 5:
        return { grid: "col-span-7", bgColor: "bg-violet-700" };
      case 6:
        return { grid: "col-span-7", bgColor: "bg-indigo-500" };
      case 7:
        return { grid: "col-span-5", bgColor: "bg-crayola-700" };
      case 8:
        return { grid: "col-span-5", bgColor: "bg-blue-200" };
      case 9:
        return { grid: "col-span-7", bgColor: "bg-violet-700" };
      case 10:
        return { grid: "col-span-7", bgColor: "bg-indigo-500" };
      case 11:
        return { grid: "col-span-5", bgColor: "bg-crayola-700" };
      case 12:
        return { grid: "col-span-5", bgColor: "bg-blue-200" };
      case 13:
        return { grid: "col-span-7", bgColor: "bg-violet-700" };

      default:
        return null;
    }
  };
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
          {Boolean(description?.length) &&
            description?.map((content, index) => (
              <Animation data-aos="fade-up" data-aos-duration="500" key={index}>
                <Typography
                  size={20}
                  className="mb-4 md:mb-10 xl:mb-15 text-black-800">
                  {content}
                </Typography>
              </Animation>
            ))}
          {Boolean(cards?.length) && (
            <>
              <ResponsiveContentRenderer showInDesktop={true}>
                <div className="grid grid-cols-12 gap-8">
                  {cards?.map((data, index) => {
                    const { grid, bgColor } = getCardNumber(index);
                    return (
                      <Animation
                        data-aos="fade-up"
                        data-aos-duration="500"
                        className={`${grid} ${bgColor} rounded-[8px] md:p-8  xl:p-10`}
                        key={index}>
                        <ExpertiseBlock data={data} />
                      </Animation>
                    );
                  })}
                </div>
              </ResponsiveContentRenderer>
              <ResponsiveContentRenderer
                showInMobile={true}
                showInTablet={true}>
                <SliderComponent size={2} sliderSettings={settings}>
                  {cards?.map((data, index) => {
                    const { bgColor } = getCardNumber(index);
                    return (
                      <div key={index} className="h-full pr-3 md:pr-8">
                        <Animation
                          data-aos="fade-up"
                          data-aos-duration="500"
                          className={`${bgColor} rounded-[8px] p-6 h-full`}>
                          <ExpertiseBlock data={data} />
                        </Animation>
                      </div>
                    );
                  })}
                </SliderComponent>
              </ResponsiveContentRenderer>
            </>
          )}
        </div>
        <ViitorCloudConnect card={connect} />
      </div>
    </Section>
  );
}

export default Expertise;
