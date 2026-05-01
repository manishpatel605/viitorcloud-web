import { Animation } from "@/components";
import { SliderArrow } from "@/icons";
import {
  IconButton,
  Section,
  SliderComponent,
  Typography,
} from "@/packages/core";
import { getData } from "@/utils/useServer";
import Review from "./Review";
const settings = {
  className: "md:-mr-8 -mr-3 custom-arrow down-arrows testimonial",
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
async function ClientReview() {
  const { body } = await getData();
  const { title, description, reviews } = body?.clientReview ?? {};
  return (
    <Section className="bg-violet-700 testimonial">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="mb-4 text-black-900 xl:mb-10 md:mb-6"
              as="h3"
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
        <div className="bg-white rounded-[8px] md:p-8 p-8 !pb-16">
          <SliderComponent
            size={1}
            sliderSettings={settings}
            className="!overflow-visible">
            {Boolean(reviews?.length) &&
              reviews?.map((review, index) => (
                <Animation
                  data-aos="fade-up"
                  data-aos-duration="500"
                  className="pr-3 md:pr-8"
                  key={index}>
                  <Review review={review} />
                </Animation>
              ))}
          </SliderComponent>
        </div>
      </div>
    </Section>
  );
}

export default ClientReview;
