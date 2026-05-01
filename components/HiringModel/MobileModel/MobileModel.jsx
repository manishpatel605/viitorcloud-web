import { SliderComponent } from "@/packages/core";
import ModelBlock from "../ModelBlock";

function MobileModel({ slide }) {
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

  return (
    <SliderComponent size={2} sliderSettings={settings}>
      {slide.map((slide, index) => {
        return (
          <div className="h-full pr-3 md:pr-8" key={index}>
            <ModelBlock content={slide} />
          </div>
        );
      })}
    </SliderComponent>
  );
}

export default MobileModel;
