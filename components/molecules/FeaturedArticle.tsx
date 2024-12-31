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
        <div className="container relative md:h-[510px] flex justify-start pl-10 md:pb-10">
          <Image
            src={result[0]._embedded[`wp:featuredmedia`][0].source_url}
            alt="Background"
            layout="fill"
            objectFit="cover"
            className="z-0"
          />
          {/* Overlay Content */}
          <div className="relative z-10 bg-white py-4 md:py-10 px-[23px] w-[500px]">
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
