"use client";
import { SiteLayout } from "@/components/layouts/website-layout";
import Hero from "@/components/molecules/affiliate/Hero";
import StepByStep from "@/components/molecules/affiliate/StepByStep";
import OurOffer from "@/components/molecules/affiliate/OurOffer";
import Feedback from "@/components/molecules/affiliate/Feedback";
import Counter from "@/components/molecules/affiliate/Counter";


type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";


export default function Page() {
  return (
    <SiteLayout>
      <main className="">
        <Hero />
        <StepByStep />
        <OurOffer />
        <Feedback />
        <Counter />
      </main>
    </SiteLayout>
  );
}
