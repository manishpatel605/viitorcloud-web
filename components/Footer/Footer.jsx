import { footerData } from "@/data/common/footer";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import findIcons from "@/utils/icons";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import MainFooter from "./MainFooter";
import ScrollToTop from "./ScrollToTop/ScrollToTop";
import WhatsappIcon from "@/icons/WhatsappIcon";
import WhatsAppSection from "./WhatsAppSection";

function Footer() {
  const {
    bottomFooterTitle,
    socialLink,
    pages,
    polices,
    logos,
    footerPagesLink,
    bottomFooter,
  } = footerData;
  return (
    <footer>
      <ScrollToTop />
      {/* <WhatsAppSection /> */}
      <MainFooter footerPagesLink={footerPagesLink} socialLink={socialLink} />
      <div className="py-5 text-white xl:pt-4 xl:pb-4 md:py-4 bg-black-800">
        <div className="container">
          {bottomFooterTitle && (
            <Typography size={22} className="mb-5 font-light text-white">
              {bottomFooterTitle}
            </Typography>
          )}
          <div className="flex flex-wrap items-center justify-between mb-5 text-center">
            <div className="inline-flex flex-col flex-wrap text-center">
              <div className="inline-flex flex-wrap items-center w-full xl:w-auto md:pb-0">
                {Boolean(pages?.length) &&
                  pages?.map((link, index) => {
                    return (
                      <React.Fragment key={index}>
                        <a
                          aria-label={link?.label}
                          href={link?.link}
                          className="my-0.5 mr-4 md:my-0 text-grey-500 hover:text-white text-body7">
                          {link?.name}
                        </a>
                        {pages && index !== pages.length - 1 && (
                          <span className="pr-3 text-grey-500">|</span>
                        )}
                      </React.Fragment>
                    );
                  })}
              </div>
              <div className="inline-flex flex-wrap items-center w-full mt-3 xl:w-auto md:pb-0">
                {Boolean(polices?.length) &&
                  polices?.map((link, index) => {
                    return (
                      <React.Fragment key={index}>
                        <Link
                          href={link?.link}
                          aria-label={link?.label}
                          className="mr-4 text-grey-500 hover:text-white text-body7">
                          {link?.name}
                        </Link>
                        {polices && index !== polices.length - 1 && (
                          <span className="pr-3 text-grey-500">|</span>
                        )}
                      </React.Fragment>
                    );
                  })}
              </div>
            </div>
            <div className="inline-flex mt-2 md:mt-3 lg:mt-0">
              {Boolean(socialLink?.length) &&
                socialLink.map((item, index) => {
                  const svgIcon = findIcons(item?.icon);
                  return (
                    <Link
                      href={item?.link}
                      key={index}
                      passHref
                      target="_blank"
                      aria-label={item.label}
                      className="inline-flex items-center justify-center w-8 h-8 mt-2 mr-3 rounded xl:my-0 bg-black-700 hover:bg-verdigris-900">
                      {svgIcon}
                    </Link>
                  );
                })}
            </div>
          </div>
          <div className="pt-4 mb-3 border-t border-black-700">
            <div className="grid grid-cols-12">
              <div className="col-span-12 lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between">
                  <Typography size={14} className="text-grey-500 ">
                    {bottomFooter?.title}
                    {bottomFooter?.linkName && bottomFooter?.link && (
                      <Link href={bottomFooter?.link} passHref>
                        <Typography
                          as="span"
                          size={14}
                          className="underline text-verdigris-900">
                          {bottomFooter?.linkName}
                        </Typography>
                      </Link>
                    )}
                    {bottomFooter?.title2}
                  </Typography>
                </div>
              </div>
              <div className="col-span-12 lg:col-span-6">
                <div className="flex items-center justify-start mt-3 gap-x-2 lg:justify-end xl:mt-0">
                  {Boolean(logos?.length) &&
                    logos.map(
                      ({ img, alt }, index) =>
                        img && (
                          <div key={index} className="relative inline-flex ">
                            <Image
                              loading="lazy"
                              src={getImageSrc(img)}
                              alt={alt}
                              width={50}
                              height={24}
                              className="w-auto min-h-[24px]"
                            />
                          </div>
                        )
                    )}
                </div>
                {bottomFooter.name && (
                  <div className="flex items-center justify-start w-full mt-3 lg:justify-end">
                    <Typography size={14} className="text-grey-500 ">
                      © {new Date().getFullYear()} {bottomFooter.name}
                    </Typography>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-4">
        <div className="h-1 bg-indigo-900"></div>
        <div className="h-1 bg-crayola-900"></div>
        <div className="h-1 bg-verdigris-900"></div>
        <div className="h-1 bg-indigo-800"></div>
      </div>
    </footer>
  );
}

export default Footer;
