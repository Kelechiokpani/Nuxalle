import React from "react";
import { HeadingComponent } from "../HeadingComponent";
import Image from "next/image";

function OurWorkflow() {
  const workflow = [
    {
      tag: " consultation",
      desc: "We take the time to understand your vision, goals, and challenges so we can craft a roadmap that's as unique as your business",
    },

    {
      tag: " Strategy Development",
      desc: "  We combine innovation with practicality to design a roadmap that aligns with where you are now and where you want to go.",
    },

    {
      tag: " Implementation",
      desc: "With precision and agility, we launch your transformation initiatives, integrating new technologies and processes that    elevate your business..",
    },

    {
      tag: " Monitoring & Optimization",
      desc: " We continuously monitor, adapt, and optimize, making sure you're on track to achieve the best results and a tangible   return on your investment",
    },

    {
      tag: " Reporting & Analysis",
      desc: " Our team provides in-depth reporting and analysis, so you stay informed on progress and performance every step of the way.",
    },
  ];

  return (
    <div className="">
      <HeadingComponent
        title="HOW WE WORK"
        subtitle="Our Process Workflow"
        textSize="text-3xl"
        dashColor="bg-white"
        textColor="text-white"
      />

      <div className="grid grid-col-1 lg:grid-cols-2 gap-10 md:gap-32 pt-14 pb-14">
        <div className="flex flex-col gap-7 relative">
          <div className="absolute border-l border-primary top-0 bottom-0 left-7"></div>
          {workflow.map((flow, index) => (
            <div key={index} className="flex gap-8">
              <div className="bg-white border-2 border-primary rounded-full flex items-center justify-center w-14 h-14 z-10 shrink-0">
                <h1 className="text-primary font-bold text-[25px]">
                  0{index + 1}
                </h1>
              </div>

              <div className="flex flex-col gap-3.5">
                <h2 className="font-bold text-lg sm:text-xl capitalize">
                  {flow.tag}
                </h2>
                <p className="text-sm sm:text-base font-normal">{flow.desc}.</p>
              </div>
            </div>
          ))}
        </div>

        <div className="">
          <Image
            src="/assets/frame.png"
            alt=""
            width={392}
            height={719}
            className="m-auto"
          />
        </div>
      </div>
    </div>
  );
}

export default OurWorkflow;
