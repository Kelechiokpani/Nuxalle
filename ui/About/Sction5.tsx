import Text_Card from "@/components/molecules/Text-card";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import React from "react";

const Section5 = () => {
  const content = [
    {
      title: "Comprehensive",
      content:
        "We employ in-depth examination of your business model and provide comprehensive, yet cost-effective solutions.",
      titleColor: "#0778FD", // Example color
    },
    {
      title: "Committed Timelines",
      content:
        "We take pride in our ability to work within deadlines while consistently exceeding client expectations",

      titleColor: "#0778FD", // Example color
    },
    {
      title: "Quality Services",
      content:
        "With a team led by a strong growth mindset, you can expect. nothing less than excellence in our approach and quality in our services",
      titleColor: "#0778FD", // Example color
    },
    {
      title: "Customized Solution",
      content:
        "Our solutions and services are tailored to specifically meet client needs and provide desired results",
      titleColor: "#0778FD",
    },
    {
      title: "Strategic Approach",
      content:
        "Through research and expertise, our solution-oriented consultants provide strategic approaches that our clients can use to effectively succeed in a competitive industry",
      titleColor: "#0778FD",
    },
    {
      title: "Flexible Pricing",
      content:
        "With Nuxalle, you can expect high-quality services at flexible and budget-friendly rates, all while achieving optimal results and productivity",
      titleColor: "#0778FD",
    },
  ];

  const title = "What Makes Us Diffrent";
  const subtitle = "Our Unique Approach to Innovation and Impact";

  return (
    <div
      className="gap-8 flex justify-center items-center  "
      style={{ background: "#1A1A1A", color: "#fff", fontSize: "16px" }}
    >
      <div className="space-y-6 py-10 container">
        <HeadingComponent title={title} subtitle={subtitle} dashColor="bg-white" />
        <div className="">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-6">
            {/*<div className="flex flex-col md:flex-row justify-between p-6 lg:p-28 pt-10">*/}
            {content.map((section, index) => (
              <div
                key={index}
                // className="md:w-1/2 mb-6 md:mb-0 lg:p-8"
                className="lg:p-8"
              >
                <h2
                  className="text-3xl font-bold mb-8"
                  style={{ color: section.titleColor }}
                >
                  {section.title}
                </h2>
                <p className="text-muted-foreground mb-8 ax-w-lg mx-auto">
                  {section.content}{" "}
                </p>
              </div>
            ))}
          </div>{" "}
        </div>
      </div>
    </div>
  );
};

export default Section5;
