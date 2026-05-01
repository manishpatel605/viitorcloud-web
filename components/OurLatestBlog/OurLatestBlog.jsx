import { getData } from "@/utils/useServer";
import { Section, Typography, SliderComponent } from "@/packages/core";
import Blog from "./Blog";

async function OurLatestBlog() {
  const { body } = await getData();
  const {
    latestBlog: { title, blog },
  } = body;

  const settings = {
    className: "md:-mr-8 -mr-3",
    dots: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1199,
        settings: {
          slidesToShow: 2,
        },
      },
      ,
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

  return (
    <Section className="bg-grey-100/40" id="latestThinking">
      <div className="container">
        <div className="text-center">
          {title && (
            <Typography
              className="md:mb-10 mb-5 text-black-900 font-light"
              as="h4"
              size={54}
            >
              {title?.first} {title?.second}
            </Typography>
          )}
        </div>

        {blog && (
          <div className="xl:hidden">
            <SliderComponent size={2} sliderSettings={settings}>
              {blog.map((blog, index) => {
                return (
                  <div className="h-full md:pr-8 pr-3" key={index}>
                    <Blog content={blog} />
                  </div>
                );
              })}
            </SliderComponent>
          </div>
        )}

        {blog && (
          <div className="xl:flex justify-center -mx-[15px] hidden ">
            {blog.map((blog, index) => {
              return (
                <div
                  className="xl:w-1/3 md:w-1/2 w-full px-[15px] xl:py-0 "
                  key={index}
                >
                  <Blog content={blog} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Section>
  );
}

export default OurLatestBlog;
