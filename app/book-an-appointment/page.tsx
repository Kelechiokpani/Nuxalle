"use client";

import PageLayout from "@/components/layouts/page-layout";
import LatestPosts from "@/components/molecules/home/latest-posts";
import React from "react";
import { InlineWidget } from "react-calendly";
import ContactUsForm from "@/components/molecules/affiliate/forms/ContactUsForm";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

export default function Page() {
  return (
    <PageLayout
      chat={false}
      header={{
        title: "Book your call",
        sub_title: "Interact with our team and get a quick response",
      }}
    >
        <div className="container py-20 space-y-10">


            <div className="">
                <InlineWidget url="https://calendly.com/nuxalle-inc/30min"/>
            </div>

            {/*<div className="w-full ">*/}
            {/*    <iframe*/}
            {/*        src="https://calendly.com/nuxalle-inc/30min"*/}
            {/*        className="w-full  h-[600px]  border-none"*/}
            {/*        scrolling="yes"*/}
            {/*    ></iframe>*/}
            {/*</div>*/}

            <LatestPosts
                theme="light"
                dashColor="bg-black"
                textColor="text-black"
            />
        </div>

    </PageLayout>
  );
}
