import Card from "@/components/Card";
import { ArrowRight } from "@/icons";
import { Button, Typography } from "@/packages/core";
import Link from "next/link";

const Insightblog = ({ item = {}, setblogOpen }) => {
  const {
    blog: { title, description, exploreLink, latestThinkingCards } = {},
  } = item;
  return (
    <div>
      <div className="justify-between hidden gap-5 xl:flex">
        <div className="w-3/12">
          <Typography
            className="mb-6 font-light xl:mb-10 md:mb-8"
            as="h2"
            size={54}>
            {title}
          </Typography>
          <Typography size={20} className="mb-10">
            {description}
          </Typography>
          {Boolean(exploreLink) && (
            <Link href={exploreLink} passHref>
              <Button
                label="Explore more"
                endIcon={<ArrowRight className="w-5" />}
                intent="label"
                size="extraSmall"
                className="text-indigo-800 bg-transparent xl:text-body5 text-body7 md:px-0"
              />
            </Link>
          )}
        </div>
        <div className="w-full pl-5 border-l xl:w-9/12 border-l-grey-500/20">
          {Boolean(latestThinkingCards?.length) && (
            <ul className="flex gap-4">
              {latestThinkingCards?.map(
                (
                  { subTitle, title, description, img, path, label, imgAlt },
                  index
                ) => (
                  <li key={index} className="w-1/2">
                    <Card
                      className={`rounded-[8px] overflow-hidden`}
                      img={img}
                      imgWrapperClass="rounded-[8px] w-full h-[160px] md:h-[160px] xl:h-[160px] mb-4 relative"
                      imgAlt={imgAlt || "thinking"}>
                      {path && (
                        <Link
                          href={path}
                          passHref
                          className="mt-4 xl:mt-8 md:mt-6 group">
                          {title && (
                            <Typography
                              className="text-white xl:mb-4line-clamp-2 group-hover:text-indigo-800"
                              size={20}>
                              {title}
                            </Typography>
                          )}
                          {description && (
                            <Typography
                              size={18}
                              className="text-grey-500 xl:leading-30 xl:mb-0 line-clamp-3">
                              {description}
                            </Typography>
                          )}
                        </Link>
                      )}
                    </Card>
                  </li>
                )
              )}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Insightblog;
