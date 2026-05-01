import { Typography } from "@/packages/core";

function Panel({ tabData }) {
  return (
    <>
      <Typography
        className="text-black-600 pl-10 xl:mt-4 mt-0 flex"
        as="div"
        size={18}
      >
        <Typography
          size={18}
          as="div"
          className="text-black-600 font-bold xl:mr-3 mr-2"
        ></Typography>{" "}
        {tabData.content}
      </Typography>
    </>
  );
}

export default Panel;
