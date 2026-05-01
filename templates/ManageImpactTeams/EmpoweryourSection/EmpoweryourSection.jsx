import { ArrowRight } from "@/icons";
import { Button, Typography } from "@/packages/core";
import Link from "next/link";

export default function EmpoweryourSection({ Empoweryour }) {
  return (
    <section className="section xl:py-5 py-7 overflow-hidden bg-[#333333]">
      <div className="container">
        <Typography size={30} className="text-left max-w-[1288px] mx-auto flex justify-between w-full md:flex-w">
          <span className="text-white w-[80%]">{Empoweryour?.description}</span>         
            <Link href={Empoweryour?.path} passHref target="_blank">
              <Button
                intent="primaryFillWhite"
                label={Empoweryour?.button}
                size="medium2"
                className="justify-center"
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                type="button"
              />
            </Link>
        </Typography>
    </div>
    </section>
  );
}
