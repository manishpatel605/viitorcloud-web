import { Animation } from "@/components";
import { Typography } from "@/packages/core";

function Developer({ data, titleWrapperClass = "", wrapperClass = "" }) {
  const { title, skills, engineerAllocated } = data ?? {};
  return (
    <Animation
      data-aos="fade-up"
      data-aos-duration="500"
      className={`bg-white rounded-[8px] overflow-hidden border ${wrapperClass}`}>
      <Typography
        className={`${titleWrapperClass} py-3 px-5 text-black-900`}
        size={20}>
        {title}
      </Typography>
      <div className="px-5">
        {Boolean(skills?.length) && (
          <ul className="py-3">
            {skills?.map((content, index) => (
              <li key={index} className="mb-1">
                <Typography className="text-black-600" size={18}>
                  {content}
                </Typography>
              </li>
            ))}
          </ul>
        )}
        <Typography className="pb-5 text-black-900" size={20}>
          {engineerAllocated}
        </Typography>
      </div>
    </Animation>
  );
}

export default Developer;
