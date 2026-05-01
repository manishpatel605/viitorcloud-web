import { ArrowBottom, Quote } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";

async function ClientReview() {
  const { body } = await getData();
  const { clients } = body?.clientReview ?? {};
  const { description, position, address, logo, logoAlt } = clients ?? {};
  return (
    <Section className="bg-[linear-gradient(90deg,rgba(0,237,212,1)_0%,rgba(0,237,212,0.8)_50.29%,rgba(12,179,183,1)_100%)]">
      <div className="container">
        {logo && (
          <div className="relative mb-6 xl:mb-15 md:md-10">
            <Image
              src={getImageSrc(logo)}
              alt={logoAlt}
              width={140}
              height={120}
            />
          </div>
        )}
        {Boolean(description?.length) && (
          <div className="relative">
            {description?.map((content, index) => (
              <Typography
                key={index}
                className={`relative flex mb-4 text-black-900 xl:mb-8 md:md-6 ${
                  index == 0 ? "indent-14" : " "
                } `}
                size={40}>
                {index == 0 && (
                  <span className="absolute left-0 mb-3 text-black-900">
                    <Quote className="w-6 h-6 lg:w-[42px] lg:h-[42px] mr-3" />
                  </span>
                )}
                {content}
              </Typography>
            ))}
          </div>
        )}
        {(position || address) && (
          <div className="my-4 xl:my-8 md:my-6">
            {position && (
              <Typography className="text-black-900 xl:leading-30" size={22}>
                {position}
              </Typography>
            )}
            {address && (
              <Typography className="text-black-900 xl:leading-30" size={20}>
                {address}
              </Typography>
            )}
          </div>
        )}
        
        {/* <Button
          label={"Read case study"}
          intent="label"
          size="medium2"
          className="pl-0 font-semibold bg-transparent text-black-900"
          endIcon={
            <ArrowBottom className="transform -rotate-90 text-black-900 p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-white" />
          }
          type="button"
        /> */}
      </div>
    </Section>
  );
}

export default ClientReview;
