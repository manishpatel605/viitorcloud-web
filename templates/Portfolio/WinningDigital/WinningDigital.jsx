import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import Tabs from "../Tabs";

function WinningDigital({ storyCards, title, filterTab }) {
  return (
    <Section>
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="mb-4 text-black-900 xl:mb-10 md:mb-6"
              as="h2"
              size={30}
            >
              {title}
            </Typography>
          </Animation>
        )}
        <Tabs storyCards={storyCards} filterTab={filterTab} />
      </div>
    </Section>
  );
}

export default WinningDigital;
