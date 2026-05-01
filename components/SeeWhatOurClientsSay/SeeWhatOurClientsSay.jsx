import { IMAGE_URL } from "@/config";
import { getData } from "@/utils/useServer";
import { getImageSrc } from "@/utils";
import Animation from "../Animation";
import { Typography, SliderComponent } from "@/packages/core";
async function SeeWhatOurClientsSay() {
  const data = await getData();
  const { clientTestimonialsAndImpact } = data?.body ?? {};
  const testimonialsSection = clientTestimonialsAndImpact?.testimonialsSection;
  const impactSection = clientTestimonialsAndImpact?.impactSection;
  const settings = {
    className: "md:-mr-8 -mr-3 slider-component-full-height",
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    autoplay: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <section className="py-16 bg-black-900">
      <div className="container mx-auto">
        {/* Testimonials Section */}
        {testimonialsSection?.title && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mb-4 text-center xl:mb-10 md:mb-6"
          >
            <Typography className="text-white" as="h3" size={40}>
              {testimonialsSection?.title}
            </Typography>
          </Animation>
        )}
        <Animation data-aos="fade-up" data-aos-duration="500">
          <p className="px-10 mb-10 text-center text-gray-300 text-body5">
            {testimonialsSection?.subtitle}
          </p>
        </Animation>
        <SliderComponent size={3} sliderSettings={settings}>
          {testimonialsSection?.testimonials?.map((testimonial, idx) => (
            <Animation
              data-aos="fade-up"
              data-aos-duration="500"
              className="pr-3 h-full md:pr-8"
              key={idx}
            >
              <div
                key={idx}
                className="flex flex-col p-6 h-full bg-white rounded-lg shadow"
              >
                <span className="mb-4 text-3xl text-teal-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                  >
                    <g clipPath="url(#clip0_24079_1001)">
                      <path
                        d="M40 26.6663L40 16.6663L28.3333 16.6663C28.336 14.457 29.2148 12.3389 30.777 10.7767C32.3393 9.21447 34.4573 8.33565 36.6667 8.333L36.6667 3.333C33.1317 3.33698 29.7426 4.74301 27.243 7.24263C24.7433 9.74226 23.3373 13.1313 23.3333 16.6663L23.3333 33.333L33.3333 33.333C35.1014 33.333 36.7971 32.6306 38.0474 31.3804C39.2976 30.1301 40 28.4345 40 26.6663Z"
                        fill="#0CB3B7"
                      />
                      <path
                        d="M9.99935 33.334C11.7675 33.334 13.4632 32.6316 14.7134 31.3814C15.9636 30.1311 16.666 28.4354 16.666 26.6673L16.666 16.6673L4.99935 16.6673C5.002 14.458 5.88082 12.3399 7.44305 10.7777C9.00528 9.21545 11.1234 8.33663 13.3327 8.33398L13.3327 3.33398C9.79768 3.33795 6.4086 4.74399 3.90898 7.24361C1.40935 9.74324 0.00332084 13.1323 -0.000649956 16.6673L-0.000648499 33.334L9.99935 33.334Z"
                        fill="#0CB3B7"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_24079_1001">
                        <rect
                          width="40"
                          height="40"
                          fill="white"
                          transform="translate(40 40) rotate(180)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
                <p className="flex-1 text-sm italic text-black-900">
                  {testimonial.quote}
                </p>
                <div className="mt-6">
                  <div className="text-xs text-gray-500">
                    {testimonial.role}
                  </div>
                  <div className="text-sm font-semibold text-black">
                    {testimonial.name}
                  </div>
                </div>
              </div>
            </Animation>
          ))}
        </SliderComponent>
        <hr className="my-10 border-gray-700" />
        {/* Impact Section */}
        <Animation
          data-aos="fade-up"
          data-aos-duration="500"
          className="mb-4 xl:mb-10 md:mb-6"
        >
          <Typography className="text-white" as="h4" size={40}>
            {impactSection?.title}
          </Typography>
        </Animation>
        {/* <h3 className="mb-4 text-2xl font-semibold text-white"></h3> */}
        <Animation data-aos="fade-up" data-aos-duration="500">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {impactSection?.metrics?.map((metric, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start p-6 bg-black rounded-lg border border-gray-700"
              >
                <span className="text-teal-400 font-normal mb-2 text-[50px]">
                  {metric.value}
                </span>
                <span className="text-sm text-white">{metric.description}</span>
              </div>
            ))}
          </div>
        </Animation>
      </div>
    </section>
  );
}

export default SeeWhatOurClientsSay;
