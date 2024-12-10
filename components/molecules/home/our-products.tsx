"use client";
import React from "react";
import { HeadingComponent } from "../HeadingComponent";
import IntroducingNucord from "../introducing-nucord";

function OurProducts() {
  return (
    <div className="space-y-10 py-10">
      <HeadingComponent
        title="OUR PRODUCTS"
        subtitle="We Bring You The Best Digital Products"
        textSize="text-3xl"
        dashColor="bg-white"
        textColor="text-white"
      />

      <IntroducingNucord />
    </div>
  );
}

export default OurProducts;
