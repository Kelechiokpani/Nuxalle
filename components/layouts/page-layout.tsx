import React from "react";
import { SiteLayout } from "./website-layout";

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
      <div className="h-[350px] bg-dark flex flex-col justify-end pb-20">
        <div className="container mx-auto flex flex-col gap-4 items-center">
          <h1 className="text-white text-6xl font-bold text-center">
            {header.title}
          </h1>
          <p className="text-center font-normal text-white">
            {header.sub_title}
          </p>
        </div>
      </div>
      {children}

      {chat ? (
        <div className="bg-dark py-16">
          <div className="container mx-auto bg-primary rounded-xl">
            <h1 className="text-white text-4xl text-center">
              lets chat component
            </h1>
          </div>
        </div>
      ) : null}
    </SiteLayout>
  );
}
