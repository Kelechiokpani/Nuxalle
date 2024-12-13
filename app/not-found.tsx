import React from "react";
import { SiteLayout } from "@/components/layouts/website-layout";
import { ComingSoonOr404 } from "@/components/molecules/ComingSoonOr404";

export default function page() {
  return (
    <SiteLayout>
      <div>
        <ComingSoonOr404 type="404" />
      </div>
    </SiteLayout>
  );
}
