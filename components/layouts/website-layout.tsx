import React from "react";
import Header from "../organisms/header";
import Footer from "../organisms/footer";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="">
      <Header />
      {children}
      <Footer />
    </main>
  );
}
