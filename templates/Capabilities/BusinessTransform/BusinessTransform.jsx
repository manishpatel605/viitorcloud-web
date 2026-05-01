import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowRight } from "@/icons";
import { Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

export default async function BusinessTransform() {
  const data = await getData();
  const { body } = data;
  const { content, popupTitle } = body?.businessTransform ?? {};
  return (
    <div className="py-10 xl:py-15 bg-turquoise-700">
      <div className="container">
        <div className="flex-col gap-4 justify-center items-center md:flex">
          <Typography size={30} className="text-center text-black-900 md:mx-5">
            {content
              ? content
              : "Start your transformation journey with expert-led AI solutions designed for your industry."}
          </Typography>
          <ContactModal
            title={popupTitle}
            button={popupTitle ?? "Contact us"}
            intent="primaryFillWhite"
            className="w-full md:w-[350px] justify-center mt-5 ml-0 md:mx-5"
            endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
          />
        </div>
      </div>
    </div>
  );
}
