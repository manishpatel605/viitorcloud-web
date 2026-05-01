"use client";
import Popup from "@/components/Popup";
import { Close, CrossRightArrow } from "@/icons";
import { Button, IconButton, Typography } from "@/packages/core";
import { useState } from "react";
import Form from "./Form";

export default function ContactForm({ formData, button }) {
  const [showModal, setShowModal] = useState(false);
  const { title, description } = formData ?? {};
  return (
    <div>
      {button && (
        <div className="flex justify-center mt-5 lg:mt-14">
          <Button
            label={button}
            size="medium"
            className="m-auto"
            onClick={() => setShowModal(true)}
            endIcon={<CrossRightArrow className="w-5" />}
            type="button"
          />
        </div>
      )}
      <Popup
        showModal={showModal}
        setShowModal={setShowModal}
        width="w-[1020px]"
        height="h-[80dvh]"
        bgColor="bg-black-800"
      >
        <div className="py-5 md:py-10 px-5 md:px-20 h-full relative overflow-auto modal-scrollbar">
          <div className="flex items-center justify-between ">
            {title && (
              <Typography size={54} className="font-light">
                {title}
              </Typography>
            )}
          </div>
          {description && (
            <Typography size={20} className="font-light mt-4 mb-6">
              {description}
            </Typography>
          )}
          <Form />
        </div>
        <div className="absolute -top-5 -right-5 flex items-center justify-end">
          <IconButton
            className="w-fit rounded-full mt-auto border-0 py-4 bg-verdigris-900"
            size="small"
            onClick={() => setShowModal(false)}
            icon={<Close className="xl:w-[26px] w-5" pathFill="white" />}
          ></IconButton>
        </div>
      </Popup>
    </div>
  );
}
