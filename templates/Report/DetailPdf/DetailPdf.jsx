import { CrossRightArrow } from "@/icons";
import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import ContactModal from "../ContactModal";

export default async function DetailPdf() {
  const data = await getData();
  const { body } = data;
  const {
    pdfarea: { pdf, pdfName, pdfSize, button },
    detailsArea,
  } = body?.hero ?? {};
  return (
    <>
      <div className="py-4 bg-gradient-to-r from-indigo-700 to-crayola-700">
        <div className="container">
          <div className="flex items-start justify-between md:items-center">
            <div className="flex items-center mb-4 gap-x-3 md:mb-0">
              {pdf && (
                <Image
                  src={getImageSrc(pdf)}
                  width={48}
                  height={48}
                  alt="pdf-image"
                />
              )}
              {(pdfName || pdfSize) && (
                <div>
                  {pdfName && (
                    <Typography size={20} className="mb-0">
                      {pdfName}
                    </Typography>
                  )}
                  {pdfSize && (
                    <Typography size={18} className="mb-0 text-grey-500">
                      {pdfSize}
                    </Typography>
                  )}
                </div>
              )}
            </div>
            <ContactModal
              intent="primaryFill"
              iconClass="!ml-1"
              size="normal"
              endIcon={<CrossRightArrow className="w-5" />}
              button={button}
              buttonWrapperClass="ml-auto my-3"
            />
          </div>
        </div>
      </div>
      <Section>
        <div className="container">
          {detailsArea?.map(({ detailTitle, detailPoints }) => (
            <>
              {detailTitle && (
                <Typography
                  key={detailTitle}
                  size={30}
                  className="mt-5 mb-4 md:mt-15 first:mt-0">
                  {detailTitle}
                </Typography>
              )}
              {Boolean(detailPoints?.length) && (
                <ul>
                  {detailPoints?.map((listItems) => (
                    <li key={listItems}>
                      <Typography size={20} className="mb-5">
                        {listItems}
                      </Typography>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ))}
        </div>
      </Section>
    </>
  );
}
