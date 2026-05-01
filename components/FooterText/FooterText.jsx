import { Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

export default async function FooterText() {
  const data = await getData();
  const { body } = data ?? {};
  const { footerText } = body ?? {};
  return (
    <div className="flex-wrap items-center justify-between md:flex">
      <Typography
        size={30}
        className="flex-1 inline-block mr-0 text-transparent normal-case bg-gradient-to-r from-teal-400 via-teal-500 to-teal-600 bg-clip-text md:mr-5">
        {footerText ||
          "We're a forward-thinking enterprise software development company, driven by a vision for the future."}
      </Typography>
    </div>
  );
}
