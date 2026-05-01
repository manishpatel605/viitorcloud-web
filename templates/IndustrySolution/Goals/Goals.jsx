"use client";
import ContactModal from "@/components/FooterText/ContactModal";
import ResponsiveContentRenderer from "@/components/ResponsiveContentRenderer";
import { ArrowRight, SliderArrow } from "@/icons";
import {
  IconButton,
  Section,
  SliderComponent,
  Typography,
} from "@/packages/core";
import { useRef } from "react";
import GoalNavigation from "../GoalNavigation";
import GoalsCard from "../GoalsCard/GoalsCard";
import Animation from "@/components/Animation";

const settings = {
  className: "md:-mr-8 -mr-3 custom-arrow down-arrows goal",
  dots: false,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  initialSlide: 0,
  autoplay: false,
  arrows: true,
  nextArrow: <IconButton icon={<SliderArrow className="w-4 h-3 md:w-6" />} />,
  prevArrow: (
    <IconButton
      icon={<SliderArrow className="w-4 h-3 transform rotate-180 md:w-6" />}
    />
  ),
  responsive: [
    {
      breakpoint: 1199,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 0,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};
function Goals({ data, id }) {
  const goalRef = useRef();
  const { title, description, list, listDetails, outerButton, popupTitle } =
    data ?? {};
  return (
    <Section className="overflow-hidden bg-turquoise-700/40" id={id}>
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="lg:mb-6 md:mb-3 md-2 text-black-900"
              as="h2"
              size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {description && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography size={20} className="mb-3 font-normal text-black-600">
              {description}
            </Typography>
          </Animation>
        )}
        <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
          <div className="hidden pt-8 terms-list md:pt-15 md:flex">
            <div className="lg:w-[388px] md:w-[250px] pr-8 border-r-[1px] border-grey-100">
              <Typography
                size={20}
                className="mb-4 font-medium md:mb-8 text-black-900">
                YOUR CHALLENGE
              </Typography>
              {Boolean(list?.length) && (
                <GoalNavigation ref={goalRef} data={list} />
              )}
            </div>
            <div className="flex-1 right-list md:ml-8">
              <Typography size={20} className="font-medium text-black-900">
                OUR SOLUTION
              </Typography>
              {Boolean(listDetails?.length) && (
                <div
                  className="max-h-[330px] overflow-auto no-scrollbar"
                  ref={goalRef}
                  id="goal-id">
                  {listDetails?.map((listDetails, index) => (
                    <div id={listDetails?.id} key={index}>
                      <GoalsCard cardData={listDetails?.card} />
                    </div>
                  ))}
                </div>
              )}
              {outerButton && (
                <ContactModal
                  title={popupTitle}
                  button={outerButton}
                  intent="primaryFillWhite"
                  className="mt-auto w-full md:w-[350px] justify-center"
                  endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                />
              )}
            </div>
          </div>
        </ResponsiveContentRenderer>
        <ResponsiveContentRenderer showInMobile={true}>
          <div className="block pt-4 md:hidden">
            <Typography
              size={20}
              className="mb-4 font-semibold md:mb-8 text-black-800">
              YOUR CHALLENGE
            </Typography>

            {Boolean(listDetails?.length) && (
              <SliderComponent
                size={1}
                sliderSettings={settings}
                className="!overflow-visible">
                {listDetails?.map((list, index) => (
                  <div className="pr-3 md:pr-8" key={index}>
                    <div id={list?.id}>
                      <GoalsCard
                        cardData={list?.card}
                        cardKey={index}
                        totalCard={listDetails?.length}
                      />
                    </div>
                  </div>
                ))}
              </SliderComponent>
            )}
            {outerButton && (
              <ContactModal
                button={outerButton}
                intent="primaryFillWhite"
                className="mt-auto w-full md:w-[350px] justify-center"
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
              />
            )}
          </div>
        </ResponsiveContentRenderer>
      </div>
    </Section>
  );
}

export default Goals;
