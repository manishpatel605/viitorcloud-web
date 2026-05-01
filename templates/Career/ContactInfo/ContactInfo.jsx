import { Animation } from "@/components";
import MailIcon from "@/icons/MailIcon";
import WhatsappIcon from "@/icons/WhatsappIcon";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";
import React from "react";

async function ContactInfo() {
  const data = await getData();
  const { body } = data;
  const { information } = body?.lookingFor ?? {};
  return (
    <Section
      size="verySmall"
      className="text-center overflow-hidden bg-[linear-gradient(110deg,rgba(58,119,238,0.10)_0%,rgba(103,40,245,0.10)_32.73%,rgba(12,179,183,0.10)_64.29%,rgba(0,235,210,0.10)_100%)] border-t border-grey-100">
      <div className="container">
        <Animation
          data-aos="fade-up"
          data-aos-duration="500"
          className="text-black-900 flex flex-wrap items-center justify-center">
          <Typography size={22}>{information?.mailInfo} &nbsp;</Typography>
          <MailIcon className="mr-2 my-2 md:my-0" />
          <Link href={`mailto:${information?.mailId}`} className="underline">
            <Typography size={22}>{information?.mailId}</Typography>
          </Link>{" "}
          &nbsp;
          <Typography size={22} className="text-black-900">
            or {information?.whatsappInfo}
          </Typography>
          <WhatsappIcon className="mx-2" />
          <Link
            target="_blank"
            href={`https://api.whatsapp.com/send?phone=${information?.whatsappNumber}`}
            className="underline">
            <Typography size={22}>{information?.whatsappNumber}</Typography>
          </Link>
        </Animation>
      </div>
    </Section>
  );
}
export default ContactInfo;
