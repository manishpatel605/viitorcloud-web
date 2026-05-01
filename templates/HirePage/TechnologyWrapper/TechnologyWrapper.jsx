import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";
import React from "react";

async function TechnologyWrapper() {
  const data = await getData();
  const { body } = data;
  const { technologiesWrapper } = body ?? {};
  return (
    <Section className="bg-verdigris-900/[0.04]">
      <div className="container">
        {technologiesWrapper?.details.map((detail, index) => (
          <div key={index}>
            <div className="mb-6 bg-white rounded-[8px] p-8">
              <Typography
                className="mb-6 font-semibold text-black-900"
                as="h2"
                size={24}>
                {detail?.title}
              </Typography>
              <div className="w-full h-[1px] bg-grey-100 content mb-8" />{" "}
              <div className="grid grid-cols-12 gap-8">
                {detail?.technology?.map((card, index) => (
                  <div
                    key={index}
                    className="col-span-6 text-left md:col-span-4 lg:col-span-3">
                    <Link href={`${card?.link}`} className="block w-fit group">
                      <div className="relative w-auto h-[50px] max-w-[50px] flex mb-2">
                        <Image
                          src={getImageSrc(card?.img)}
                          fill
                          alt="brand"
                          className="object-contain transition-all duration-100 grayscale group-hover:grayscale-0"
                          sizes="auto"
                        />
                      </div>
                      <Typography size={18} className="text-black-800" as="p">
                        {card?.title}
                      </Typography>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default TechnologyWrapper;
