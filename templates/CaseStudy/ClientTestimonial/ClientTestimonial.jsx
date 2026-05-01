import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";

async function ClientTestimonial({ id }) {
  const data = await getData();
  const {
    body: {
      clientTestimonials: { description, clientName, imgPath, alt },
    },
  } = data;
  return (
    <Section className="bg-black-800" id={id}>
      <div className="container">
        <div className="grid grid-cols-12 md:gap-x-8 gap-y-4 lg:gap-y-0">
          <div className="col-span-12 xl:col-span-5 lg:col-span-6">
            <div className="flex flex-col justify-center h-full">
              {description && (
                <Typography
                  size={24}
                  className="mb-6 text-white xl:leading-40 xl:mb-15 md:mb-10">
                  &quot;{description}&quot;
                </Typography>
              )}
              {clientName && (
                <Typography size={24} className="text-white xl:leading-40">
                  {clientName}
                </Typography>
              )}
            </div>
          </div>
          <div className="col-span-12 xl:col-span-6 xl:col-start-7 lg:col-span-6">
            {imgPath && (
              <div className="w-full h-full relative xl:min-h-[750px] md:min-h-[500px] min-h-[400px] rounded-[3px] overflow-hidden">
                <Image
                  src={getImageSrc(imgPath)}
                  alt={alt}
                  fill
                  className="object-cover w-full h-full"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default ClientTestimonial;
