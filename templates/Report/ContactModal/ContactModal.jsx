"use client";
import Popup from "@/components/Popup";
import { ArrowRight, Close, Download } from "@/icons";
import { Button, IconButton, Typography } from "@/packages/core";
import React, { useState } from "react";
import Form from "../Form";

export default function ContactModal({
  button = "",
  intent = "primaryFillWhite",
  endIcon,
  className = "",
  size = "medium2",
  iconClass = "",
}) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Button
        intent={intent}
        label={button}
        size={size}
        iconClass={iconClass}
        onClick={() => setShowModal(true)}
        className={`hidden md:flex ${className}`}
        endIcon={endIcon}
      />
      <IconButton
        intent="secondaryFill"
        icon={<Download />}
        size="small"
        className="block rounded-full w-[50px] h-[50px] md:hidden"
        onClick={() => setShowModal(true)}
      />
      <Popup
        showModal={showModal}
        setShowModal={setShowModal}
        width="w-[1190px]"
        // height="h-[80dvh]"
        bgColor="bg-black-800">
        <div className="relative h-full px-8 py-5 overflow-auto md:py-10 modal-scrollbar">
          <div className="flex items-center justify-between ">
            <Typography size={54} className="font-light">
              Get the report
            </Typography>
          </div>
          <Typography size={20} className="mt-4 mb-6 font-light">
            Fill details for the report
          </Typography>
          <Form />
        </div>
        <div className="absolute flex items-center justify-end -top-5 -right-5">
          <IconButton
            className="rounded-full mt-auto border-0 !p-0 flex items-center justify-center w-[50px] h-[50px] bg-verdigris-900"
            size="small"
            onClick={() => setShowModal(false)}
            icon={
              <Close className="xl:w-[26px] w-5" pathFill="white" />
            }></IconButton>
        </div>
      </Popup>
    </>
  );
}
