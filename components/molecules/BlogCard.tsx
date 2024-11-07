"use client";

import React from "react";
import blogImage from "@/public/assets/blog-Content.png";
import blogImage2 from "@/public/assets/blogContent2.png";
import Image from "next/image";
import { icons } from "@/public/assets/icons";
import Link from "next/link";
import { StaticImport } from "next/dist/shared/lib/get-img-props";

export type blogDataType = {
  id: string;
  coverPhoto?: { src: string | StaticImport; height: number; width: number };
  author: string;
  date: string;
  title: string;
  content: string;
  tags?: string[];
  tagColor?: string[];
  tagBg?: string[];
};

export const blogData: blogDataType[] = [
  {
    id: "1",
    coverPhoto: {
      src: blogImage,
      width: 800,
      height: 400,
    },
    author: "Chinecherem Nduka",
    date: "1 January 2023",
    title: "Grid system for better Design User Interface",
    content:
      "A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate.",
    tags: ["Design", "Interface"],
    tagColor: ["#6941C6", "#C11574"],
    tagBg: ["#F9F5FF", "#FDF2FA"],
  },
  {
    id: "2",
    coverPhoto: {
      src: blogImage2,
      width: 800,
      height: 400,
    },
    author: "Emmanuel Okpani",
    date: "1 January 2023",
    title: "Building your API Stack",
    content:
      "Building your API stack requires careful selection of technologies and tools to ensure efficiency and scalability. Consider using RESTful or GraphQL architectures, robust authentication methods, and comprehensive documentation. Optimize performance and maintain security to enhance user experience and developer productivity.",
    tags: ["Design", "Research"],
    tagColor: ["#027A48", "#C11574"],
    tagBg: ["#ECFDF3", "#FDF2FA"],
  },
];

function BlogCard({ headingColor = "black" }) {
  return (
    <main>
      <div>
       
      </div>
      <div className="py-10 ">
        {blogData.map((info) => {
          // const coverPhotoSrc =
          //   typeof info.coverPhoto.src === "string" ? info.coverPhoto : "";

          return (
            <div key={info.id}>
              {/* <Image src={coverPhotoSrc} alt="Cover Photo" className="w-full" /> */}
              <Image
                src={info.coverPhoto.src}
                alt="Cover Photo"
                className="w-full"
              />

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
                  <p className="text-[#667085] text-justify">{info.content}</p>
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
                        color: info.tagColor ? info.tagColor[index] : undefined,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          );
        })}
      </div>
    </main>
  );
}

export default BlogCard;
