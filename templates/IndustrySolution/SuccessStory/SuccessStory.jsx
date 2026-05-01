import { Section, Typography } from "@/packages/core";
import SuccessStoryCard from "./SuccessStoryCard";
import { getData } from "@/utils/useServer";
import { Animation } from "@/components";

async function SuccessStory({
  wrapperClass,
  titleClass = "",
  id = "",
  titleSize = "40",
}) {
  const data = await getData();
  const {
    body: { innovateSection },
  } = data;

  return (
    <Section id={id} className={`overflow-hidden ${wrapperClass}`}>
      <div className="container">
        <Animation data-aos="fade-up" data-aos-duration="500">
          <Typography
            className={`xl:mb-10 md:mb-8 mb-6 ${titleClass}`}
            as="h2"
            size={54}>
            {innovateSection?.title}
          </Typography>
        </Animation>
        <SuccessStoryCard ourSuccessStory={innovateSection} />
      </div>
    </Section>
  );
}

export default SuccessStory;
