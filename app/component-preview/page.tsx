import PageLayout from "@/components/layouts/page-layout";
import React from "react";

export default function Page() {
  return (
    <PageLayout
      header={{
        title: "Component Preview",
      }}
      chat={false}
    >
      <div className="p-20">Component preview contents here</div>
    </PageLayout>
  );
}
