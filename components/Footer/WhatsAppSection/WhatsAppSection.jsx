import { WhatsApp } from "@/icons";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";

function WhatsAppSection() {
  return (
    <Link
      href="https://wa.me/918488964723"
      target="_blank"
      className={`transition03 
      hidden
      fixed bottom-[150px] lg:bottom-40 right-5 md:right-8
      xl:flex items-center justify-center
       z-[21]
    `}>
      <Image
        src={getImageSrc("/media/images/WhatsApp-Ionc.svg")}
        alt="whatsapp"
        width={40}
        height={40}
      />
    </Link>
  );
}

export default WhatsAppSection;
