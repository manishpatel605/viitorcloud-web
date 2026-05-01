import { Typography } from "@/packages/core";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function Maintenance() {
  return (
    <div className="fixed w-full h-screen z-[1000] bg-white">
      <div className="flex flex-col items-center justify-center h-full custom-background-gradient">
        <div className="container ">
          <div className="mx-auto mb-10 w-fit">
            <Image
              src="/images/exclamation-mark.svg"
              width={80}
              height={80}
              alt="exclamation"
            />
          </div>
          <Typography
            className="mb-1 font-semibold text-center gradient-text"
            size={54}>
            We&apos;re under maintenance
          </Typography>
          <Typography
            className="mb-8 font-semibold text-center text-black-900"
            size={30}>
            Making things even better!
          </Typography>
          <Typography className="text-center text-black-600" size={20}>
            Thanks for your patience! We&apos;ll be back soon with a faster,
            smoother website.
          </Typography>
          <div className="bg-white rounded-[12px] py-4 px-5 mt-15 md:flex md:flex-nowrap w-fit mx-auto">
            <Typography className="text-black-700" size={20}>
              Quick Connect
            </Typography>
            <Link
              href=" https://wa.me/918780205625"
              target="_blank"
              className="flex items-center w-full my-3 md:w-fit md:inline-flex md:ml-5 md:my-0">
              <div className="mr-3">
                <Image
                  src="/images/whats-up.svg"
                  width={28}
                  height={28}
                  alt="exclamation"
                />
              </div>
              <Typography size={18}>+91-878-0205625</Typography>
            </Link>
            <Link
              href="skype:vc.vishal?call"
              target="_blank"
              className="flex items-center w-full my-3 md:w-fit md:inline-flex md:ml-5 md:my-0">
              <div className="mr-3">
                <Image
                  src="/images/skype.svg"
                  width={28}
                  height={28}
                  alt="exclamation"
                />
              </div>
              <Typography size={18}>ViitorCloud</Typography>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Maintenance;
