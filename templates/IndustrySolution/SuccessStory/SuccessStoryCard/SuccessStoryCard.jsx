import { Animation } from "@/components";
import Card from "@/components/Card";
import { Typography, SliderComponent } from "@/packages/core";
import Link from "next/link";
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
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

export default function SuccessStoryCard({ ourSuccessStory }) {
  return (
    <Animation data-aos="fade-up" data-aos-duration="500">
      <SliderComponent size={4} sliderSettings={settings}>
        {ourSuccessStory?.storyCards?.map((slide, index) => (
          <div className="pr-3 md:pr-8" key={index}>
            {slide?.path ? (
              <Link href={slide?.path} className="min-w-full">
                <Card
                  className="group rounded-[8px] bg-white min-h-full min-w-full w-full"
                  img={`${slide?.img}`}
                  imgAlt={slide?.title}
                  imgWrapperClass="min-h-[120px] w-full">
                  <div className="flex flex-col px-4 py-5">
                    <div>
                      <Typography
                        className="transition-colors duration-300 text-black-900 group-hover:text-indigo-900"
                        size={22}>
                        {slide?.subTitle}
                      </Typography>
                    </div>
                    <Typography
                      className={`mt-3 text-black-600 line-clamp-5 group-hover:text-black-900 transition-colors duration-300`}
                      size={16}>
                      {slide?.title}
                    </Typography>
                  </div>
                </Card>
              </Link>
            ) : (
              <Card
                className="rounded-[3px] bg-white min-h-full min-w-full"
                img={`${slide?.img}`}
                imgAlt={slide?.title}
                imgWrapperClass="min-h-[120px] w-full">
                <div className="flex flex-col px-4 py-6">
                  <div>
                    <Typography
                      className="transition-colors duration-300 text-black-700 group-hover:text-indigo-900"
                      size={22}>
                      {slide?.subTitle}
                    </Typography>
                  </div>
                  <Typography
                    className={`text-black-600 xl:leading-30 line-clamp-5 group-hover:text-black-900 transition-colors duration-300`}
                    size={16}>
                    {slide?.title}
                  </Typography>
                </div>
              </Card>
            )}
          </div>
        ))}
      </SliderComponent>
    </Animation>
  );
}
