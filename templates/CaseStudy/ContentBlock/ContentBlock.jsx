import { Animation } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";
import React from "react";

async function ContentBlock() {
  const data = await getData();
  const { body } = data;
  const { details, allServices, clientTestimonial } = body?.content ?? {};
  return (
    <Section className="bg-grey-200">
      <div className="container">
        <div className="grid grid-cols-12">
          <div className="col-span-12 lg:col-span-8 lg:order-1">
            {details?.map((detail, index) => (
              <div className="" key={index}>
                <div>
                  <Typography
                    size={30}
                    className="mb-4 text-black-900"
                    as="h2"
                    key={index}>
                    {detail?.sectionTitle}
                  </Typography>
                  {detail?.innerDetail?.map((innerDetailBlock, index) => (
                    <>
                      <Typography
                        size={18}
                        className={`text-black-700 ${
                          index !== 0 ? "mt-10" : "mb-0"
                        }`}
                        key={index}>
                        {innerDetailBlock?.description}
                      </Typography>
                      {innerDetailBlock?.video && (
                        <video
                          playsInline
                          preload="auto"
                          autoPlay="true"
                          muted="true"
                          controls="true"
                          loop
                          width={"100%"}
                          height={"100%"}
                          className={"mt-10"}>
                          <source
                            src={innerDetailBlock?.video}
                            type="video/webm"
                          />
                          <source
                            src={innerDetailBlock?.video}
                            type="video/ogg"
                          />
                          <source
                            src={innerDetailBlock?.video}
                            type="video/mp4"
                          />
                        </video>
                      )}
                      {Boolean(innerDetailBlock?.platforms?.length) &&
                        innerDetailBlock?.platforms?.map(
                          ({ subTitle, logos }) => (
                            <div className="" key={subTitle}>
                              <Animation
                                data-aos="fade-up"
                                data-aos-duration="500">
                                <Typography
                                  className="mb-2 text-black-600"
                                  size={20}>
                                  {subTitle}
                                </Typography>
                              </Animation>
                              <div className="flex flex-wrap gap-4 md:gap-x-0">
                                {logos?.map((logo, index) => (
                                  <Animation
                                    data-aos="fade-up"
                                    data-aos-duration="500"
                                    key={index}
                                    className="inline-flex md:mb-5 md:mr-5">
                                    {logo?.link ? (
                                      <Link href={logo?.link} passHref>
                                        <div className="block relative w-[134px] h-[60px]">
                                          <Image
                                            fill
                                            src={logo?.path}
                                            alt={logo?.altName}
                                            className="object-contain"
                                            sizes="134px"
                                          />
                                        </div>
                                      </Link>
                                    ) : (
                                      <div className="block relative md:w-[134px] md:h-[60px] w-[106px] h-[46px]">
                                        <Image
                                          fill
                                          src={logo?.path}
                                          alt={logo?.altName}
                                          className="object-contain"
                                          sizes="134px"
                                        />
                                      </div>
                                    )}
                                  </Animation>
                                ))}
                              </div>
                            </div>
                          )
                        )}

                      {Boolean(innerDetailBlock?.points?.length) && (
                        <ul className="[&>*:last-child]:mb-0 md:my-10 my-6 pl-5">
                          {innerDetailBlock?.points?.map((point, index) => (
                            <li
                              key={index}
                              className="relative pl-4 mb-4 md:pl-6">
                              <div className="absolute w-[5px] h-[5px] md:w-2 md:h-2 bg-verdigris-900 rounded-full top-[8px] md:top-[8px] lg:top-[7.5px] xl:top-[10.5px] left-0 content-['']"></div>
                              <Typography
                                size={20}
                                className="font-normal text-black-900">
                                <Typography
                                  size={20}
                                  as="span"
                                  className="font-semibold text-black-900 ">
                                  {point?.title}
                                </Typography>
                                {point?.description}
                              </Typography>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ))}
                </div>
                <div className="my-10 py-[1px] w-full bg-grey-100 content-[' ']" />
              </div>
            ))}
            {clientTestimonial && (
              <div className="bg-white rounded-[8px] p-8">
                {clientTestimonial?.description && (
                  <Typography
                    size={20}
                    className="italic text-black-900"
                    as="p">
                    {clientTestimonial?.description}
                  </Typography>
                )}
                {clientTestimonial?.clientName && (
                  <Typography size={18} className="mt-8 text-black-800" as="p">
                    {clientTestimonial?.clientName}
                  </Typography>
                )}
                {clientTestimonial?.clientPosition && (
                  <Typography size={18} className="text-black-800" as="p">
                    {clientTestimonial?.clientPosition}
                  </Typography>
                )}
              </div>
            )}
          </div>
          <div className="col-span-12 lg:order-2 h-fit lg:col-span-3 md:sticky lg:top-[150px] lg:col-start-10">
            <div className="p-8 bg-white rounded-[8px]">
              {allServices?.map((service, index) => (
                <React.Fragment key={index}>
                  <div>
                    <Typography
                      size={18}
                      className="mb-4 font-semibold capitalize text-black-900"
                      as="h3">
                      {service.title}
                    </Typography>
                    <ul className="flex flex-col gap-4">
                      {service.services.map((service) => (
                        <li key={service?.title}>
                          <Typography size={18} className="text-black-900 break-words">
                            {service?.title}
                          </Typography>
                        </li>
                      ))}
                    </ul>
                    {allServices.length - 1 === index ? (
                      ""
                    ) : (
                      <div className="w-full h-[1px] bg-grey-100 my-4"></div>
                    )}
                  </div>
                </React.Fragment>
              ))}
              <ContactModal
                button={"Schedule a call"}
                buttonWrapperClass="text-center justify-center mt-5"
                className="w-full mt-3 text-center lg:mt-0"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default ContentBlock;
