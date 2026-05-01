import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";
import React, { Fragment } from "react";

async function SitemapPageLinks() {
  const data = await getData();
  const { body } = data;
  const {
    pageLinks: { linksContent },
  } = body;
  return (
    <Section>
      <div className="container">
        <div className="grid grid-cols-12">
          {linksContent?.map(({ name, pagesLink }, index) => {
            return (
              <Fragment key={index}>
                <div className="col-span-6 md:col-span-4 lg:col-span-3">
                  <div className="inline-flex flex-col w-auto mb-3 md:mb-10 md:flex md:w-full">
                    <Typography
                      size={30}
                      className="mb-2 text-black-900 lg:mb-4 ">
                      {name}
                    </Typography>
                    <div className="flex flex-col break-words">
                      {pagesLink?.map((link, index) => {
                        return (
                          <Link
                            href={`${link?.path}`}
                            legacyBehavior
                            key={link?.name}>
                            <a
                              className="mb-2 underline break-words cursor-pointer text-crayola-900 max-w-fit xl:inline-flex w-max text-body8 md:text-body6 xl:leading-40 hover:text-black-900"
                              target={
                                link?.path?.includes([
                                  "https://viitorcloud.com/",
                                ])
                                  ? "_self"
                                  : "_blank"
                              }>
                              {link.name}
                            </a>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
export default SitemapPageLinks;
