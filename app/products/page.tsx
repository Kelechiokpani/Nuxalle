import React from "react";
import PageLayout from "@/components/layouts/page-layout";
import { OurProduct } from "@/components/molecules/OurProduct";

export default function Page() {
  return (
    <PageLayout
      header={{
        title: "Our Products",
        sub_title: "Experience innovation with our advanced digital solutions",
      }}
    >
      <div className="container py-20">
        <OurProduct />
      </div>
    </PageLayout>
  );
}
