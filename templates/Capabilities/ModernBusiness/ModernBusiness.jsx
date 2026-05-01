import BusinessCard from "@/components/BusinessCard";
import { SliderArrow } from "@/icons";
import {
  IconButton,
  Section,
  SliderComponent,
  Typography,
} from "@/packages/core";
import { getData } from "@/utils/useServer";
const settings = {
  className: "md:-mr-8 -mr-3 custom-arrow down-arrows",
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 2,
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
async function ModernBusiness({ sectionClass, id }) {
  const data = await getData();
  const {
    body: {
      modernBusiness: { title, description, businessCard },
    },
  } = data;

  return (
    <Section className={sectionClass} id={id}>
      <div className="container">
        {title && (
          <Typography size={54} className="text-center text-black-900" as="h2">
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={20} className="mt-5 text-center text-black-800">
            {description}
          </Typography>
        )}
        <div className="pb-10 mt-4 xl:mt-10 md:mt-6 md:pb-7">
          <SliderComponent
            size={2}
            sliderSettings={settings}
            className="!overflow-visible"
          >
            {businessCard?.map((data, index) => (
              <div className="pr-3 md:pr-8" key={index}>
                <BusinessCard businessCard={data}></BusinessCard>
              </div>
            ))}
          </SliderComponent>
        </div>
      </div>
    </Section>
  );
}

export default ModernBusiness;
