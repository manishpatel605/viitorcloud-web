import { Video } from "@/components";
import CounterBlock from "./CounterBlock";
function NotFoundPage() {
  const videoPath = "/video/page-not-found.mp4";

  return (
    <div className="fixed top-0 left-0 h-screen w-full z-[100]">
      <div
        className={` pt-20 flex items-start relative min-h-screen h-screen xl:min-h-screen xl:h-screen md:min-h-[600px] lg:min-h-[840px] lg:h-[840px]`}>
        <div
          className={`videoWrapper before:bg-transparent absolute top-0 left-0 min-h-screen h-screen xl:min-h-screen xl:h-screen md:min-h-[600px] lg:min-h-[840px] lg:h-[840px] w-full z-[-1] `}>
          <Video url={`${videoPath}`} />
        </div>
        <CounterBlock />
      </div>
    </div>
  );
}

export default NotFoundPage;
