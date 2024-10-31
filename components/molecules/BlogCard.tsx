import React from "react";
import blogImage from "@/public/assets/blog-Content.png";
import Image from "next/image";

function BlogCard() {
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
    },
  ];
  return (
    <div className="container py-20">
      {blogData.map((info) => (
        <div key={info.id}>
          <Image src={info.coverPhoto} alt="Cover Photo" />
          <div className="text-primary font-bold text-[13px] space-x-2">
            <span>{info.author}</span>
            <span>{info.date}</span>
          </div>
          <h3 className="font-bold text-[20px]">{info.title}</h3>
          <p className="text-[#667085] text-justify">{info.content}</p>
          <div className="space-x-2">
            <span className="text-[#7b57cb]">{info.tags[0]}</span>
            <span className="text-[#c11574]">{info.tags[1]}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BlogCard;
