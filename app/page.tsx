import { SiteLayout } from "@/components/layouts/website-layout";
import Image from "next/image";

export default function Home() {
  return (
    <SiteLayout>
      <div className="border h-80 py-10">
        <div className="container mx-auto">Home page</div>
      </div>
    </SiteLayout>
  );
}
