import PageLayout from "@/components/layouts/page-layout";
import LetsChat from "@/components/molecules/lets-chat";
import Team from "@/components/molecules/team";
import React from "react";

export default function Page() {
  return (
    <PageLayout
      header={{
        title: "Component Preview",
      }}
      chat={false}
    >
      <div className="py-20 container">
        <LetsChat />
        <Team />
      </div>
    </PageLayout>
  );
}
