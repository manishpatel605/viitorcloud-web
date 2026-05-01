"use client";
import Animation from "@/components/Animation";
import Popup from "@/components/Popup";
import { ArrowRight } from "@/icons";
import { Button, Typography } from "@/packages/core";
import Link from "next/link";
import { useState } from "react";

export default function FilterData({ data, handleFilterShow }) {
  const [showMoreData, setShowMoreData] = useState(9); //for default 9 items show
  const showBtn = showMoreData < data?.length; // data less  then 9 then show more button
  const showData = data?.slice(0, showMoreData); //for default 9 items
  const [showModal, setShowModal] = useState(false);

  const handleShowMore = () => {
    setShowMoreData((prevCount) => prevCount + 9); //set previous count + 9
  };

  return (
    <>
      <div className="grid grid-cols-12 md:gap-8 gap-y-3">
        {showData?.map(
          ({ skills, name, location, buttonName, applyLink }, index) => (
            <Animation
              data-aos="fade-up"
              data-aos-duration="500"
              className="col-span-12 xl:col-span-4 md:col-span-6"
              key={index}>
              <div className="rounded-[3px] bg-grey-100/40 lg:px-8 md:px-4 lg:py-10 md:py-5 p-3 h-full flex flex-col justify-between">
                <div>
                  <Typography className="text-black-900" size={16}>
                    {skills}
                  </Typography>
                  <Typography className="text-black-600" size={20}>
                    {name}
                  </Typography>
                  <Typography className="text-black-900" size={18}>
                    {location}
                  </Typography>
                </div>
                {/* <Button
                  className="bg-transparent text-verdigris-900 !px-0"
                  label={"View Job Description"}
                  size={"medium2"}
                  onClick={() => setShowModal(true)}
                /> */}

                <div className="mt-5 lg:mt-10">
                  <Link href={`mailto:${applyLink}?subject=${encodeURIComponent(name)}`} id={`apply-link-${index}`}>
                    <Button
                      label={buttonName}
                      endIcon={<ArrowRight className="w-5" />}
                      intent="label"
                      size="extraSmall"
                      className="text-indigo-900 bg-transparent xl:text-body5 text-body7 md:px-0"
                    />
                  </Link>
                </div>
              </div>
            </Animation>
          )
        )}
        {/* <Popup
          showModal={showModal}
          setShowModal={setShowModal}
          width="w-[845px]"
          height="h-[80dvh] md:h-auto"
          bgColor="bg-white">
          fshfjshf
        </Popup> */}
      </div>
      {showBtn && (
        <div className="mt-10 text-center">
          <Button
            label="Load More"
            intent="whiteFillPrimary"
            size="medium"
            onClick={handleShowMore}
          />
        </div>
      )}
    </>
  );
}
