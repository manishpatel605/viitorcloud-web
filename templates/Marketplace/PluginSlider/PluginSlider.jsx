import { Section, SliderComponent } from "@/packages/core";
import { getData } from "@/utils/useServer";
import PluginSliderCard from "./PluginSliderCard";

async function PluginSlider() {
  const { body } = await getData();
  const { pluginCard } = body?.pluginSlider ?? {};

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: true,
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
    <Section className="pt-10 md:pt-20" id="products">
      <div className="container">
        <SliderComponent size={1} sliderSettings={settings}>
          {pluginCard?.map((data, index) => (
            <div key={index}>
              <PluginSliderCard data={data} star={body?.star} />
            </div>
          ))}
        </SliderComponent>
      </div>
    </Section>
  );
}
export default PluginSlider;
