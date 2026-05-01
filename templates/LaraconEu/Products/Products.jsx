import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import { getImageSrc } from "@/utils";
async function Products() {
  const data = await getData();
  const { body } = data;
  const { title, productList } = body?.products ?? {};
  return (
    <Section className="overflow-hidden bg-grey-200">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="text-center text-black-900" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        <div className="flex flex-wrap justify-center gap-8 mt-15">
          {productList?.map((item, index) => (
            <Animation key={index} data-aos="fade-up" data-aos-duration="500">
              <div className="text-center w-[150px] lg:w-[283px]">
                <div className="relative h-[60px] lg:h-[106px] p-4 lg:p-8 bg-white rounded-lg">
                  <div className="relative w-full h-full">
                    <Image
                      src={getImageSrc(item.imgPath)}
                      alt={item.imgAlt}
                      layout="fill"
                      objectFit="contain"
                    />
                  </div>
                </div>
                <Typography size={20} className="text-black-900 mt-5">{item.description}</Typography>
              </div>
            </Animation>
          ))}
        </div>
      </div>
    </Section>
  );
}
export default Products;
