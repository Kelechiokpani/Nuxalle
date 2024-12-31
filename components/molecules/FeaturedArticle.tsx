import React from "react";
import Image from "next/image";
import { baseUrl } from "@/util/api";
import moment from "moment";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default async function FeaturedArticle() {
  const req = await fetch(`${baseUrl}/wp-json/wp/v2/posts?_embed`);
  const result = await req.json();

  const title = result[0].title.rendered;
  const author = result[0]._embedded.author[0].name;
  const date = moment(result[0].date).format("LL");
  const content = result[0].excerpt.rendered;
  return (
    <>
      <section className="bg-dark md:p-10 p-4">
        <div className="container relative w-full">
          <Image
            src={result[0]._embedded[`wp:featuredmedia`][0].source_url}
            alt="Background"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 z-0"
          />
          {/* Overlay Content */}
          <div className="relative z-10 bg-white w-[90%] md:w-[50%] lg:w-[40%] mx-10 py-4 md:py-[52px] px-[23px]">
            <section className="space-y-10">
              <div className="space-y-4">
                <h3 className="font-bold text-base text-primary">
                  FEATURED ARTICLE
                </h3>
                <Link
                  href={`/blog/${result[0].id}`}
                  className={cn(
                    `font-bold md:text-3xl text-xl hover:text-primary duration-200`
                  )}
                >
                  {title}
                </Link>
                <div className="flex flex-col justify-between md:flex-row text-primary capitalize">
                  <p>{author}</p>
                  <p>{date}</p>
                </div>
              </div>
              <div dangerouslySetInnerHTML={{ __html: content }}></div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
