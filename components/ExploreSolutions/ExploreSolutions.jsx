import { SliderArrow } from "@/icons";
import {
  IconButton,
  Section,
  SliderComponent,
  Typography,
} from "@/packages/core";
import { getData } from "@/utils/useServer";
import LatestThinkingCard from "../LatestThinkingCard";

const settings = {
  className: "md:-mr-8 -mr-3 custom-arrow down-arrows",
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 3,
  initialSlide: 0,
  autoplay: false,
  arrows: true,
  nextArrow: <IconButton icon={<SliderArrow className="w-4 h-3 md:w-6" />} />,
  prevArrow: (
    <IconButton
      icon={<SliderArrow className="w-4 h-3 transform rotate-180 md:w-6" />}
    />
  ),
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

async function ExploreSolutions({ wrapperClass = "bg-turquoise-700/40", id }) {
  const data = await getData();
  const { body } = data;
  const { title, description, card } = body?.exploreSolutions ?? {};

  return (
    <Section className={`${wrapperClass}`} id={id}>
      <div className="container">
        {title && (
          <Typography as="h2" size={54} className="text-black-900">
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={20} className="my-3 text-black-800 md:my-5">
            {description}
          </Typography>
        )}
        <div className="pb-10 md:pb-7">
          <SliderComponent
            size={3}
            sliderSettings={settings}
            className="!overflow-visible">
            {card?.map((data, index) => (
              <div className="pr-3 md:pr-8" key={index}>
                <LatestThinkingCard content={data}></LatestThinkingCard>
              </div>
            ))}
          </SliderComponent>
        </div>
      </div>
    </Section>
  );
}

export default ExploreSolutions;
