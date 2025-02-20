"use client";

import PageLayout from "@/components/layouts/page-layout";
import React from "react";
import TeamMate from "@/components/molecules/team";
import Section1 from "@/components/molecules/about/Section1";
import Section2 from "@/components/molecules/about/Sction2";
import Section3 from "@/components/molecules/about/Sction3";
import FlippingMultiplecard from "@/components/molecules/about/FlippingMultiplecard";
import Section5 from "@/components/molecules/about/Sction5";
import Carousel from "@/components/molecules/about/carousel";


type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";


export default function Page() {
  return (
    <PageLayout
      header={{
        title: "About Us",
        sub_title:
          "We are helping real people build brands and businesses that matter.",
      }}
    >
      {/*<div className="p-20">About page content here</div>*/}
      <Section1 />
      <Section2 />
      <Section3 />
      <FlippingMultiplecard />
      <Carousel />
      <Section5 />
      <TeamMate />
    </PageLayout>
  );
}
