import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";
import Form from "../Form";

export default async function StayInKnow() {
  const data = await getData();
  const { body } = data;
  const { title, description, furtherData, img } = body?.stayInKnow ?? {};
  return (
    <Section className="bg-black-900">
      <div className="container">
        <div className="flex flex-wrap justify-between md:flex-nowrap gap-x-5">
          <div className="w-full md:w-5/12">
            <div className="block relative w-full md:h-[300px] h-[200px] md:mb-0 mb-5">
              <Image
                fill
                src={getImageSrc(img)}
                alt="staInknow"
                className="object-cover"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2">
            {title && (
              <Typography size={54} className="mb-6 text-white">
                {title}
              </Typography>
            )}
            {description && (
              <Typography size={20} className="mb-6 text-white">
                {description}
              </Typography>
            )}
            <Form />
            {furtherData && (
              <Typography as="p" size={14} className="text-grey-500">
                {furtherData}{" "}
                <Link href={"/privacy-policy"} legacyBehavior>
                  <Typography
                    as="span"
                    size={14}
                    className="underline text-grey-500 text-body8 w-fit">
                    ViitorCloud Privacy Notice
                  </Typography>
                </Link>
              </Typography>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
