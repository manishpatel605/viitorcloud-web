import { Section, Typography } from "@/packages/core";
import Cards from "./Cards";
async function FindSolutions({ id, wrapperClass, findSolutions }) {
  const { title, description, storyCards } = findSolutions ?? {};
  return (
    <Section id={id} className={wrapperClass}>
      <div className="container">
        {title && (
          <Typography
            className="mb-4 text-center text-black-900 xl:mb-10 md:mb-6"
            as="h3"
            size={54}>
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={20} className="mb-8 text-center md:mb-15">
            {description}
          </Typography>
        )}
        <Cards data={storyCards} />
      </div>
    </Section>
  );
}

export default FindSolutions;
