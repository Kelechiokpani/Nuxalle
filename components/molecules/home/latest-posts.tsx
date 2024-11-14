import React from "react";
import { HeadingComponent } from "../HeadingComponent";
import BlogCard from "../BlogCard";
import { Button } from "@/components/ui/button";
import { icons } from "@/public/assets/icons";
import Link from "next/link";

export default function LatestPosts() {
  return (
    <div className="space-y-16">
      <HeadingComponent
        title="RECENT BLOG POST"
        subtitle="Read Our Latest Posts"
        textSize="text-3xl"
        dashColor="bg-white"
        textColor="text-white"
      />

      <div className="grid grid-cols-3 gap-8">
        {[1, 2, 3].map((blog, index) => (
          <BlogCard key={index} theme="dark" />
        ))}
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
