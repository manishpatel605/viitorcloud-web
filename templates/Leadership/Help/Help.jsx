import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";

async function Help() {
  const { body } = await getData();
  const { title, button, path } = body?.help ?? {};
  return (
    <Section className="text-center">
      <div className="container">
        {title && (
          <Typography
            size={54}
            className="text-black-900 mb-3 lg:mb-6 max-w-full md:max-w-[650px] mx-auto">
            {title}
          </Typography>
        )}
        {button && path && (
          <Link href={path} passHref>
            <Button
              label={button}
              size="medium2"
              intent="primaryFillWhite"
              className="w-full md:w-[350px] justify-center"
              endIcon={<ArrowRight />}>
              {button}
            </Button>
          </Link>
        )}
      </div>
    </Section>
  );
}

export default Help;
