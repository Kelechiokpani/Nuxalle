// "use client";
import { SiteLayout } from "@/components/layouts/website-layout";
import Image from "next/image";
import { icons } from "@/public/assets/icons";
import { baseUrl } from "@/util/api";
import moment from "moment";
import RelatedBlogs from "../related-blogs";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

interface DetailsProps {
  params: {
    id: string;
  };
}

export default async function BlogDetails({ params }: DetailsProps) {
  // const post = blogData.find((blog) => blog.id === params.id);
  const req = await fetch(`${baseUrl}/wp-json/wp/v2/posts/${params.id}?_embed`);
  const post = await req.json();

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
            src={
              post._embedded[`wp:featuredmedia`] &&
              post._embedded[`wp:featuredmedia`][0].source_url
            }
            alt="featured image"
            className="object-cover"
            fill
            sizes="100%"
          />
        </div>
        <section className="container py-10">
          <h2 className="font-bold text-xl md:text-4xl">
            {post.title.rendered}
          </h2>
          <div className="flex gap-2 py-5">
            {Array.isArray(post._embedded[`wp:term`]) &&
              post._embedded[`wp:term`][1].map(
                (tag: { name: string }, index: number) => (
                  <span
                    key={index}
                    className="rounded-[16px] px-2.5 py-0.5 bg-primary/10 text-primary text-xs font-semibold capitalize"
                  >
                    {tag.name}
                  </span>
                )
              )}
          </div>
          <div className="flex justify-between text-sm font-bold mt-4 mb-8 gap-4 flex-wrap">
            <p>
              Written by{" "}
              <span className="text-primary capitalize">
                {post._embedded.author[0].name}
              </span>
            </p>
            <p className="text-primary">{moment(post.date).format("LL")}</p>
          </div>
          <div
            className="post-content"
            dangerouslySetInnerHTML={{ __html: post.content.rendered }}
          ></div>
        </section>
        <section className="container hidden">
          <hr />
          <div className="flex gap-2 my-5">
            <span>{icons.like}</span>
            <span>{icons.comment}</span>
            <span>{icons.share}</span>
          </div>
        </section>
      </main>

      <RelatedBlogs id={params.id} />
    </SiteLayout>
  );
}
