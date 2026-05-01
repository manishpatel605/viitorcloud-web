import { Animation } from "@/components";
import { Linkedin } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";
import React from "react";

async function LookingFor() {
  const data = await getData();
  const { lookingFor } = data?.body ?? {};
  return (
    <Section
      size="verySmall"
      className="text-center overflow-hidden bg-[linear-gradient(110deg,rgba(58,119,238,0.10)_0%,rgba(103,40,245,0.10)_32.73%,rgba(12,179,183,0.10)_64.29%,rgba(0,235,210,0.10)_100%)]">
      <div className="container">
        <Animation data-aos="fade-up" data-aos-duration="500">
          <Typography as="h4" size={54}>
            {lookingFor?.title}
          </Typography>
        </Animation>
        <Animation data-aos="fade-up" data-aos-duration="500">
          <Typography
            size={20}
            className="mt-10 text-black-700  mx-auto max-w-[800px]">
            {lookingFor?.content}
          </Typography>
        </Animation>
        <Animation data-aos="fade-up" data-aos-duration="500">
          <Link href={lookingFor?.btnLink} passHref target="_blank">
            <Button
              label={lookingFor?.button}
              icon={<Linkedin />}
              className="mt-6"
              intent="primaryFillWhite"
              size="medium"
            />
          </Link>
        </Animation>
      </div>
    </Section>
  );
}
export default LookingFor;
