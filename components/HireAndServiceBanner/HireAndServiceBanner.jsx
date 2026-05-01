import { Video } from "@/components";
import { Button, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import { scrollToContact } from "../../utils";

async function HireAndServiceBanner() {
  const { body } = await getData();
  const {
    headingTop,
    headingBottom,
    title,
    countsBlock,
    buttonText = "Get Free Quotes",
    headingOfficialLaravelPartner,
  } = body?.hero ?? {};

  return (
    <div className="xl:h-[calc(100vh_-_80px)] xl:min-h-[600px] md:min-h-[600px] md:h-[600px] min-h-[350px] h-[350px] flex items-center relative justify-center">
      <div className="videoWrapper absolute top-0 left-0 xl:h-[calc(100vh_-_80px)] w-full z-[-1]  xl:min-h-[600px] md:min-h-[600px] md:h-[600px]  min-h-[350px] h-[350px]">
        <Video />
      </div>
      <div className="container">
        <div className="text-center">
          {headingOfficialLaravelPartner && (
            <div className="inline-block mb-4">
              <Typography 
                className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-lg border-2 border-red-700 hover:bg-red-700 transition-colors duration-300" 
                size={22}
              >
                {headingOfficialLaravelPartner}
              </Typography>
            </div>
          )}
          {headingTop && (
            <Typography className="text-white " size={22}>
              {headingTop}
            </Typography>
          )}
          {title && (
            <Typography
              as="h2"
              className="mt-3 mb-3 text-white xl:mt-5 md:mt-4 xl:mb-6 md:mb-4 text-capitalize"
              size={80}
            >
              {title?.first} {title?.second}
            </Typography>
          )}
          {headingBottom && (
            <Typography className="text-white" size={20}>
              {headingBottom}
            </Typography>
          )}
          <div className="mt-6 xl:mt-10">
            <Button
              onClick={scrollToContact}
              intent="primaryFillWhite"
              label={buttonText}
            />
          </div>
          <div className="absolute left-0 w-full text-center bottom-5">
            {Boolean(countsBlock?.length) && (
              <div className="justify-center hidden gap-8 mt-10 md:flex ">
                {countsBlock?.map((item) => {
                  return (
                    <div
                      className="bg-black-800 rounded-[8px] min-h-[150x] min-w-[180px] p-4 text-center"
                      key={item.label}
                    >
                      <Typography
                        className="font-bold text-verdigris-900"
                        size={40}
                      >
                        {item.value}
                        {item.sign}
                      </Typography>
                      <Typography className="mt-2 text-center text-white ">
                        {item.label}
                      </Typography>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default HireAndServiceBanner;
