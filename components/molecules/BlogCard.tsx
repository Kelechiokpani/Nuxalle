"use client";

import React from "react";
import { blogData } from "@/constants";
import Image from "next/image";
import { icons } from "@/public/assets/icons";
import Link from "next/link";

interface BlogCardProps {
  headingColor?: string;
}

function BlogCard({ headingColor = "black" }: BlogCardProps) {
  return (
    <main>
      <div className="py-10 ">
        {blogData.map((info) => {
          return (
            <>
              <Link href={`/blog/${info.id}`} key={info.id}>
                <div>
                  <Image
                    src={info.coverPhoto}
                    alt="Cover Photo"
                    className="w-full"
                    width={info.coverPhoto.width}
                  />
                </div>
                <section>
                  <div className="mt-[27px] space-y-3">
                    <div className="text-primary font-bold text-[13px] space-x-2">
                      <span>{info.author}</span>
                      <span>{info.date}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <h3
                        className={`font-bold text-[20px] text-${headingColor}`}
                      >
                        {info.title}
                      </h3>
                      <Link href={`/blog/${info.id}`}> {icons.arrow}</Link>
                    </div>
                    <p className="text-[#667085] text-justify">
                      {info.content}
                    </p>
                  </div>
                  <div className="space-x-2 my-6 text-[13px] font-bold">
                    {info.tags?.map((tag, index) => (
                      <span
                        key={index}
                        className="rounded-[16px] p-2"
                        style={{
                          backgroundColor: info.tagBg
                            ? info.tagBg[index]
                            : undefined,
                          color: info.tagColor
                            ? info.tagColor[index]
                            : undefined,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </section>
              </Link>
            </>
          );
        })}
      </div>
    </main>
  );
}

export default BlogCard;
