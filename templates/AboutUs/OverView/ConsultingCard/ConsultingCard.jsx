import { Animation } from "@/components";
import { ArrowRight } from "@/icons";
import { Button, Typography } from "@/packages/core";
import Link from "next/link";

function ConsultingCard({ details }) {
  const { title, description, buttonText, path } = details;
  return (
    <Animation data-aos="fade-up" data-aos-duration="500" className="h-full">
      <div className="p-8 bg-violet-700 h-full flex flex-col rounded-[8px]">
        {title && (
          <Typography size={30} className="mb-4 text-black-900 xl:mb-6">
            {title}
          </Typography>
        )}
        {description && (
          <Typography
            size={20}
            className="mb-4 text-black-700 xl:leading-30 xl:mb-10 md:mb-6 line-clamp-5">
            {description}
          </Typography>
        )}
        {buttonText && (
          <Link href={path} passHref className="mt-auto">
            <Button
              label={buttonText}
              intent="whiteFill"
              size="medium2"
              className="justify-center text-center md:w-full"
              endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
            />
          </Link>
        )}
      </div>
    </Animation>
  );
}

export default ConsultingCard;
