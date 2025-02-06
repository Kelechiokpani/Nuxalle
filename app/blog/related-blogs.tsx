"use client";

import BlogCard from "@/components/molecules/BlogCard";
import { baseUrl } from "@/util/api";
import React, { useEffect, useState } from "react";
import Pagination from "@mui/material/Pagination";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

function RelatedBlogs({ id }: { id: string }) {
  const [posts, setPosts] = useState([]);
  const [getTotalPages, setGetTotalPages] = useState<number>();
  const [currentPage, setCurrentPage] = useState<number>(1);

  const getPosts = async (page: number) => {
    try {
      const res = await fetch(
        `${baseUrl}/wp-json/wp/v2/posts?_embed&page${page}&per_page=6`
      );
      const data = await res.json();
      const totalPages = res.headers.get("X-WP-TotalPages") ?? "0";
      setPosts(data);
      setGetTotalPages(parseInt(totalPages, 10));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getPosts(currentPage);
  }, [currentPage]);

  return (
    <section className=" bg-dark">
      <div className="container space-y-4">
        <h2 className="text-2xl text-white font-bold pt-10">Related blogs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {Array.isArray(posts) &&
            posts
              .filter((post: { id: number }) => post?.id.toString() !== id)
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
                        (term) => term.name
                      ),
                    }}
                    key={index}
                    theme="dark"
                  />
                )
              )}
        </div>

        <div className="flex justify-center">
          <Pagination
            count={getTotalPages}
            page={currentPage}
            onChange={(e, p) => setCurrentPage(p)}
            shape="rounded"
            variant="outlined"
            color={"primary"}
          />
        </div>
      </div>
    </section>
  );
}

export default RelatedBlogs;
