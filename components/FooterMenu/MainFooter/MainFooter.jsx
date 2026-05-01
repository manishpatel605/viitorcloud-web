import { Fragment } from "react";
import PagesLink from "./PagesLink";
function MainFooter({ footerPagesLink, hideFooterText = false }) {
  return (
    <div className="bg-black-800 pt-10 text-white">
      <div className="container">
        <div className="border-b border-black-700 pb-5">
          <div className="flex justify-start gap-x-0 md:gap-x-14 lg:gap-x-1 xl:gap-x-0 lg:justify-between flex-wrap">
            {footerPagesLink?.map((pages, index) => {
              return (
                <Fragment key={index}>
                  <div className="w-auto md:w-3/12 lg:w-1/6 xl:w-1/5 mr-4 md:mr-0">
                    <PagesLink pages={pages} />
                  </div>
                </Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainFooter;
