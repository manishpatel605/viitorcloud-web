import { Animation } from "@/components";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
async function CountryLocation({ data }) {
  const { countryFlag, addressList } = data;
  return (
    <Animation
      data-aos="fade-up"
      data-aos-duration="500"
      className="inline-flex flex-wrap items-start md:flex-nowrap">
      {countryFlag && (
        <Image
          src={getImageSrc(countryFlag)}
          alt="flag"
          width={73}
          height={73}
        />
      )}
      {addressList?.map((addressDetail, index) => {
        return (
          <div
            key={index}
            className={`ml-0 md:ml-8 my-3 md:my-0 w-full ${
              (index + 1) % 2 === 0
                ? "border-0 md:border-l border-l-grey-100 pl-0 md:pl-8"
                : "pl-0"
            }`}>
            {addressDetail.countryName && (
              <Typography className="text-black-900 " size={24}>
                {addressDetail.countryName}
                <Typography as="span"
                  className="gradient-text-blue font-medium ml-4 uppercase" size={24}>{addressDetail.comingsoon}</Typography>
              </Typography>
            )}
            {addressDetail.address && (
              <Typography className="text-black-700" size={18}>
                {addressDetail.address}
              </Typography>
            )}
          </div>
        );
      })}
    </Animation>
  );
}
export default CountryLocation;
