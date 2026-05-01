"use client";
import { getImageSrc } from "@/utils";
import Image from "next/image";

function Card({ children, className, img, imgAlt, imgWrapperClass, onClick }) {
  return (
    <div className={`${className} overflow-hidden`} onClick={onClick}>
      {img && (
        <div className={`${imgWrapperClass} relative overflow-hidden`}>
          <Image
            src={getImageSrc(img)}
            unoptimized
            alt={imgAlt}
            fill
            className="object-cover transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
            sizes="100%"
          />
        </div>
      )}
      {children}
    </div>
  );
}

export default Card;
