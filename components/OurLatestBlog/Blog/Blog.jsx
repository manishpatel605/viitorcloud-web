import { Button, Typography } from "@/packages/core";

import { Card } from "@/components";
import Link from "next/link";

function Blog({ content }) {
  return (
    <Card
      className="rounded-[3px] overflow-hidden"
      img={content?.img}
      imgWrapperClass="w-full h-[200px] md:h-[250px] xl:h-[300px] relative"
      imgAlt="Blog">
      <div className="md:p-8 p-3 bg-white">
        <Typography
          size={22}
          className="text-black-900 xl:mb-5 mb-2 line-clamp-2">
          {content?.title}
        </Typography>
        <Typography
          size={16}
          className="text-black-700 xl:mb-6 mb-3 line-clamp-3">
          {content?.content}
        </Typography>
        <Link href={`${content?.path}`} clipPath="_blank" legacyBehavior>
          <a target="_blank">
            <Button
              intent="blackFill"
              label="Learn More"
              size="medium"
              type="button"
            />
          </a>
        </Link>
      </div>
    </Card>
  );
}

export default Blog;
