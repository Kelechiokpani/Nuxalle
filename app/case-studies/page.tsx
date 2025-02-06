"use client";
import PageLayout from "@/components/layouts/page-layout";
import { ComingSoonOr404 } from "@/components/molecules/ComingSoonOr404";
// import { OurProject } from "@/components/molecules/OurProject";
import React from "react";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

export default function Page() {
  return (
    <PageLayout
      header={{
        title: "Our Projects",
        sub_title: "See How We've Brought Ideas to Life",
      }}
      chat={true}
    >
      <div className=" px-5 py-10 bg-dark">
        <ComingSoonOr404 type="coming-soon" />
        {/* <OurProject />
        <OurProject /> */}
      </div>
    </PageLayout>
  );
}
