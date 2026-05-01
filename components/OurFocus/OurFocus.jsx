import { IMAGE_URL } from "@/config";
import { getData } from "@/utils/useServer";
import { getImageSrc } from "@/utils";
import { Animation } from "@/components";
async function OurFocus() {
  const data = await getData();
  const {
    title,
    subtitle,
    viewAll,
    ReadytoTransformYourBusiness,
    content,
    storyCards,
    tag,
  } = data?.body?.ourFocus ?? {};
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto bg-[#D6E1F5] rounded-xl px-10 py-7">
        <div className="flex flex-col gap-4 justify-between items-center my-7 mt-0 lg:flex-row">
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="w-full md:w-[20%]"
          >
            <h3 className="text-center heading xl:text-h5 text-body3 text-black-900 md:text-left">
              {title}
            </h3>
          </Animation>
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="md:w-full lg:w-[80%]"
          >
            <div className="flex overflow-x-auto gap-4 items-center px-2 max-w-xs md:px-0 md:max-w-full no-scrollbar">
              {tag.map((story, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 my-4 whitespace-nowrap rounded-full border text-black-800 text-body7 border-black-800 lg:my-0"
                >
                  {story.tagTitle}
                </span>
              ))}
            </div>
          </Animation>
        </div>
        <Animation data-aos="fade-up" data-aos-duration="500">
          <p className="mb-10 text-gray-600 text-body5">{content}</p>
        </Animation>
        <Animation data-aos="fade-up" data-aos-duration="500">
          <div className="grid grid-cols-1 gap-10 mb-8 md:grid-cols-3">
            {storyCards.map((story, idx) => (
              <div
                key={idx}
                className="overflow-hidden p-4 bg-white rounded-xl transition-shadow duration-300 group"
              >
                <div className="flex flex-col justify-between">
                  <div className="font-semibold text-gray-900 transition-colors duration-300 text-body5 group-hover:text-blue-800">
                    {story.title}
                  </div>
                  <p className="py-2 text-gray-600 text-body7">
                    {story.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Animation>
        <Animation data-aos="fade-up" data-aos-duration="500">
          <div className="bg-[#3A77EE] rounded-xl flex flex-col md:flex-row items-center justify-between px-6 py-4">
            <span className="mb-2 font-normal text-white text-body6 md:mb-0">
              {ReadytoTransformYourBusiness.title}
              <span className="font-light">
                {" "}
                {ReadytoTransformYourBusiness.description}
              </span>
            </span>
            <a
              href={ReadytoTransformYourBusiness.path}
              className="bg-white text-black-900 px-8 py-2 rounded-lg shadow transition-colors duration-200 flex items-center gap-2 group md:w-[300px] justify-center hover:bg-black-900 hover:text-white"
            >
              {ReadytoTransformYourBusiness.button}{" "}
            </a>
          </div>
        </Animation>
      </div>
    </section>
  );
}
export default OurFocus;
