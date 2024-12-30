"use client";

import React from "react";
import FlippingCard from "./FlippingCard";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import { cardData } from "@/constants";
import Carousel from "./carousel";

const FlippingMultiplecard = () => {
  const title = "Our Integrity";
  const subtitle = "What We Stand For";

  return (
    <div
      style={{
        background: "#fff",
        backgroundImage: 'url("/assets/images/value_bg.png")',
        backgroundRepeat: "no-repeat",
      }}
      className="bg-[url('/assets/images/value_bg.png')] bg-auto bg-top"
    >
      <div className="space-y-10 p-6 lg:pt-20">
        <HeadingComponent title={title} subtitle={subtitle} />
        <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 min-h-screen gap-14">
          {cardData.map((card, index) => (
            <FlippingCard
              key={index}
              imageSrc={card.imageSrc}
              firstText={card.firstText}
              secondText={card.secondText}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FlippingMultiplecard;
