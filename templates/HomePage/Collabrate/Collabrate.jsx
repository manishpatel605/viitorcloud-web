import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowRight } from "@/icons";
import { Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import BlogCard from "./BlogCard";
import { Animation } from "@/components";
import NewBlogCard from "./NewBlogCard";

const settings = {
  className: "md:-mr-8 -mr-3 slider-component-full-height",
  dots: true,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: false,
  responsive: [
    {
      breakpoint: 1199,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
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

export default async function Collabrate() {
  const data = await getData();
  const {
    body: {
      collaborate: {
        title,
        button,
        path,
        cardsContent,
        smallTitle,
        smallDescription,
      },
    },
  } = data;

  return (
    <Section className="overflow-hidden">
      <div className="container">
        {title && (
          <Animation data-aos-duration="500" data-aos="fade-up">
            <Typography
              className="mb-4 text-center text-black-900 md:mb-0"
              size={54}
              as="h2"
            >
              {title}
            </Typography>
          </Animation>
        )}

        <div className="mt-4 xl:mt-15">
          <SliderComponent size={4} sliderSettings={settings}>
            {cardsContent?.map((data, index) => (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                className="h-full pr-3 md:pr-8"
                key={index}
              >
                <NewBlogCard data={data} key={index} />
              </Animation>
            ))}
          </SliderComponent>
        </div>

        <ContactModal
          button={button}
          buttonWrapperClass="text-center"
          intent="primaryFillWhite"
          smallTitle={smallTitle}
          title=""
          smallDescription={smallDescription}
          className="xl:mt-15 md:mt-10 mt-6 w-full md:w-[350px] justify-center mx-auto"
        />
      </div>
    </Section>
  );
}
