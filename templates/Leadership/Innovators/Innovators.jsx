import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";

async function Innovators() {
  const { body } = await getData();
  const { title, description, button, path } = body?.innovators ?? {};
  return (
    <Section>
      <div className="container">
        {title && (
          <Typography size={54} className="text-black-900">
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={20} className="my-3 text-black-600 lg:my-6">
            {description}
          </Typography>
        )}
        {button && path && (
          <Link href={path} passHref>
            <Button
              label={button}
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

export default Innovators;
