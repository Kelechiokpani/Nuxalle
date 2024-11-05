import PageLayout from "@/components/layouts/page-layout";
import { OurProject } from "@/components/molecules/OurProject";
import React from "react";

export default function Page() {
  return (
    <PageLayout
    header={{
      title: "Our Projects",
      sub_title:"See How We've Brought Ideas to Life"
    }}
    chat={true}>
      <div className="container p-20 gap-y-5">
        <OurProject />
        <OurProject />
      </div>
    </PageLayout>
  );
}
