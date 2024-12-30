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
      <section className="bg-dark p-10">
        <div className="container relative w-full">
          <Image
            src={result[0]._embedded[`wp:featuredmedia`][0].source_url}
            alt="Background"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 z-0"
          />
          {/* Overlay Content */}
          <div className="relative z-10 bg-white w-[90%] md:w-[50%] lg:w-[40%] mx-10 py-[52px] px-[23px]">
            <section className="">
              <div className="">
                <h3 className="font-bold text-[20px] text-primary">
                  FEATURED ARTICLE
                </h3>
                <Link
                  href={`/blog/${result[0].id}`}
                  className={cn(
                    `font-bold text-[31px] hover:text-primary duration-200 my-2`
                  )}
                >
                  {title}
                </Link>
                <div className="flex flex-col justify-between md:flex-row text-primary mb-[29px] capitalize">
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
