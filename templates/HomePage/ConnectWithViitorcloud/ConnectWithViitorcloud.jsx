import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";

export default async function ConnectWithViitorcloud({
  wrapperClass = "bg-turquoise-700/40",
}) {
  const data = await getData();
  const { body } = data;
  const { title, path, button } = body?.connectWithViitorcloud ?? {};
  return (
    <Section className={`${wrapperClass}`}>
      <div className="container mx-auto text-center">
        {title && (
          <Typography size={30} className="text-center text-black-900 md:mx-5">
            {title
              ? title
              : "Turn your toughest industry challenges into tangible results — speak with our expert."}
          </Typography>
        )}
        {button && (
          <div className="pt-5 text-center">
            <Link href={path} passHref>
              <Button
                intent="primaryFillWhite"
                label={button}
                size="medium2"
                className="w-full md:w-[350px] justify-center"
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
              >
                {button}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </Section>
  );
}
