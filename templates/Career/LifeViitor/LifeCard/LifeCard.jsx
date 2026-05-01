import { Animation } from "@/components";
import Card from "@/components/Card";
import { Typography, SliderComponent } from "@/packages/core";
const settings = {
  className: "md:-mr-8 -mr-3 slider-component-full-height",
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  initialSlide: 0,
  autoplay: false,
  arrows: false,
  responsive: [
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

export default function LifeCard({ lifeAtViitorCloud }) {
  return (
    <Animation data-aos="fade-up" data-aos-duration="500">
      <SliderComponent size={4} sliderSettings={settings}>
        {lifeAtViitorCloud?.blog?.map((slide, index) => (
          <div className="pr-3 md:pr-8" key={index}>
            <Card
              className="rounded-[8px] bg-white min-h-full group"
              img={`${slide?.img}`}
              imgAlt={slide?.title}
              imgWrapperClass="min-h-[120px]">
              <div className="flex flex-col px-4 py-6">
                <div>
                  <Typography
                    className={`text-black-900  group-hover:text-indigo-900 transition-colors duration-300`}
                    size={22}>
                    {slide?.title}
                  </Typography>
                </div>
                <Typography
                  className={`text-black-600 mt-3 group-hover:text-black-900 transition-colors duration-300`}
                  size={16}>
                  {slide?.content}
                </Typography>
              </div>
            </Card>
          </div>
        ))}
      </SliderComponent>
    </Animation>
  );
}
