"use client";
import React from "react";
import Slider, { Settings } from "react-slick";

export interface SliderComponentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  sliderSettings?: Settings;
  className?: string;
  size?: number;
}

export const SliderComponent: React.FC<SliderComponentProps> = ({
  children,
  sliderSettings = {},
  className,
  size,
}) => {
  return (
    <div className={`indicator overflow-hidden ${className}`}>
      <Slider {...sliderSettings} slidesToShow={size}>
        {children}
      </Slider>
    </div>
  );
};

export default SliderComponent;
