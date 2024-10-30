import Button from "@/components/atoms/button";
import Image from "next/image";
import React from "react";
import { HeadingComponent } from "../HeadingComponent";

function OurProducts() {
  return (
    <div className="space-y-10 py-10">
      <HeadingComponent
        title="OUR PRODUCTS"
        subtitle="Nuxalle Brings you the Best Digital Products"
        textSize="text-3xl"
        dashColor="bg-white"
        textColor="text-white"
      />

      <div
        style={{
          backgroundImage:
            "url('/assets/images/intro-left.png'), url('/assets/images/intro-right.png')",
          backgroundPosition: "left center, right center",
        }}
        className="relative bg-[#EEF0FF] rounded-[24px] pt-24 pb-24 overflow-hidden bg-no-repeat bg-contain"
      >
        <div className="flex flex-col justify-center items-center text-center max-w-[535px] m-auto">
          <h3 className="font-[500] text-base text-black">Introducing</h3>
          <h1 className="font-bold text-5xl text-black">Nucord</h1>
          <p className="text-base font-normal text-dark mt-2">
            Revolutionize your Business and Monitor your Finances
          </p>
          <p className="font-normal text-base text-[#667085] mt-6 mb-10">
            Nucord is an all-in-one app designed to empower small and
            medium-sized enterprises (SMEs) by simplifying business operations.
            Nucord provides the tools needed to help your business run smoothly
            and efficiently. Our platform is built to support SMEs in optimizing
            workflows, managing teams, and boosting productivity—all in one
            place.
          </p>
          <Button
            label="Join Waitlist"
            className="bg-transparent text-primary border-2 border-primary font-bold hover:text-white"
          />
        </div>
      </div>
    </div>
  );
}

export default OurProducts;
