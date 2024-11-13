import React from "react";
import PageLayout from "@/components/layouts/page-layout";
import BlogCard from "@/components/molecules/BlogCard";
import FeaturedArticle from "@/components/molecules/FeaturedArticle";

export default function Page() {
  return (
    <PageLayout
      header={{
        title: "Blog",
        sub_title: "Explore, Share and Connect",
      }}
    >
      <main>
        <FeaturedArticle />

        <section className="container py-10">
          <h2 className="text-2xl font-bold">Recent Blog Posts</h2>
          <BlogCard />
          <section className="grid grid-cols-1 sm:grid-cols-2  gap-6">
            <BlogCard />
            <BlogCard />
          </section>
          <BlogCard />
        </section>

        {/* All blog post */}

        <section className=" bg-dark">
          <div className="container">
            <h2 className="text-2xl text-white font-bold pt-10">
              All Blog Posts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <BlogCard headingColor="white" />
              <BlogCard headingColor="white" />
              <BlogCard headingColor="white" />
              <BlogCard headingColor="white" />
              <BlogCard headingColor="white" />
              <BlogCard headingColor="white" />
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
