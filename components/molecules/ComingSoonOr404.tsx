"use client";
import { useRouter } from "nextjs-toploader/app";
import React from "react";
import Image from "next/image";
import notFound from "../../public/assets/404.png";
import Button from "../atoms/button";
import { ScrollIndicator } from "./ScrollIndicator";

type PageType = "404" | "coming-soon";

interface ComingSoonOr404Props {
  type: PageType;
}

export const ComingSoonOr404: React.FC<ComingSoonOr404Props> = ({ type }) => {
  const router = useRouter();

  const is404 = type === "404";

  return (
    <div className="bg-dark flex flex-col items-center">
      <div>
        {is404 ? (
          <Image src={notFound} alt="" />
        ) : (
          <h1 className="text-[70px] md:text-[90px] lg:text-[130px] text-center font-bold text-white">
            Coming Soon
          </h1>
        )}
      </div>
      <div className=" space-y-2 text-center">
        <h1 className="font-bold text-[60px] text-[#F5F5F5]">
          {is404 ? "Ooops" : ""}
        </h1>
        <div className="text-[20px] text-[#FFDBBB]  md:text-[25px]">
          {is404 ? (
            <p>Oh, you must be lost there is no such page</p>
          ) : (
            <div className="mt-14 mb-10">
              <ScrollIndicator />
            </div>
          )}
        </div>
      </div>
      <div className="mt-10 mb-5">
        <Button
          label="Go Back To Hompage"
          className="w-full"
          onClick={() => router.push("/")}
        />
      </div>
    </div>
  );
};
