"use client";
import { useState } from "react";
import { Collapse } from "react-collapse";
import PageLayout from "@/components/layouts/page-layout";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import { icons } from "@/public/assets/icons";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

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
        "Nuxalle offers a comprehensive range of digital tech services, including website design and development, mobile app development, digital marketing, custom software solutions and digital strategy consulting. Our goal is to empower businesses to enhance their operations through innovative technology and expert execution.",
    },
    {
      question: "How long does it take for Nuxalle to complete a project?",
      answer:
        "The timeline for project completion varies based on the scope and complexity of the work. Generally, our projects can range from a few weeks to several months. During our initial consultation, we’ll provide a more accurate estimate tailored to your specific needs.",
    },
    {
      question: "What does Nuxalle's services cost?",
      answer:
        "Our pricing is determined by the type of services required and the project's complexity. We strive to offer competitive rates while ensuring high-quality deliverables. For a detailed quotation, please contact us directly to discuss your specific requirements.",
    },
    {
      question: "Who is Nuxalle's target audience?",
      answer:
        "We cater to businesses of all sizes across various industries.Our solutions are designed to address the unique challenges faced by businesses looking to leverage technology for growth and efficiency.",
    },
    {
      question: "How does Nuxalle ensure the quality of its services?",
      answer:
        "Quality is at the core of everything we do at Nuxalle. We adhere to strict testing protocols, incorporate client feedback throughout the project lifecycle, and continuously refine our methodologies to ensure we deliver top-notch products and services.",
    },
    {
      question: "Can Nuxalle help with digital strategy?",
      answer:
        "Yes! Our team of experts collaborates with clients to develop tailored digital strategies that align with their business goals. We assess current operations, identify opportunities for improvement, and recommend actionable steps to drive digital transformation.",
    },
    {
      question: "How does Nuxalle approach client collaboration?",
      answer:
        "We prioritize inclusive collaboration and maintain open lines of communication with our clients. This allows us to thoroughly understand their needs and ensure that our solutions align with their vision, fostering transparency and engagement throughout the process.",
    },
    {
      question: "What sets Nuxalle apart from competitors?",
      answer:
        "Nuxalle distinguishes itself through our commitment to excellence, innovation, and customer satisfaction. Our global team of experts brings a wealth of experience, enabling us to tackle complex challenges and deliver solutions that create meaningful impact.",
    },
    {
      question: "How can I get started with Nuxalle?",
      answer:
        "Getting started is easy! Simply reach out to us through our contact page. We’ll schedule a consultation to discuss your needs and how our services can help you achieve your business goals.",
    },
    {
      question: "What sets Nuxalle apart from competitors?",
      answer:
        "Nuxalle distinguishes itself through our commitment to excellence, innovation, and customer satisfaction. Our global team of experts brings a wealth of experience, enabling us to tackle complex challenges and deliver solutions that create meaningful impact.",
    },
    {
      question: "How can I get started with Nuxalle?",
      answer:
        "Getting started is easy! Simply reach out to us through our contact page. We’ll schedule a consultation to discuss your needs and how our services can help you achieve your business goals.",
    },
    {
      question: "Does Nuxalle offer ongoing support after project completion?",
      answer:
        "Absolutely! We provide ongoing support to ensure our solutions continue to meet your needs. Our team is always available for updates, maintenance, and any questions you may have after project delivery.",
    },
    {
      question: "How do you handle project changes or scope adjustments?",
      answer:
        "We understand that project requirements can evolve. If changes arise, we’ll assess the impact on the timeline and budget and work with you to adjust the project scope as needed. Clear communication ensures that expectations are aligned throughout the process.",
    },
    {
      question: "What is the process for onboarding new clients?",
      answer:
        "Our onboarding process begins with an initial consultation to understand your needs. After this, we conduct a thorough assessment, outline the project plan, and establish clear timelines and deliverables to ensure a smooth start to our collaboration.",
    },
    {
      question:
        "How can I stay updated with Nuxalle’s latest news and offerings?",
      answer:
        "To stay informed, subscribe to our newsletter or follow us on our social media platforms. We regularly share insights, updates, and industry trends to help businesses navigate the digital landscape.",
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

              <Collapse isOpened={openIndex === index}>
                <div>{data.answer}</div>
              </Collapse>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}