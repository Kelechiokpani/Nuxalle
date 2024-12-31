import React, { useEffect, useState } from "react";
import { HeadingComponent } from "../HeadingComponent";
import BlogCard from "../BlogCard";
import { icons } from "@/public/assets/icons";
import Link from "next/link";
import { baseUrl } from "@/util/api";

export default function LatestPosts({
  theme = "dark",
  dashColor = "bg-white",
  textColor = "text-white",
}: {
  theme?: "dark" | "light";
  dashColor?: string;
  textColor?: string;
}) {
  const [posts, setPosts] = useState([]);

  const getLatestPosts = async () => {
    try {
      const req = await fetch(`${baseUrl}/wp-json/wp/v2/posts?_embed`);
      const posts = await req.json();
      setPosts(posts);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getLatestPosts();
  }, []);

  return (
    <div className="space-y-16">
      <HeadingComponent
        title="RECENT BLOG POST"
        subtitle="Read Our Latest Posts"
        textSize="text-3xl"
        dashColor={dashColor}
        textColor={textColor}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {Array.isArray(posts) &&
          posts
            .filter((_, index) => index < 3)
            .map(
              (
                blog: {
                  id: string;
                  date: string;
                  _embedded: {
                    "wp:featuredmedia": { source_url: string }[];
                    "wp:term": { name: string }[][];
                    author: { name: string }[];
                  };
                  title: {
                    rendered: string;
                  };
                  excerpt: { rendered: string };
                },
                index
              ) => (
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
                  key={index}
                  theme={theme}
                />
              )
            )}
      </div>
      <div className="flex justify-center">
        <Link
          href={"/blog"}
          className="text-primary font-normal text-xl flex gap-2 items-center hover:underline duration-200"
        >
          See all Blog {icons.arrowRight}
        </Link>
      </div>
    </div>
  );
}
