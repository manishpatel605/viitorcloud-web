import { ArrowTop, SliderArrow } from "@/icons";
import {
  Button,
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
  slidesToShow: 1,
  slidesToScroll: 1,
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
        slidesToShow: 1,
        slidesToScroll: 1,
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

async function HologramProducts({ id }) {
  const data = await getData();
  const { body } = data;
  const { title, description, productCard, path, button } =
    body?.hologramProducts ?? {};

  return (
    <Section className="bg-white" id={id}>
      <div className="container">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-6">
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
            {path && button && (
              <a
                href={`${path}`}
                target="_blank"
                rel="noopener noreferrer"
                legacyBehavior>
                <Button
                  intent="label"
                  label={button}
                  size="medium"
                  type="button"
                  aria-label={button}
                  className="pl-0 bg-transparent text-black-900"
                  endIcon={
                    <ArrowTop className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                  }
                />
              </a>
            )}
          </div>
          <div className="col-span-12 md:col-span-6">
            <div className="pb-10 md:pb-7">
              <SliderComponent
                size={1}
                sliderSettings={settings}
                className="!overflow-visible">
                {productCard?.map((data, index) => (
                  <div className="pr-3 md:pr-8" key={index}>
                    <LatestThinkingCard content={data}></LatestThinkingCard>
                  </div>
                ))}
              </SliderComponent>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default HologramProducts;
