"use client";

import React from "react";
import { blogData } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BlogCardProps {
  theme?: "dark" | "light";
  orientation?: "vertical" | "horizontal";
}

function BlogCard({
  theme = "light",
  orientation = "vertical",
}: BlogCardProps) {
  return (
    <main>
      {blogData.map((info) => {
        return (
          <>
            <div
              key={info.id}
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
                  src={info.image}
                  alt="Cover Photo"
                  className="object-cover w-full h-full"

                  fill
                  sizes={"100%"}
                />
              </div>
              <section>
                <div className=" space-y-3">
                  <div className="text-primary font-bold text-[13px] space-x-2">
                    <span>{info.author}</span> <span>•</span>
                    <span>{info.date}</span>
                  </div>
                  <Link
                    href={`/blog/${info.id}`}
                    className={cn(
                      `font-bold text-[20px] hover:text-primary duration-200`,
                      theme === "light" ? "text-black" : "text-white"
                    )}
                  >
                    {info.title}
                  </Link>

                  <p
                    className={cn(
                      "font-normal",
                      theme === "light" ? "text-[#667085]" : "text-white "
                    )}
                  >
                    {info.exerpt}
                  </p>
                </div>
                <div className="space-x-2 my-6 text-[13px] font-bold">
                  {info.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="rounded-[16px] px-2.5 py-0.5"
                      style={{
                        backgroundColor: info.tagBg
                          ? info.tagBg[index]
                          : undefined,
                        color: info.tagColor ? info.tagColor[index] : undefined,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </>
        );
      })}
    </main>
  );
}

export default BlogCard;
