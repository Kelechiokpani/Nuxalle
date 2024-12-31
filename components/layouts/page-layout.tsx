import React from "react";
import { SiteLayout } from "./website-layout";
import LetsChat from "../molecules/lets-chat";
import vector from "../../public/assets/Vector.png";
import Image from "next/image";

export default function PageLayout({
  children,
  chat = true,
  header = { title: "Default Title", sub_title: "Default sub_title here" },
}: {
  children: React.ReactNode;
  chat?: boolean;
  header?: {
    title?: string;
    sub_title?: string;
  };
}) {
  return (
    <SiteLayout>
      <div className="md:h-[350px] h-[35vh] bg-dark flex flex-col justify-end pb-20 bg-[url('/assets/global-bg.png')] bg-cover">
        <div className="container flex flex-col gap-4 items-center">
          <h1 className="text-white text-4xl font-bold text-center flex md:text-6xl lg:gap-4">
            {header.title} <Image src={vector} alt="vector" className="mb-9" />
          </h1>
          <p className="text-center font-normal text-white max-w-xl">
            {header.sub_title}
          </p>
        </div>
      </div>
      {children}

      {chat ? (
        <div className="bg-dark py-16">
          <LetsChat />
        </div>
      ) : null}
    </SiteLayout>
  );
}
