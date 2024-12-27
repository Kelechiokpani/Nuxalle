"use client";

import React from "react";
import FlippingCard from "./FlippingCard";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import { cardData } from "@/constants";
import Carousel from "./carousel";

const FlippingMultiplecard: React.FC = () => {
  const title = "Our Integrity";
  const subtitle = "What We Stand For";
  return (
    <div
      style={{
        background: "#fff",
        backgroundImage: 'url("/assets/images/value_bg.png")',
        backgroundRepeat: "no-repeat",
      }}
      className="bg-[url('/assets/images/value_bg.png')] bg-auto bg-top "
    >
      <div className=" p-6 lg:pt-20">
        <HeadingComponent title={title} subtitle={subtitle} />
        <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center justify-center min-h-screen gap-10 my-10">
          {cardData.map((card, index) => (
            <FlippingCard
              key={index}
              imageSrc={card.imageSrc}
              firstText={card.firstText}
              secondText={card.secondText}
            />
          ))}
        </div>
        <Carousel />
      </div>
    </div>
  );
};

export default FlippingMultiplecard;
