import React from "react";
import blogImage from "@/public/assets/blog-Content.png";
import Image from "next/image";
import { icons } from "@/public/assets/icons";

function BlogCard({ headingColor = "black" }) {
  const blogData = [
    {
      id: 1,
      coverPhoto: blogImage,
      author: "Chinecherem Nduka",
      date: "1 January 2023",
      title: "Grid system for better Design User Interface",
      content:
        "A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate.",
      tags: ["Design", "Interface"],
      tagColor: ["#6941C6", "#C11574"],
      tagBg: ["#F9F5FF", "#FDF2FA"],
    },
  ];
  return (
    <div className="container py-20">
      {blogData.map((info) => (
        <div key={info.id}>
          <Image src={info.coverPhoto} alt="Cover Photo" />
          <div className="mt-[27px] space-y-3">
            <div className="text-primary font-bold text-[13px] space-x-2">
              <span>{info.author}</span>
              <span>{info.date}</span>
            </div>
            <div className="flex justify-between items-center">
              <h3 className={`font-bold text-[20px] text-${headingColor}`}>
                {info.title}
              </h3>
              <a href="#">{icons.arrow}</a>
            </div>
            <p className="text-[#667085] text-justify">{info.content}</p>
          </div>
          <div className="space-x-2 mt-6 text-[13px] font-bold">
            {info.tags.map((tag, index) => (
              <span
                key={index}
                className="rounded-[16px] p-2"
                style={{
                  backgroundColor: info.tagBg[index],
                  color: info.tagColor[index],
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default BlogCard;
