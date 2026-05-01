import { Section, Typography } from "@/packages/core/";
import findIcons from "@/utils/icons";
import { getData } from "@/utils/useServer";
import Animation from "../Animation";
import HireSection from "@/templates/ManageImpactTeams/HireSection";

async function FlowChain() {
  const data = await getData();
  const { body } = data;
  const { iconList, description, certifiedTitle, hire } = body?.hero ?? {};

  return (
    <>
      <Section>
        <div className="container mx-auto">
          {certifiedTitle && (
            <Animation data-aos="fade-up" data-aos-duration="500">
              <Typography
                as="h2"
                className="text-center text-black-900 capitalize heading xl:text-h4 text-body3 mb-6"
              >
                {certifiedTitle}
              </Typography>
            </Animation>
          )}
          <div className="flex flex-wrap items-center justify-center">
            {iconList &&
              iconList?.map((icon, index) => {
                const svgIcon = findIcons(
                  icon?.icon,
                  "xl:w-[60px] xl:h-[60px] w-10 h-10"
                ); // Find the icon
                return (
                  <div
                    className="inline-flex items-center xl:px-[60px] md:px-6 px-4 md:w-auto w-1/2 flex-col my-3 md:my-0"
                    key={index}
                  >
                    <div className="flex justify-center items-center xl:h-20 xl:w-20 w-[60px] h-[60px] text-black-800">
                      {svgIcon}
                    </div>
                    <Typography
                      className="text-center text-black-800 capitalize max-w-[140px] "
                      size={18}
                    >
                      {icon?.label}
                    </Typography>
                  </div>
                );
              })}
          </div>
          {description && (
            <Typography className="mt-5 text-center text-black-900" size={20}>
              {description}
            </Typography>
          )}
        </div>
      </Section>
      {hire && <HireSection hire={hire} />}
    </>
  );
}

export default FlowChain;
