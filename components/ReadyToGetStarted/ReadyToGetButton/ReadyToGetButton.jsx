"use client";
import { ArrowRight } from "@/icons";
import { Button } from "@/packages/core";
import { useRouter } from "next/navigation";

function ReadyToGetButton({ button, path, onClick }) {
  const router = useRouter();
  const handleClick = () => {
    if (path) {
      router.push(path);
    } else {
      onClick;
    }
  };
  return (
    <Button
      className="md:mt-10 mt-5 md:w-[350px] justify-center"
      label={button}
      size="medium2"
      intent="primaryFill"
      endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
      onClick={handleClick}
    />
  );
}

export default ReadyToGetButton;
