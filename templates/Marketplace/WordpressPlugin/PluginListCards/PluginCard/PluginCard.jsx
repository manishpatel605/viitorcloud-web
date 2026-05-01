import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";

export default function PluginCard({ pluginDetail }) {
  return (
    <>
      {pluginDetail.path && (
        <Link href={pluginDetail.path} className="flex items-center">
          {pluginDetail.logo && (
            <Image
              src={getImageSrc(pluginDetail?.logo)}
              alt={pluginDetail.title}
              width={80}
              height={80}
            />
          )}

          <div className="ml-3 md:ml-6">
            {pluginDetail.title && (
              <Typography size={20} className="text-black-900">
                {pluginDetail.title}
              </Typography>
            )}
            {pluginDetail.subTitle && (
              <Typography size={18} className="text-black-700">
                {pluginDetail.subTitle}
              </Typography>
            )}
          </div>
        </Link>
      )}
    </>
  );
}
