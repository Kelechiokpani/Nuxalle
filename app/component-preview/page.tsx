import PageLayout from "@/components/layouts/page-layout";
import BlogCard from "@/components/molecules/BlogCard";
import LetsChat from "@/components/molecules/lets-chat";
import { OurProduct } from "@/components/molecules/OurProduct";
import { OurProject } from "@/components/molecules/OurProject";
import Team from "@/components/molecules/team";
import React from "react";

export default function Page() {
  return (
    <PageLayout
      header={{
        title: "Component Preview",
      }}
      chat={false}
    >
      <div className="py-20 container">
        <LetsChat />
        <Team />
        <OurProject />
        <OurProduct/>
        <BlogCard/>
      
      </div>
    </PageLayout>
  );
}
