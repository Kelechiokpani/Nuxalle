import PageLayout from "@/components/layouts/page-layout";
import React from "react";
import Section2 from "@/ui/About/Sction2";
import Section3 from "@/ui/About/Sction3";
import Section5 from "@/ui/About/Sction5";
import TeamMate from "@/components/molecules/team";
import Section4 from "@/ui/About/Sction4";
import Section1 from "@/ui/About/Section1";

export default function Page() {
  return (
    <PageLayout
      header={{
        title: "About Us",
        sub_title:
          "We are helping real people build brands and businesses that matter.",
      }}
    >
      {/*<div className="p-20">About page content here</div>*/}
        <Section1/>
        <Section2/>
        <Section3/>
        <Section4/>
        <Section5/>
        <TeamMate/>
    </PageLayout>
  );
}
