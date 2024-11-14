"use client";
import { SiteLayout } from "@/components/layouts/website-layout";
import { blogData } from "@/constants/index";
import Image from "next/image";
import { icons } from "@/public/assets/icons";

interface DetailsProps {
  params: {
    id: string;
  };
}

export default function BlogDetails({ params }: DetailsProps) {
  const post = blogData.find((blog) => blog.id === params.id);

  if (!post) {
    return (
      <SiteLayout>
        <main>
          <p>Blog post not found.</p>
        </main>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <main>
        <div className="relative h-[462px]">
          <Image
            src={post?.image || ""}
            alt="featured image"
            className="object-cover"
            fill
            sizes="100%"
          />
        </div>
        <section className="container py-10">
          <h2 className="font-bold text-xl md:text-3xl">{post.title}</h2>
          <div className="flex flex-col justify-between text-sm font-bold mt-4 mb-8 md:flex-row">
            <p>
              Written by <span className="text-primary">{post.author}</span>
            </p>
            <p className="text-primary">{post.date}</p>
          </div>
          <p>{post.content}</p>

          <div className="space-x-2 my-6 text-[13px] font-bold">
            {post.tags?.map((tag, index) => (
              <span
                key={index}
                className="rounded-[16px] p-2"
                style={{
                  backgroundColor: post.tagBg ? post.tagBg[index] : undefined,
                  color: post.tagColor ? post.tagColor[index] : undefined,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
        <section className="container">
          <hr />
          <div className="flex gap-2 my-5">
            <span>{icons.like}</span>
            <span>{icons.comment}</span>
            <span>{icons.share}</span>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
