import { ArrowTop, ViitorcloudText } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";

export default async function DownloadReport({ id }) {
  const { body } = await getData();
  const { content, link } = body?.downloadReport ?? {};
  return (
    <Section className="bg-violet-700/20" id={id} size="verySmall">
      <div className="container">
        <div className="py-6 px-10 lg:flex items-center justify-between  bg-gradient-op-1 rounded-[3px]">
          <div className="inline-flex flex-col items-center w-full text-center md:w-auto md:flex-row md:text-left ">
            <ViitorcloudText className="text-verdigris-900 " />
            {content && (
              <Typography
                size={18}
                className="pt-4 text-white md:pl-10 md:pt-0">
                {content}
              </Typography>
            )}
          </div>
          {link && (
            <div className="pt-3 text-center min-w-fit lg:pt-0">
              <Link legacyBehavior href="/">
                <Button
                  label={link}
                  intent="label"
                  className="pl-0 bg-transparent text-black-900"
                  endIcon={
                    <ArrowTop className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                  }
                  type="button"
                />
              </Link>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
