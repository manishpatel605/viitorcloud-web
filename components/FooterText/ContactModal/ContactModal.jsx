"use client";
import Popup from "@/components/Popup";
import { Close } from "@/icons";
import { Button, IconButton, Typography } from "@/packages/core";
import { useState } from "react";
import Form from "../Form";

export default function ContactModal({
  button = "Contact us",
  intent = "primaryFillWhite",
  endIcon,
  className = "",
  buttonWrapperClass = "",
  size = "medium2",
  iconClass = "",
  showModal,
  setShowModal,
  children,
  title = "Connect with ViitorCloud",
  childrenClass = "",
  smallTitle = "",
  smallDescription = "",
  onToggleMenu = () => {},
}) {
  const [showModalLocal, setShowModalLocal] = useState(false);
  const modalState = showModal !== undefined ? showModal : showModalLocal;
  const setModalState =
    showModal !== undefined ? setShowModal : setShowModalLocal;

  return (
    <>
      {children ? (
        <div onClick={() => setModalState(true)} className={childrenClass}>
          {children}
        </div>
      ) : (
        <div className={buttonWrapperClass}>
          <Button
            intent={intent}
            label={button}
            iconClass={iconClass}
            size={size}
            onClick={() => setModalState(true)}
            className={className}
            endIcon={endIcon}
          />
        </div>
      )}

      <Popup
        showModal={modalState}
        setShowModal={setModalState}
        width="w-[1020px]"
        height="h-[65dvh] max-h-[800px]"
        bgColor="bg-black-800"
      >
        <div className="relative h-full px-5 py-5 overflow-auto md:py-10 md:px-20 modal-scrollbar">
          {title && (
            <div className="flex items-center justify-between mb-6">
              <Typography size={54} className="font-light">
                {title}
              </Typography>
            </div>
          )}
          {smallTitle && (
            <div className="flex items-center justify-between mb-2">
              <Typography size={30} className="font-light">
                {smallTitle}
              </Typography>
            </div>
          )}
          {smallDescription && (
            <div className="flex items-center justify-between mb-6">
              <Typography size={16} className="font-light">
                {smallDescription}
              </Typography>
            </div>
          )}

          <Form setModalState={setModalState} onToggleMenu={onToggleMenu} />
        </div>
        <div className="absolute flex items-center justify-end -top-5 -right-5">
          <IconButton
            className="rounded-full mt-auto border-0 !p-0 flex items-center justify-center w-[50px] h-[50px] text-white bg-verdigris-900 hover:bg-white hover:text-verdigris-900"
            size="small"
            onClick={() => setModalState(false)}
            icon={<Close className="xl:w-[26px] w-5" />}
          ></IconButton>
        </div>
      </Popup>
    </>
  );
}
