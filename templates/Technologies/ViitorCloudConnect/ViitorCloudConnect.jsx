import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowRight } from "@/icons";
import { Typography } from "@/packages/core";
import React from "react";

function ViitorCloudConnect({ card }) {
  const { title, buttonLabel, popupTitle } = card ?? {};
  return (
    <div className="flex items-center flex-wrap rounded-[8px] lg:justify-between justify-center p-4 bg-grey-100/40 mt-5 ">
      {title && (
        <Typography
          size={20}
          className="mb-1 font-bold text-center text-black-800 lg:mb-0 md:text-left">
          {title}
        </Typography>
      )}
      <ContactModal
        button={buttonLabel}
        title={popupTitle}
        intent="primaryFillWhite"
        className="w-full md:w-[350px] justify-center mt-5 ml-0"
        endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
      />
    </div>
  );
}

export default ViitorCloudConnect;
