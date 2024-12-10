"use client";

import PageLayout from "@/components/layouts/page-layout";
import LatestPosts from "@/components/molecules/home/latest-posts";
import React from "react";
import { InlineWidget } from "react-calendly";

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
          <InlineWidget url="https://calendly.com/savicss/book-a-consulation-with-us" />
        </div>
        <LatestPosts
          theme="light"
          dashColor="bg-black"
          textColor="text-black"
        />
      </div>
    </PageLayout>
  );
}
