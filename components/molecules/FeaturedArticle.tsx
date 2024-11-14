import React from "react";
import Image from "next/image";
import articleBg from "@/public/assets/article -image.png";

export default function FeaturedArticle() {
  const title = "World's Most Comfortable Workspace";
  const author = "Ralph Hawkins";
  const date = "May 7, 2019 (10 mins read)";
  const content =
    "Proident aliquip velit qui commodo officia qui consectetur dolor ullamco aliquip elit incididunt. Ea minim ex consectetur excepteur. Ex laborum nostrud mollit sint consectetur Lorem amet aliqua do enim. Commodo duis dolor anim excepteur. In aliquip mollit nulla consequat velit magna.";
  return (
    <>
      <section className="bg-dark p-10">
        <div className="container relative w-full">
          <Image
            src={articleBg}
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
                <h1 className="text-[31px] leading-7 my-2 font-bold">
                  {title}
                </h1>
                <div className="flex flex-col justify-between md:flex-row text-primary mb-[29px]">
                  <p>{author}</p>
                  <p>{date}</p>
                </div>
              </div>
              <div>{content}</div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
