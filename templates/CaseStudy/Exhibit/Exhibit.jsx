import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

async function Exhibit() {
  const data = await getData();
  const {
    body: {
      exhibit: { title, description, details },
    },
  } = data;

  return (
    <Section id="exhibit" className="overflow-hidden">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography size={30} className="mb-4 text-black-900">
              {title}
            </Typography>
          </Animation>
        )}
        {Boolean(description?.length) && (
          <div className="[&>*:last-child]:mb-0">
            {description?.map((content, index) => (
              <Animation data-aos="fade-up" key={index} data-aos-duration="500">
                <Typography size={20} className="mb-3 text-black-700 ">
                  {content}
                </Typography>
              </Animation>
            ))}
          </div>
        )}
        {Boolean(details?.length) && (
          <div>
            {details?.map((content, index) => {
              return (
                <div key={index}>
                  <div className="md:my-10 my-6 bg-grey-100 h-[1px] w-full"></div>
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-12 md:col-span-12">
                      <Animation data-aos="fade-up" data-aos-duration="500">
                        <Typography size={24} className="mb-2 text-black-900">
                          {content?.title}
                        </Typography>
                      </Animation>
                      <Animation data-aos="fade-up" data-aos-duration="500">
                        <Typography size={18} className="text-black-600">
                          {content?.description}
                        </Typography>
                      </Animation>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Section>
  );
}

export default Exhibit;
