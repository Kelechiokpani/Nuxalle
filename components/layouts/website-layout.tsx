import React from "react";
import Header from "../organisms/header";
import Footer from "../organisms/footer";
import Script from "next/script";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
        {/*<Script*/}
        {/*  id="mailerlite-script"*/}
        {/*  strategy="afterInteractive"*/}
        {/*  dangerouslySetInnerHTML={{*/}
        {/*    __html: `*/}
        {/*      (function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[])*/}
        {/*      .push(arguments);},l=d.createElement(e),l.async=1,l.src=u,*/}
        {/*      n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})*/}
        {/*      (window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');*/}
        {/*      ml('account', '1327222');*/}
        {/*    `,*/}
        {/*  }}*/}
        {/*/>*/}
      </head>
      <body>
        <main className="">
          <Header />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}
