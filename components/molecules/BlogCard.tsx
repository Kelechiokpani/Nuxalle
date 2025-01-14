"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { BlogObject } from "@/app/blog/page";
import moment from "moment";

interface BlogCardProps {
  theme?: "dark" | "light";
  orientation?: "vertical" | "horizontal";
  blogData?: BlogObject;
}

function BlogCard({
  theme = "light",
  orientation = "vertical",
  blogData = {
    id: "1",
    image: "/assets/blogContent2.png",
    author: "Chinecherem Nduka",
    date: "1st January, 2023",
    title: "Grid system for better Design User Interface",
    excerpt:
      "A grid system is a design tool used to arrange content on a webpage",
    tags: ["Design", "Interface"],
    // tagColor: ["#6941C6", "#C11574"],
    // tagBg: ["#F9F5FF", "#FDF2FA"],
  },
}: BlogCardProps) {
  const decodeHtml = (html: string) => {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return doc.documentElement.textContent || "";
  };

  const truncateExcerpt = (excerpt: string, length = 100) => {
    const text = decodeHtml(excerpt.replace(/<[^>]*>/g, ""));
    return text.length > length ? text.slice(0, length) + "..." : text;
  };
  return (
    <main>
      <div
        className={cn(
          "grid gap-6",
          orientation === "horizontal"
            ? "grid-cols-1 md:grid-cols-2"
            : "grid-cols-1"
        )}
      >
        <div
          className={cn(
            "relative",
            orientation === "horizontal" ? "h-[200px] md:h-auto" : "h-[240px]"
          )}
        >
          <Image
            src={blogData?.image}
            alt="Cover Photo"
            className="object-cover w-full h-full"
            fill
            sizes={"100%"}
          />
        </div>
        <section>
          <div className=" space-y-3">
            <div className="text-primary font-bold text-[13px] space-x-2 capitalize">
              <span>{blogData.author}</span> <span>•</span>
              <span>{moment(blogData.date).format("LL")}</span>
            </div>
            <Link
              href={`/blog/${blogData.id}`}
              className={cn(
                `font-bold text-[20px] hover:text-primary duration-200`,
                theme === "light" ? "text-black" : "text-white"
              )}
            >
              {blogData.title}
            </Link>

            {/* <div
              className={cn(
                "font-normal",
                theme === "light" ? "text-[#667085]" : "text-white "
              )}
              dangerouslySetInnerHTML={{ __html: blogData.excerpt }}
            ></div> */}

            <p
              className={cn(
                "font-normal",
                theme === "light" ? "text-[#667085]" : "text-white "
              )}
              // dangerouslySetInnerHTML={{ __html: blogData.excerpt }}
            >
              {truncateExcerpt(blogData.excerpt, 120)}
            </p>
          </div>
          <div className="flex gap-2 py-5 flex-wrap">
            {blogData.tags?.map((tag, index) => (
              <span
                key={index}
                className={cn(
                  "rounded-[16px] px-2.5 py-0.5 bg-primary/10 text-primary text-xs font-semibold capitalize"
                )}
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default BlogCard;
