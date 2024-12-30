"use client";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import React from "react";
import styled from "styled-components";

const Section5 = () => {
  const content: any = [
    {
      title: "Comprehensive",
      titleColor: "#0778FD",
      content: [
        "We employ in-depth examination",
        "of your business model and",
        "provide comprehensive, yet",
        "cost-effective solutions.",
      ],
    },
    {
      title: "Committed Timelines",
      titleColor: "#0778FD",
      content: [
        "We take pride in our ability to",
        "work within deadlines while",
        "consistently exceeding client expectations",
      ],
    },
    {
      title: "Quality Services",
      titleColor: "#0778FD",
      content: [
        "With a team led by a strong",
        "growth mindset, you can expect.",
        "nothing less than excellence in",
        "our approach and quality in our services",
      ],
    },
    {
      title: "Customized Solution",
      titleColor: "#0778FD",
      content: [
        "Our solutions and services are",
        "tailored to specifically meet",
        "client needs and provide desired results",
      ],
    },
    {
      title: "Strategic Approach",
      titleColor: "#0778FD",
      content: [
        "hrough research and expertise",
        "our solution-oriented",
        "consultants provide strategic",
        "approaches that our clients can",
        "to effectively succeed in a competitive industry",
      ],
    },
    {
      title: "Flexible Pricing",
      titleColor: "#0778FD",
      content: [
        "With Nuxalle, you can expect",
        "high-quality services at flexible",
        "and budget-friendly rates, all",
        "while achieving optimal results and productivity",
      ],
    },
  ];

  const title = "What Makes Us Diffrent";
  const subtitle = "Our Unique Approach to Innovation and Impact";

  return (
    <div
      className="gap-8 flex justify-center items-center lg:mt-20 "
      style={{ background: "#1A1A1A", color: "#fff", fontSize: "16px" }}
    >
      <div className="space-y-6 py-10 container">
        <HeadingComponent
          title={title}
          subtitle={subtitle}
          dashColor="bg-white"
        />
        <div
          className="lg:mt-20 grid grid-cols-1 md:grid-cols-2 gap-10"
          style={{ marginTop: "6rem" }}
        >
          {content.map((section: any, index: any) => (
            <ResponsiveDiv key={index} className="lg:p-4 lg:pl-40">
              <h2
                className="text-3xl font-bold mb-8"
                style={{ color: section.titleColor }}
              >
                {section.title}
              </h2>
              <p className="text-muted-foreground mb-8 ax-w-lg mx-auto">
                {section?.content?.map((paragraph: any, idx: number) => (
                  <span key={idx} className="text-muted-foreground mb-3">
                    {paragraph}
                  </span>
                ))}
              </p>
            </ResponsiveDiv>
          ))}
        </div>
      </div>
    </div>
  );
};

const ResponsiveDiv = styled.div`
  padding-left: 10rem;

  @media (max-width: 1024px) {
    padding-left: 2rem;
  }
`;

export default Section5;
