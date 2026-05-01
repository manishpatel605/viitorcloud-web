"use client";
import Popup from "@/components/Popup";
import { Close } from "@/icons";
import { Button, IconButton, Typography } from "@/packages/core";
import Image from "next/image";
import { useState } from "react";
import Form from "./Form";

const brands = [
  { imgPath: "/images/brands/kpmg.svg", alt: "brand-2" },
  { imgPath: "/images/brands/adnoc.svg", alt: "brand-15" },
  { imgPath: "/images/brands/nia.svg", alt: "brand-37" },
  { imgPath: "/images/brands/g20.svg", alt: "brand-18" },
  { imgPath: "/images/brands/dp-world.svg", alt: "brand-28" },
  { imgPath: "/images/brands/goi.svg", alt: "brand-36" },
  { imgPath: "/images/brands/palladium.svg", alt: "brand-33" },
  { imgPath: "/images/brands/map.svg", alt: "map" },
  { imgPath: "/images/brands/royalnavy.svg", alt: "Royal Navy" },
  { imgPath: "/images/brands/airports_aoi.svg", alt: "brand-33" },
  { imgPath: "/images/brands/dholera.svg", alt: "dholera" },
  { imgPath: "/images/brands/intas.svg", alt: "intas" },
];
export default function BusinessEmpowermentPopup({
  button = "Contact us",
  intent = "primaryFillWhite",
  endIcon,
  className = "",
  buttonWrapperClass = "",
  size = "medium2",
  iconClass = "",
  showModal,
  setShowModal,
}) {
  const [showModalLocal, setShowModalLocal] = useState(false);
  const modalState = showModal !== undefined ? showModal : showModalLocal;
  const setModalState =
    showModal !== undefined ? setShowModal : setShowModalLocal;

  return (
    <>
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
      <Popup
        showModal={modalState}
        setShowModal={setModalState}
        width="w-[1020px]"
        height="max-h-[600px]"
        bgColor="">
        <div className="relative h-full overflow-auto rounded-[8px] border border-grey-500">
          <div className="grid h-full grid-cols-12">
            <div className="hidden h-full bg-white md:block md:col-span-6">
              <div className="flex flex-col h-full p-10">
                <Typography size={22} className="mb-3 text-black-800">
                  Your business empowerment starts here!
                </Typography>
                <Typography size={16} className="text-black-600">
                  Connect with our team of experts to start working on your
                  business idea
                </Typography>
                <div className="mt-auto">
                  <Typography
                    size={16}
                    className="mt-6 mb-5 lg:mt-10 text-black-600">
                    Trusted by global enterprises
                  </Typography>
                  <div className="grid grid-cols-12 gap-4">
                    {Boolean(brands?.length) &&
                      brands.map((brand, index) => {
                        return (
                          <div
                            key={index}
                            className="col-span-4 relative lg:h-[70px] h-[40px]">
                            <Image
                              priority
                              src={brand?.imgPath}
                              alt={brand?.alt}
                              fill
                              sizes="auto"
                              className="object-contain"
                            />
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
            <div className="h-full col-span-12 md:col-span-6 bg-black-800">
              <div className="p-10">
                <Form />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-end -top-5 -right-5">
          <IconButton
            className="rounded-full mt-auto border-0 !p-0 flex items-center justify-center w-[50px] h-[50px] text-white bg-verdigris-900 hover:bg-white hover:text-verdigris-900"
            size="small"
            onClick={() => setModalState(false)}
            icon={<Close className="xl:w-[26px] w-5" />}></IconButton>
        </div>
      </Popup>
    </>
  );
}
