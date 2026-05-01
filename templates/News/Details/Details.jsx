import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

export default async function Details() {
  const data = await getData();
  const { body } = data;
  const { detailsArea } = body?.hero ?? {};

  return (
    <Section className="overflow-hidden">
      <div className="container">
        {Boolean(detailsArea?.length) &&
          detailsArea?.map(({ detailTitle, detailpoints }, index) => (
            <>
              {detailTitle && (
                <Animation data-aos="fade-up" data-aos-duration="500">
                  <Typography
                    key={index}
                    size={30}
                    as="h2"
                    className="mt-5 mb-4 md:mt-15">
                    {detailTitle}
                  </Typography>
                </Animation>
              )}
              {Boolean(detailpoints?.length) && (
                <ul>
                  {detailpoints?.map(({ description, title }, index) => (
                    <li key={index}>
                      {title && (
                        <Animation data-aos="fade-up" data-aos-duration="500">
                          <Typography
                            size={20}
                            as="h3"
                            className="mb-2 font-semibold text-black-700">
                            {title}
                          </Typography>
                        </Animation>
                      )}
                      {description && (
                        <Animation data-aos="fade-up" data-aos-duration="500">
                          <Typography size={20} className="mb-5 text-black-600">
                            {description}
                          </Typography>
                        </Animation>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </>
          ))}
      </div>
    </Section>
  );
}
