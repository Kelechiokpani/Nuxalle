"use client";
import { useState } from "react";
import PageLayout from "@/components/layouts/page-layout";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import { icons } from "@/public/assets/icons";

export default function Page() {
  // State Management
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  //   Handle Toggle
  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  //   Passed Props
  const title = "FREQUENTLY ASKED QUESTIONS";
  const subtitle = "You Asked, We Answered";
  const textSize = "text-4xl";

  // FAQ DATA
  const faqData = [
    {
      question: "What services does Nuxalle offer?",
      answer:
        "Nuxalle offers a comprehensive range of digital tech services, including website design and development, mobile app development, digital marketing, SEO optimization, and custom software solutions.",
    },
    {
      question: "What industries does Nuxalle serve?",
      answer:
        "Nuxalle serves various industries including healthcare, finance, e-commerce, and education.",
    },
    {
      question: "How long does it take for Nuxalle to complete a project?",
      answer:
        "Project timelines vary based on complexity, typically ranging from a few weeks to several months.",
    },
    {
      question: "What does Nuxalle's services cost?",
      answer:
        "Costs depend on the specific services needed and project requirements. Contact us for a quote.",
    },
  ];
  return (
    <PageLayout
      header={{
        title: "Frequently Asked Question",
        sub_title:
          "Have questions? We are here with clear answers to guide you every step of the way",
      }}
      chat={true}
    >
      <div className="py-20 container">
        <div className="mb-16">
          <HeadingComponent
            title={title}
            subtitle={subtitle}
            textSize={textSize}
          />
        </div>

        {/* FAQ Section */}

        <div className="max-w-[900px] mx-auto">
          {faqData.map((data, index) => (
            <div
              key={index}
              className="border border-primary rounded mb-5 px-5 py-[30px] "
            >
              <section
                onClick={() => handleToggle(index)}
                className="flex items-center justify-between cursor-pointer"
              >
                <div className=" text-lg md:text-xl font-medium mb-3">
                  {data.question}
                </div>
                <div>
                  {openIndex === index ? icons.upCaret : icons.downCaret}
                </div>
              </section>
              {openIndex === index && <div>{data.answer}</div>}
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
