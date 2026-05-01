import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";

export default function EmployeeCard({
  employeeInfo,
  wrapperClass = "bg-white",
  roundedClass = "rounded-[120px]",
  logo = false,
  contentClass = "text-center",
}) {
  return (
    <div
      className={`lg:px-8 px-4  lg:py-10 py-5 h-full rounded-[8px] ${wrapperClass}`}>
      {logo ? (
        <div
          className={`overflow-hidden h-[45px] relative mx-auto lg:ml-0 ${wrapperClass} ${roundedClass}`}>
          <Image
            fill
            src={getImageSrc(employeeInfo?.img)}
            alt="Employee Image"
            objectFit="contain"
            objectPosition="left"
          />
        </div>
      ) : (
        <div
          className={`w-[120px] h-[120px] overflow-hidden  relative mx-auto lg:ml-0 ${wrapperClass} ${roundedClass}`}>
          <Image
            src={getImageSrc(employeeInfo?.img)}
            alt="Employee Image"
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className={`lg:mt-10 mt-5 md:text-left ${contentClass}`}>
        <Typography className="text-indigo-900" size={22}>
          {employeeInfo?.name}
        </Typography>
        <Typography className="text-black-600" size={18}>
          {employeeInfo?.role}
        </Typography>
        <Typography className="mt-5 italic text-black-700" size={18}>
          {`"${employeeInfo?.content}"`}
        </Typography>
      </div>
    </div>
  );
}
