import { IMAGE_URL } from "@/config";
import { getData } from "@/utils/useServer";
import { SliderComponent } from "@/packages/core";
import { Animation } from "@/components";
async function AIInnovationStories() {
  const data = await getData();
  const {
    title,
    subtitle,
    viewAll,
    viewAllPath,
    ReadytoTransformYourBusiness,
    content,
    storyCards,
  } = data?.body?.aIInnovationStoriesdata ?? {};
  const settings = {
    className: "md:-mr-8 -mr-3",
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
    <section className="py-12 bg-white">
      <div className="container mx-auto">
        <Animation
          data-aos="fade-up"
          data-aos-offset="50"
          data-aos-duration="1000"
        >
          <span className="inline-block px-4 py-1 bg-[#D1F0F1] text-black-800 rounded-full text-sm font-medium border border-[#0CB3B7]">
            {subtitle}
          </span>
          <div className="flex justify-between items-center my-7">
            <h3 className="heading xl:text-h5 text-body3 text-black-900">
              {title}
            </h3>
            <a
              href={viewAllPath ?? "#"}
              className="flex gap-1 items-center font-medium text-blue-700 hover:underline xl:text-body5 text-body6 group"
            >
              {viewAll}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="31"
                viewBox="0 0 14 31"
                fill="none"
                className="ml-2"
              >
                <path
                  d="M12.25 9.34961L12.3389 9.35449C12.4267 9.36318 12.5129 9.38504 12.5947 9.41895L12.6748 9.45605C12.7526 9.49767 12.8241 9.55067 12.8867 9.61328L12.9463 9.67969C13.0021 9.7478 13.0482 9.82363 13.082 9.90527L13.1113 9.98926C13.1369 10.0737 13.1504 10.1615 13.1504 10.25V18.6719L13.1465 18.7607C13.1412 18.82 13.1301 18.8785 13.1133 18.9355L13.084 19.0195C13.0505 19.1021 13.0051 19.1791 12.9492 19.248L12.8896 19.3145C12.8269 19.3779 12.755 19.4314 12.6768 19.4736L12.5967 19.5127C12.4869 19.5585 12.3689 19.582 12.25 19.582C12.1605 19.582 12.0716 19.5681 11.9863 19.542L11.9033 19.5127C11.8211 19.4784 11.7442 19.4316 11.6758 19.375L11.6094 19.3145C11.5468 19.2512 11.4944 19.179 11.4531 19.1006L11.415 19.0195C11.3703 18.9092 11.3484 18.7909 11.3496 18.6719V12.4238L2.37988 21.3936C2.23163 21.5385 2.03863 21.6274 1.83398 21.6465L1.74512 21.6504C1.53803 21.6492 1.33852 21.5764 1.17969 21.4463L1.11426 21.3867C0.967554 21.2402 0.875982 21.0482 0.854492 20.8438L0.849609 20.7559C0.848044 20.519 0.940198 20.2907 1.10547 20.1211L10.0762 11.1504H3.8252C3.61833 11.1474 3.41935 11.0736 3.26172 10.9424L3.19629 10.8828C3.03025 10.7143 2.9375 10.4865 2.9375 10.25C2.93761 10.0136 3.03037 9.78654 3.19629 9.61816L3.26172 9.55859C3.41936 9.42729 3.61829 9.35263 3.8252 9.34961H12.25Z"
                  fill="black"
                  stroke="black"
                  strokeWidth="0.3"
                />
              </svg>
            </a>
          </div>

          <p className="mb-10 text-gray-600 text-body5">{content}</p>
        </Animation>
        <Animation
          data-aos="fade-up"
          data-aos-offset="50"
          data-aos-duration="1000"
        >
          <SliderComponent size={3} sliderSettings={settings}>
            {storyCards.map((story, idx) => (
              <div
                key={idx}
                className="overflow-hidden pr-3 bg-white transition-shadow duration-300 group md:pr-8"
              >
                <a href={story?.path}>
                  <img
                    src={`${IMAGE_URL}${story?.img}`}
                    alt={story.title}
                    className="object-cover w-full h-60 rounded-lg"
                  />
                  <div className="flex justify-between items-center py-4">
                    <div className="font-medium text-gray-900 transition-colors duration-300 text-body3 group-hover:text-blue-800">
                      {story.title}
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </SliderComponent>
        </Animation>
        <Animation
          data-aos="fade-up"
          data-aos-offset="50"
          data-aos-duration="1000"
        >
          <div className="flex flex-col justify-between items-center px-6 py-4 bg-indigo-900 rounded-xl md:flex-row">
            <span className="mb-2 font-normal text-white text-body6 md:mb-0">
              {ReadytoTransformYourBusiness.title}
              <span className="font-light">
                {" "}
                {ReadytoTransformYourBusiness.description}
              </span>
            </span>
            <a
              href={ReadytoTransformYourBusiness.path}
              className="bg-white text-black-900 px-8 py-2 rounded-lg shadow transition-colors duration-200 flex items-center gap-2 group w-[250px] justify-center hover:bg-black-900 hover:text-white"
            >
              {ReadytoTransformYourBusiness.button}{" "}
            </a>
          </div>
        </Animation>
      </div>
    </section>
  );
}
export default AIInnovationStories;
