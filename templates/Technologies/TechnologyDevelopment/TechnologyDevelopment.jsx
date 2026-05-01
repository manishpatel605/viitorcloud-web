import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import TechnologyBlock from "./TechnologyBlock";
const settings = {
  className: "md:-mr-8 -mr-3",
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 3,
  initialSlide: 0,
  autoplay: false,
  arrows: false,
  responsive: [
    {
      breakpoint: 1199,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 767,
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
async function TechnologyDevelopment() {
  const data = await getData();
  const { body } = data;
  const { title, description, technology } = body?.technologyDevelopment ?? {};
  const getColor = (index) => {
    const colors = [
      "bg-blue-200",
      "bg-violet-700",
      "bg-indigo-500",
      "bg-crayola-700",
    ];
    const colorIndex = index % colors.length;
    return colors[colorIndex];
  };
  return (
    <Section className="overflow-hidden bg-white">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="mb-4 text-black-900 xl:mb-10 md:mb-6"
              as="h2"
              size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {Boolean(description?.length) &&
          description?.map((content, index) => (
            <Animation data-aos="fade-up" data-aos-duration="500" key={index}>
              <Typography size={20} className="mb-6 md:mb-10 text-black-600">
                {content}
              </Typography>
            </Animation>
          ))}
        {Boolean(technology?.length) && (
          <div className="grid grid-cols-12 md:gap-8 gap-y-2">
            {technology?.map((data, index) => {
              const bgColor = getColor(index);
              return (
                <div
                  className="col-span-12 md:col-span-6 lg:col-span-4"
                  key={index}>
                  <TechnologyBlock bgColor={bgColor} data={data} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Section>
  );
}

export default TechnologyDevelopment;
