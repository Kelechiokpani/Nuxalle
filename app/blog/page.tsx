import React from "react";
import PageLayout from "@/components/layouts/page-layout";

import BlogCard from "@/components/molecules/BlogCard";

export default function Page() {
  return (
    <PageLayout
      header={{
        title: "Blog",
        sub_title: "Explore, Share and Connect",
      }}
    >
      <main className="container py-20">
        <h2 className="text-2xl font-bold">Recent Blog Posts</h2>

        <BlogCard />
      </main>
    </PageLayout>
  );
}
