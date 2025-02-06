"use client";
import React from "react";
import PageLayout from "@/components/layouts/page-layout";
// import { OurProduct } from "@/components/molecules/OurProduct";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { productTabs } from "@/constants";
import IntroducingNucord from "@/components/molecules/introducing-nucord";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

export default function Page() {
  return (
    <PageLayout
      header={{
        title: "Our Products",
        sub_title: "Experience innovation with our advanced digital solutions",
      }}
    >
      {" "}
      <div className="container py-20">
        <IntroducingNucord />
        {/* <div className="flex justify-center">
          <Tabs defaultValue="All" className="w-full">
            <TabsList className="tab">
              {productTabs.map((tab) => (
                <TabsTrigger
                  key={tab.label}
                  value={tab.value}
                  className="tabsTrigger"
                >
                  <p>{tab.label}</p>
                </TabsTrigger>
              ))}
            </TabsList>
            {productTabs.map((tab, index) => (
              <TabsContent key={index} value={tab.value}>
                <OurProduct />
              </TabsContent>
            ))}
          </Tabs>
        </div> */}
      </div>
    </PageLayout>
  );
}
