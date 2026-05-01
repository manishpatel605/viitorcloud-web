import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import { Animation } from "@/components";
import { IMAGE_URL } from "@/config";
import Link from "next/link";
import { Button } from "@/packages/core";
import { ArrowRight, ArrowTop } from "@/icons";
import Image from "next/image";
// import CheckIcon from "@/components/Icons/CheckIcon"; // Assume you have a checkmark icon component

async function TransformingIndustriesWithAI() {
  const data = await getData();

  const { title, description, topButton, industriesDetails, leftImage } =
    data?.body?.transformingIndustrieswithAI ?? {};
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto">
        <Animation data-aos="fade-up" data-aos-duration="500">
          {/* Top Button */}
          <span className="inline-block px-4 py-1 bg-[#D1F0F1] text-black-800 rounded-full text-sm font-medium border border-[#0CB3B7] mb-4">
            {topButton}
          </span>
        </Animation>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Left: Industry Cards */}
          <Animation data-aos="fade-up" data-aos-duration="500">
            <div className="max-w-[700px]">
              {/* Title and Description */}
              <h3 className="heading xl:text-[40px] text-body3 text-black-900 my-6">
                {title}
              </h3>
              <p className="mb-10 text-gray-600 text-body5">{description}</p>
            </div>
            <div className="grid grid-cols-1 gap-6 w-full md:grid-cols-2 h-fit ">
              {industriesDetails.map((industry, idx) => (
                <Link href={industry.path} target="_blank" key={idx}>
                  <div className="border-t border-[#E0E0E0]">
                    <div
                      key={idx}
                      className="flex items-start gap-3 bg-white py-4  hover:bg-crayola-900/10 hover:text-white rounded-lg mt-2 px-2"
                    >
                      <div className="w-9 h-9 rounded-full bg-primary-100 overflow-hidden bg-[#04D6C8]/10 flex-shrink-0 flex items-center justify-center">
                        <Image
                          width={17}
                          height={17}
                          src={`${industry.img}`}
                          alt={industry.titleFirst}
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-black-900 flex items-center gap-2">
                          {industry.titleFirst}
                          <ArrowTop className="text-white p-0.5 w-[14px] h-[14px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                        </div>
                        <div className="text-sm text-gray-700">
                          {industry.description}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Animation>
          {/* Right: Images */}
          <Animation data-aos="fade-up" data-aos-duration="500">
            <div className="grid grid-cols-1 gap-4 w-full">
              <img
                src={`${IMAGE_URL}${leftImage}`}
                alt={title}
                className="object-cover w-full h-full rounded-lg"
              />
            </div>
          </Animation>
        </div>
      </div>
    </section>
  );
}

export default TransformingIndustriesWithAI;
