// "use client";

import React from "react";
import BlogCard from "@/components/molecules/BlogCard";
import FeaturedArticle from "@/components/molecules/FeaturedArticle";
import { cn } from "@/lib/utils";
import { baseUrl } from "@/util/api";
import AllPosts from "./all-posts";
import { SiteLayout } from "@/components/layouts/website-layout";

export interface BlogObject {
  id: string;
  image: string;
  author: string;
  date: string;
  title: string;
  excerpt: string;
  tags: string[];
}
type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

export default async function Page() {
  const req = await fetch(`${baseUrl}/wp-json/wp/v2/posts?_embed`);
  const posts = await req.json();

  return (
    <SiteLayout>
      <div className="md:h-[350px] h-[35vh] bg-dark flex flex-col justify-end pb-20 bg-[url('/assets/global-bg.png')] bg-cover">
        <div className="container flex flex-col gap-4 items-center">
          <h1 className="text-white text-4xl font-bold text-center flex md:text-6xl lg:gap-4">
            Blog
          </h1>
          <p className="text-center font-normal text-white max-w-xl">
            Explore, Share and Connect
          </p>
        </div>
      </div>
      <main>
        <FeaturedArticle />

        <section className="container py-20 space-y-4">
          <h2 className="text-2xl font-bold">Recent Blog Posts</h2>
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {Array.isArray(posts) &&
              posts
                .filter((_, index) => index > 0 && index < 6)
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
                        tags: blog._embedded[`wp:term`][1].map(
                          (term: { name: string }) => term.name
                        ),
                      }}
                      orientation={index > 0 ? "horizontal" : "vertical"}
                    />
                  </div>
                ))}
          </section>
        </section>

        {/* All blog post */}

        <AllPosts />
      </main>
    </SiteLayout>
  );
}
