import React from "react";
import { Still } from "remotion";
import slides from "../carousel.json";
import { CarouselSlide, CarouselSlideProps } from "./CarouselSlide";

/** Trial news carousel for novakweb.fa — 3 still slides, 1080x1350, cover-ready at frame 0. */
export const Root: React.FC = () => (
  <>
    {(slides as CarouselSlideProps[]).map((slide) => (
      <Still
        key={slide.id}
        id={slide.id}
        component={CarouselSlide}
        width={1080}
        height={1350}
        defaultProps={slide}
      />
    ))}
  </>
);
