"use client";
import { useVisible } from "@/context/VisibleContext";
import {
  company,
  industrySolutionsPageData,
  servicePageData,
} from "@/data/common/PageData";
import { navbarData } from "@/data/common/header";
import { useResponsive, useStickyScroll } from "@/hooks";
import { ArrowBottom, ArrowBottomGrey, Close, Contact, Menu } from "@/icons";
import { Button, NavbarLink, Typography } from "@/packages/core";
import Logo from "@/public/images/viitorcloud.svg";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ContactModal from "../FooterText/ContactModal";
import Submenu from "./Submenu";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [subMenuOpen, setSubmenuOpen] = useState(null);
  const { isMobile, isTablet } = useResponsive();
  const [isScrolled, setIsScrolled] = useState(false);
  const subMenuRef = useRef(null);
  const { visible, setVisible } = useVisible();

  useEffect(() => {
    if (window.scrollY > 50) {
      setIsScrolled(true);
    }
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const scrollThreshold = 50;

      setIsScrolled(scrollPosition > scrollThreshold);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const onToggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  const onNavbarLinkClick = () => {
    setIsMenuOpen(false);
    setSubmenuOpen(false);
    document.body.classList.remove("overflow-hidden");
  };
  const { navLinks, subMenu } = navbarData;
  const isNavbarReached = useStickyScroll("service-main-banner");

  const pathname = usePathname();
  const isActive = ({ name }) => {
    switch (name) {
      case "Home":
        return pathname === "/";
      case "Technologies":
        return (
          pathname.includes("/hire/") ||
          pathname.includes("/hire-") ||
          pathname.includes("/outsource-")
        );
      case "Capabilities":
        if (pathname.includes("/capabilities")) {
          return true;
        }
        return servicePageData.includes(
          pathname.replace("/services/", "").replace("/", "")
        );
      case "Industries":
        if (pathname === "/industries") {
          return true;
        }
        return industrySolutionsPageData.includes(
          pathname.replace("/industries/", "").replace("/", "")
        );
      case "Insights":
        if (pathname === "/insights") {
          return true;
        }
        return false;
      case "Success Stories":
        if (pathname === "/success-stories") {
          return true;
        }
        return false;

      case "Company":
        if (company.some((path) => pathname.includes(path))) {
          return true;
        }
        return false;
      default:
        return false;
    }
  };

  useEffect(() => {
    const currentDate = new Date();
    const startDate = new Date("2025-02-28"); // March 1, 2025
    const endDate = new Date("2025-03-09"); //March 9, 2025

    if (currentDate >= startDate && currentDate <= endDate) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, []);
  return (
    <div className="container flex justify-center items-center mx-auto w-full">
      {visible ? (
        <>
          <div className="h-[50px] flex bg-verdigris-900 fixed group text-white z-[99] w-full top-[0px] md:hidden items-center justify-center ">
            <Typography size={12} className="break-all leading-18">
              Meet ViitorCloud at Laracon India | Gandhinagar, Gujarat | March
              8-9, 2025{" "}
              <Link
                href={
                  "https://outlook.office.com/bookwithme/user/6dfb2f01a1954fce94c34048ef728a52%40viitor.cloud?anonymous"
                }
                passHref
                className="inline px-2 text-body9 leading-18 break-normal rounded-[8px] bg-white text-black-900 group-hover:text-indigo-900"
              >
                Schedule a Meeting
              </Link>
            </Typography>
          </div>
          <div className="hidden  h-[50px] bg-verdigris-900 fixed text-white z-[99] w-full top-[0px] md:flex items-center justify-center">
            <Typography size={18} className="px-2 w-auto text-white">
              Meet ViitorCloud at Laracon India | Gandhinagar, Gujarat | March
              8-9, 2025
            </Typography>
            <Link
              href={
                "https://outlook.office.com/bookwithme/user/6dfb2f01a1954fce94c34048ef728a52%40viitor.cloud?anonymous"
              }
              passHref
              target="_blank"
              className="ml-1 group"
            >
              <Typography
                size={14}
                className="break-normal w-auto px-2 py-1 rounded-[8px] bg-white text-black-900 group-hover:text-indigo-900"
              >
                Schedule a Meeting
              </Typography>
            </Link>
          </div>
        </>
      ) : null}
      <nav
        className={`fixed group text-white z-[99] w-full ${
          visible ? "top-[50px]" : "top-[0px]"
        } hover:xl:bg-white hover:xl:border-b  hover:xl:border-grey-100 ${
          isScrolled ? "bg-white border-b border-grey-100" : "bg-transparent"
        } ${isMenuOpen ? "bg-white" : ""}
      ${subMenuOpen ? "xl:bg-white" : ""}`}
        id="mainHeader"
      >
        <div className="container px-4 mx-auto">
          <div className="flex relative justify-between items-center xl:justify-start">
            <div className="flex absolute right-0 z-50 items-center h-full xl:hidden">
              <div className="mr-5">
                <Link href="https://wa.me/918488964723" target="_blank">
                  <Image
                    src={getImageSrc("/media/images/WhatsApp-Ionc.svg")}
                    alt="whatsapp"
                    width={24}
                    height={24}
                  />
                </Link>
              </div>
              <div className="mr-5">
                <Link href={`tel:+918488964723`}>
                  <Contact />
                </Link>
              </div>
              <button
                tabIndex={0}
                className="text-white"
                onClick={onToggleMenu}
                aria-label="open menu"
              >
                {!isMenuOpen ? (
                  <Menu
                    className="text-grey-500 dark:text-white"
                    pathFill={isScrolled ? "#6728F5" : "#ffffff"}
                  />
                ) : (
                  <Close className="text-indigo-900" />
                )}
              </button>
            </div>
            <div className="order-1 xl:order-1">
              <Link href="/" legacyBehavior>
                <a className="xl:w-[209px] xl:h-[38px]  w-[130px] h-[34px] block my-2 md:my-4">
                  <Image
                    src={Logo}
                    width={209}
                    height={38}
                    alt="logo"
                    style={{ width: "100%", height: "100%" }}
                  />
                </a>
              </Link>
            </div>
            <div className="order-1 xl:order-2 xl:ml-auto">
              {isMenuOpen && (
                <div
                  onClick={onToggleMenu}
                  className={`fixed left-0 w-full h-screen content-[' '] xl:hidden  bg-black-50/40 z-20 ${
                    isMenuOpen ? "translate-y-0" : "-translate-y-[100%]"
                  }`}
                ></div>
              )}
              <div
                className={` fixed xl:relative  xl:translate-x-none
               left-0 xl:top-0 top-[50px] md:top-[66px] max-h-[100vh-66px] xl:max-h-none overflow-y-auto xl:overflow-y-visible w-full xl:w-auto z-50 xl:bg-transparent duration-300 bg-black-800 transition-all
              ${
                isMenuOpen
                  ? "h-screen opacity-100"
                  : "h-0 opacity-0 xl:opacity-100 xl:h-auto"
              }`}
              >
                <div
                  className={` xl:flex [&>*:last-child]:mr-0  sm:py-8 py-4 xl:p-0`}
                >
                  {Boolean(navLinks?.length) &&
                    navLinks.map((item, index) => {
                      return (
                        <React.Fragment key={index}>
                          <div className="xl:inline-flex xl:w-max">
                            <div
                              className={`w-full transition-all duration-300 cursor-pointer xl:text-body6 xl:px-0 xl:hover:bg-transparent xl:hover:opacity-80 focus:text-indigo-800 hover:opacity-100`}
                            >
                              <div className="container flex justify-between items-center">
                                <NavbarLink
                                  path={item?.path}
                                  label={item?.name}
                                  className={`xl:py-[28px] py-2 xl:px-2 ${
                                    isScrolled || subMenuOpen
                                      ? "text-white xl:text-black-600 hover:!text-indigo-900"
                                      : "text-white hover:text-indigo-800 xl:group-hover:text-black-600"
                                  } ${
                                    isActive(item)
                                      ? isScrolled || subMenuOpen
                                        ? "text-indigo-900 xl:text-indigo-900 xl:group-hover:text-indigo-600 xl:bg-transparent w-full text-body6"
                                        : "text-indigo-800 xl:text-indigo-800 xl:group-hover:text-indigo-600 xl:bg-transparent w-full text-body6"
                                      : ""
                                  } 
                                
                                
                                `}
                                  size="small"
                                  onClick={onNavbarLinkClick}
                                  onMouseEnter={(event) => {
                                    setSubmenuOpen(item.name);
                                  }}
                                  onMouseLeave={() => {
                                    setSubmenuOpen(null);
                                  }}
                                  icon={
                                    <ArrowBottomGrey className="hidden xl:block" />
                                  }
                                >
                                  {subMenuRef.current &&
                                    createPortal(
                                      <>
                                        {item.name === subMenuOpen &&
                                          item.name !== "Home" && (
                                            <Submenu
                                              item={item}
                                              setSubmenuOpen={setSubmenuOpen}
                                              isVisibleStripe={visible}
                                              onNavbarLinkClick={
                                                onNavbarLinkClick
                                              }
                                            />
                                          )}
                                      </>,
                                      subMenuRef.current
                                    )}
                                </NavbarLink>
                                {item?.subMenu && (
                                  <div className="pl-4 border-l border-l-grey-500/20 xl:pl-0">
                                    <ArrowBottom
                                      className={`${
                                        item.name === subMenuOpen
                                          ? "rotate-180"
                                          : "rotate-0 translate-x-1/12"
                                      } xl:hidden w-6 h-6 transition-all`}
                                      onClick={() =>
                                        setSubmenuOpen((subMenuOpen) =>
                                          subMenuOpen === item.name
                                            ? false
                                            : item.name
                                        )
                                      }
                                    />
                                  </div>
                                )}
                              </div>
                            </div>
                            <div
                              ref={subMenuRef}
                              className="hidden xl:block"
                            ></div>
                            {item.name === subMenuOpen &&
                              item.name !== "Home" && (
                                <div className="xl:hidden">
                                  <Submenu
                                    item={item}
                                    setSubmenuOpen={setSubmenuOpen}
                                    onNavbarLinkClick={onNavbarLinkClick}
                                    isVisibleStripe={visible}
                                  />
                                </div>
                              )}
                          </div>
                        </React.Fragment>
                      );
                    })}
                  {/* <div className="hidden xl:inline-flex xl:w-max">
                  <ContactModal
                    button="Contact Us"
                    intent="label"
                    className={`w-full text-body7 cursor-pointer xl:hover:bg-transparent xl:hover:opacity-80 focus:text-indigo-800 
                             hover:opacity-100 xl:py-[28px] py-2 xl:px-3 ${
                               isScrolled || subMenuOpen
                                 ? "text-white xl:text-black-600 hover:!text-indigo-900"
                                 : "text-white hover:text-indigo-800 xl:group-hover:text-black-600"
                             } `}
                  />
                </div> */}
                  <div className="justify-center items-center mt-5 ml-3 md:mt-0 xl:ml-3 md:ml-8 xl:inline-flex xl:w-max">
                    <ContactModal
                      button="Contact Us"
                      intent="label"
                      title=""
                      smallTitle="Have a query, an idea, or just want to connect? We’re all ears!"
                      smallDescription="Fill out this form to drop us an email, and we will reach out to shape something extraordinary. "
                      onToggleMenu={onToggleMenu}
                    >
                      <Button
                        intent="primaryFillWhite"
                        size="normal"
                        className="font-semibold md:font-normal"
                        label="Let's Connect"
                      />
                    </ContactModal>
                    <div className="hidden ml-5 xl:flex">
                      <Link href="https://wa.me/918488964723" target="_blank">
                        <Image
                          src={getImageSrc("/media/images/WhatsApp-Ionc.svg")}
                          alt="whatsapp"
                          width={24}
                          height={24}
                        />
                      </Link>
                    </div>

                    {/* <div className="">
                    <Link href={"/"} passHref>
                      <Button
                        intent="primaryFillWhite"
                        size="normal"
                        label="Request a Session"
                      />
                    </Link>
                  </div> */}
                  </div>
                </div>
              </div>
            </div>
            <div className="inline-flex order-3" />
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
