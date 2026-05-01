import CheckBox from "@/components/CheckBox";
import { IMAGE_URL } from "@/config";
import { Button, Section, TextFieldInput, Typography } from "@/packages/core";
import { scrollToContact } from "@/utils";
import Image from "next/image";
import Link from "next/link";

function NewsLetter() {
  return (
    <Section className="bg-black-900 py-15">
      <div className="container">
        <div className="grid grid-cols-12 md:gap-8 gap-y-4 md:gap-x-8 gap-x-0 ">
          <div className="col-span-12 lg:col-span-5 relative h-[300px] rounded-[8px] overflow-hidden">
            <Image
              src={`${IMAGE_URL}/media/images/newsletter.webp`}
              alt="newsletter"
              fill
              className="object-contain"
              objectPosition="top left"
            />
          </div>
          <div className="col-span-12 lg:col-start-7 lg:col-span-6">
            <div>
              <Typography
                className="mb-2 font-light text-white md:mb-4"
                size={30}>
                Stay in the know
              </Typography>
              <Typography className="text-grey-100" size={20}>
                Register for our email newsletter to get the freshest takes,
                straight to your inbox.
              </Typography>
            </div>
            <div className="flex my-4 md:my-8">
              <TextFieldInput
                intent="secondary"
                size="full"
                placeholder="Email"
              />
              <Button
                label="Subscribe"
                className="ml-5"
                size="medium"
                intent="whiteFill"
                onClick={scrollToContact}
              />
            </div>
            <div className="flex items-start mt-6 mb-4">
              <CheckBox checkBoxId="name" label="name" />
              <label
                htmlFor="name"
                className="ml-3 -mt-1 cursor-pointer text-body7 text-grey-500">
                I consent to processing of my personal data entered above for
                the purpose of receiving newsletter. refer to the{" "}
                <Link
                  href="/privacy-policy"
                  target="_blank"
                  className="underline text-crayola-900">
                  ViitorCloud Privacy Notice
                </Link>
              </label>
            </div>
            <Typography size={14} className="text-grey-500">
              For further details on how your personal data will be processed
              and how your consent can be managed, refer to the{" "}
              <Link
                target="_blank"
                href="/privacy-policy"
                className="underline text-grey-100">
                ViitorCloud Privacy Notice.
              </Link>
            </Typography>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default NewsLetter;
