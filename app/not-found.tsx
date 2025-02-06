import React from "react";
import { SiteLayout } from "@/components/layouts/website-layout";
import { ComingSoonOr404 } from "@/components/molecules/ComingSoonOr404";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

export default function page() {
  return (
    <SiteLayout>
      <div className="bg-dark px-6">
        <ComingSoonOr404 type="404" />
      </div>
    </SiteLayout>
  );
}
