import ContactModal from "@/components/FooterText/ContactModal";
import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";

export default async function Details() {
  const data = await getData();
  const { body } = data;
  const {
    title,
    description,
    category,
    date,
    pdfarea: { pdf, pdfName, pdfSize },
    detailsArea,
  } = body?.hero ?? {};
  return (
    <>
      <div className="py-4 bg-gradient-to-r from-indigo-700 to-crayola-700">
        <div className="container">
          <div className="items-center justify-between md:flex">
            <div className="flex items-center justify-between mb-4 gap-x-3 md:mb-0">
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
            <ContactModal button="Download" intent="primaryFill" />
          </div>
        </div>
      </div>
      <Section>
        <div className="container">
          {detailsArea?.map(({ detailTitle, detailPoints }, index) => (
            <>
              {detailTitle && (
                <Typography key={index} size={30} className="mb-4">
                  {detailTitle}
                </Typography>
              )}
              {Boolean(detailPoints?.length) && (
                <ul>
                  {detailPoints?.map((listItems, index) => (
                    <li key={index}>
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
