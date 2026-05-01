import { Animation, Card } from "@/components";
import { Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

async function RecognizedLeader({ id }) {
  const data = await getData();
  const { body } = data;
  const { title, content, cardData } = body?.recognizedLeader ?? {};
  const settings = {
    className: "md:-mr-8 -mr-3",
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    autoplay: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1199,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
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
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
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
  return (
    <Section className="overflow-hidden bg-grey-100/40" id={id}>
      <div className="container">
        <div className="mb-10">
          {title && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography className="mb-5 text-black-900" size={54}>
                {title}
              </Typography>
            </Animation>
          )}
          {content && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography className="mb-5 text-black-600" size={20}>
                {content}
              </Typography>
            </Animation>
          )}
        </div>
        {Boolean(cardData?.length) && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <SliderComponent sliderSettings={settings} size={4}>
              {cardData?.map(({ title, imagePath, content }, index) => (
                <div className="h-full pr-3 md:pr-8" key={index}>
                  <Card
                    className="flex-col items-center md:mb-3 md:flex rounded-[8px]"
                    imgAlt={title}
                    imgWrapperClass="relative md:h-[185px] h-[265px] w-full rounded-[3px] overflow-hidden rounded-[8px]"
                    img={imagePath}>
                    <div className="pt-3 md:pt-6 h-fit z-10 rounded-[3px]">
                      {title && content && (
                        <Typography
                          size={18}
                          className="mb-3 text-black-700 xl:leading-30">
                          <span className="font-bold">{title}</span> {content}
                        </Typography>
                      )}
                    </div>
                  </Card>
                </div>
              ))}
            </SliderComponent>
          </Animation>
        )}
      </div>
    </Section>
  );
}

export default RecognizedLeader;
