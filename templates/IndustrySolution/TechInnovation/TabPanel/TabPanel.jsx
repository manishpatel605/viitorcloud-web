import { ArrowRight, CrossRightArrow } from "@/icons";
import { Button, Typography } from "@/packages/core";
import Link from "next/link";
import React from "react";

function TabPanel({ tabData }) {
  const {
    title,
    descriptionBlock: { description, buttonLabel, path },
  } = tabData;
  return (
    <div className="px-5 py-2 md:p-0">
      {title && (
        <Typography
          className="font-light xl:mb-10 md:mb-8 mb-6"
          as="h2"
          size={54}
        >
          {title}
        </Typography>
      )}
      {description && <Typography size={20}>{description}</Typography>}
      {buttonLabel && (
        <Link href={path} passHref>
          <Button
            label={buttonLabel}
            className="w-fit lg:mt-10 mt-4"
            intent="primaryFill"
            size="medium"
            endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
          />
        </Link>
      )}
    </div>
  );
}

export default TabPanel;
