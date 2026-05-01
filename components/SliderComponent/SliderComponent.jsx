"use client";
import React from "react";
import Slider from "react-slick";

function SliderComponent({ children, settings }) {
  return <Slider {...settings}>{children}</Slider>;
}

export default SliderComponent;
