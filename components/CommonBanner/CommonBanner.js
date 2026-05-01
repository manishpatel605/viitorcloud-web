import ResponsiveContentRenderer from "@/components/ResponsiveContentRenderer";
import { getImageSrc } from "@/utils";
import Image from "next/image";

function CommonBanner({
  id,
  children,
  wrapperClass,
  backgroundImage,
  backgroundImageMobile,
  alt = "banner",
  videoPath,
  mobileVideoPath,
  innerWrapperClass = " ",
  backgroundImgClass = " ",
}) {
  return (
    <div
      id={id}
      className={`pb-15 md:pb-0 flex items-end md:items-center relative  ${wrapperClass}`}>
      {(backgroundImage || backgroundImageMobile) && (
        <>
          {backgroundImage && (
            <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
              {backgroundImage && (
                <div className="absolute top-0 left-0 z-[-1] w-full h-full">
                  <div className="relative w-full h-full">
                    <Image
                      quality={100}
                      unoptimized
                      priority
                      src={getImageSrc(backgroundImage)}
                      alt={alt}
                      className={`object-cover ${backgroundImgClass}`}
                      fill
                    />
                  </div>
                </div>
              )}
            </ResponsiveContentRenderer>
          )}
          {backgroundImageMobile && (
            <ResponsiveContentRenderer showInMobile={true}>
              {backgroundImageMobile && (
                <div className="absolute top-0 left-0 z-[-1] w-full h-full">
                  <div className="relative w-full h-full">
                    <Image
                      priority
                      unoptimized
                      src={getImageSrc(backgroundImageMobile)}
                      alt={alt}
                      className="object-cover"
                      fill
                    />
                  </div>
                </div>
              )}
            </ResponsiveContentRenderer>
          )}
        </>
      )}
      {videoPath && (
        <div
          className={`videoWrapper before:bg-transparent absolute top-0 left-0 ${innerWrapperClass} `}>
          <video
            playsInline
            autoPlay={true}
            muted={true}
            controls={false}
            width="100%"
            height="100%"
            loop>
            <source
              src={getImageSrc(mobileVideoPath || videoPath)}
              type="video/webm"
              media="(max-width:480px)"
            />
            <source
              src={getImageSrc(mobileVideoPath || videoPath)}
              type="video/ogg"
              media="(max-width:480px)"
            />
            <source
              src={getImageSrc(mobileVideoPath || videoPath)}
              type="video/mp4"
              media="(max-width:480px)"
            />
            <source
              src={getImageSrc(videoPath)}
              type="video/webm"
              media="(min-width:480px)"
            />
            <source
              src={getImageSrc(videoPath)}
              type="video/ogg"
              media="(min-width:480px)"
            />
            <source
              src={getImageSrc(videoPath)}
              type="video/mp4"
              media="(min-width:480px)"
            />
          </video>
        </div>
      )}
      {children}
    </div>
  );
}

export default CommonBanner;
