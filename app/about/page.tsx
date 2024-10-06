import PageLayout from "@/components/layouts/page-layout";
import React from "react";

export default function Page() {
  return (
    <PageLayout
      header={{
        title: "About Us",
        sub_title:
          "We are helping real people build brands and businesses that matter.",
      }}
    >
      <div className="p-20">About page content here</div>
    </PageLayout>
  );
}
