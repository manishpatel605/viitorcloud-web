import FooterText from "@/components/FooterText";
function MainFooter({ footerPagesLink, hideFooterText = false }) {
  return (
    <div className="pt-10 text-white bg-black-800">
      <div className="container">
        <div className="pb-5 border-b border-black-700">
          {!hideFooterText && <FooterText />}
          {/* <div className="flex flex-wrap justify-start mt-5 gap-x-0 md:gap-x-14 lg:gap-x-1 xl:gap-x-0 lg:justify-between md:pt-10">
          {footerPagesLink?.map((pages, index) => {
            return (
              <Fragment key={index}>
                <div className="w-auto mr-4 md:w-3/12 lg:w-1/6 xl:w-1/5 md:mr-0">
                  <PagesLink pages={pages} />
                </div>
              </Fragment>
            );
          })}
        </div> */}
        </div>
      </div>
    </div>
  );
}

export default MainFooter;
