import { Button, Section, Typography } from "@/packages/core";

function TalkToExpert({
  titleSize,
  buttonSize = "medium",
  buttonIcon,
  onClick,
  data,
  titleClass,
}) {
  return (
    <Section size="verySmall" className="bg-black-800">
      <div className="container">
        <div className="flex justify-between items-center flex-wrap">
          <div className="md:my-0  my-1">
            {data?.title && (
              <Typography
                className={`text-white font-light ${titleClass}  `}
                as="h4"
                size={titleSize}>
                {data?.title}
              </Typography>
            )}
          </div>
          {data?.button && (
            <div className=" md:my-0  my-1">
              <Button
                label={data?.button}
                endIcon={buttonIcon}
                size={buttonSize}
                intent="whiteFill"
                onClick={onClick}
              />
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

export default TalkToExpert;
