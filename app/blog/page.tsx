"use client";

import React, { useEffect } from "react";
import PageLayout from "@/components/layouts/page-layout";
import BlogCard from "@/components/molecules/BlogCard";
import FeaturedArticle from "@/components/molecules/FeaturedArticle";
import { cn } from "@/lib/utils";
import axios from "axios";

export default function Page() {
  const blogs = async () => {
    try {
      const response = await axios.get(
        "https://nuxalle.com//wp-json/wp/v2/posts"
      );
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    blogs();
  }, []);

  return (
    <PageLayout
      header={{
        title: "Blog",
        sub_title: "Explore, Share and Connect",
      }}
    >
      <main>
        <FeaturedArticle />

        <section className="container py-20 space-y-4">
          <h2 className="text-2xl font-bold">Recent Blog Posts</h2>
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[1, 2, 3, 4, 5].map((blog, index) => (
              <div
                key={index}
                className={cn(
                  "w-full",
                  index === 0 ? "sm:col-span-2" : "sm:col-span-1"
                )}
              >
                <BlogCard orientation={index > 0 ? "horizontal" : "vertical"} />
              </div>
            ))}
          </section>
        </section>

        {/* All blog post */}

        <section className=" bg-dark">
          <div className="container space-y-4">
            <h2 className="text-2xl text-white font-bold pt-10">
              All Blog Posts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {Array(5)
                .fill(null)
                .map((blog, index) => (
                  <BlogCard key={index} theme="dark" />
                ))}
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
