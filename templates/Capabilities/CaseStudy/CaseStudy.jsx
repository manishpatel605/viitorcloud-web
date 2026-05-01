import { CaseStudyCard } from "@/components";
import { Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

async function CaseStudy() {
  const data = await getData();
  const { body } = data;
  const { caseStudyService } = body ?? {};

  const settings = {
    className: "md:-mr-8 -mr-3",
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1399,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <Section id="caseStudy">
      <div className="container">
        <Typography
          className="mb-6 font-light text-center xl:mb-10 md:mb-8"
          as="h2"
          size={54}>
          {caseStudyService?.title}
        </Typography>

        <SliderComponent size={4} sliderSettings={settings}>
          {caseStudyService?.content?.map((slide, index) => (
            <div className="pr-3 md:pr-8" key={index}>
              <CaseStudyCard content={slide} />
            </div>
          ))}
        </SliderComponent>
      </div>
    </Section>
  );
}

export default CaseStudy;
