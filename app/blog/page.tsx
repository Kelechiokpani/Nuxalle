// "use client";

import React from "react";
import PageLayout from "@/components/layouts/page-layout";
import BlogCard from "@/components/molecules/BlogCard";
import FeaturedArticle from "@/components/molecules/FeaturedArticle";
import { cn } from "@/lib/utils";
import { baseUrl } from "@/util/api";

export interface BlogObject {
  id: string;
  image: string;
  author: string;
  date: string;
  title: string;
  excerpt: string;
  tags: string[];
}

export default async function Page() {
  const req = await fetch(`${baseUrl}/wp-json/wp/v2/posts?_embed`);
  const posts = await req.json();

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
            {Array.isArray(posts) &&
              posts
                .filter((_, index) => index < 5)
                .map((blog, index) => (
                  <div
                    key={index}
                    className={cn(
                      "w-full",
                      index === 0 ? "sm:col-span-2" : "sm:col-span-1"
                    )}
                  >
                    <BlogCard
                      blogData={{
                        id: blog.id,
                        date: blog.date,
                        image: blog._embedded[`wp:featuredmedia`][0].source_url,
                        title: blog.title.rendered,
                        author: blog._embedded.author[0].name,
                        excerpt: blog.excerpt.rendered,
                        tags: blog.tags,
                      }}
                      orientation={index > 0 ? "horizontal" : "vertical"}
                    />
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
              {Array.isArray(posts) &&
                posts.map((blog, index) => (
                  <BlogCard
                    blogData={{
                      id: blog.id,
                      date: blog.date,
                      image: blog._embedded[`wp:featuredmedia`][0].source_url,
                      title: blog.title.rendered,
                      author: blog._embedded.author[0].name,
                      excerpt: blog.excerpt.rendered,
                      tags: blog.tags,
                    }}
                    key={index}
                    theme="dark"
                  />
                ))}
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
