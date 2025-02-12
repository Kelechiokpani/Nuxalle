import type { Metadata } from "next";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import { Plus_Jakarta_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import { baseUrl } from "@/util/api";
import { useEffect } from "react";
import Script from "next/script";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nuxalle | Redefining Digital Innovation for Business Acceleration",
  description:
    "Discover Nuxalle's cutting-edge digital solutions designed to empower business with innovative strategies and transformative technology solutions. Achieve scalable growth and dominate your market with Nuxalle.",
  keywords:
    "digital innovation, business acceleration, digital transformation, business solutions",
  robots: "index, follow",
  openGraph: {
    type: "website",
    url: "https://www.nuxalle.com",
    title: "Nuxalle | Redefining Digital Innovation for Business Acceleration",
    description:
      "Discover Nuxalle's cutting-edge digital solutions designed to empower business with innovative strategies and transformative technology solutions. Achieve scalable growth and dominate your market with Nuxalle.",
    images: [
      {
        url: "https://nuxalle.com/assets/images/og-image.jpg", // Replace with your image URL
        alt: "Nuxalle - Digital Innovation",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href={`${baseUrl}/wp-content/themes/your-theme/style.css`}
        />
        {/* <meta
          name="google-site-verification"
          content="7qtBks8BPeOmymFIn0LrMLQennXtnKmxBz0oRYWZ_mE"
        /> */}
        <Script
          id="sender-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function (s, e, n, d, er) {
                s['Sender'] = er;
                s[er] = s[er] || function () {
                  (s[er].q = s[er].q || []).push(arguments)
                }, s[er].l = 1 * new Date();
                var a = e.createElement(n),
                    m = e.getElementsByTagName(n)[0];
                a.async = 1;
                a.src = d;
                m.parentNode.insertBefore(a, m)
              })(window, document, 'script', 'https://cdn.sender.net/accounts_resources/universal.js', 'sender');
              sender('388caab0881672')
            `,
          }}
        />

        <Script
          id="mailerlite-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,e,u,f,l,n){
              w[f]=w[f]||function(){(w[f].q=w[f].q||[]).push(arguments);
              }, l=d.createElement(e), l.async=1,l.src=u, n=d.getElementsByTagName(e)[0], n.parentNode.insertBefore(l,n);
              }) (window,document,'script','https://assets.mailerlite.com/js/universal.js','ml'); ml('account', '1327222');
            `,
          }}
        />
      </head>
      <body className={cn(`antialiased overflow-x-hidden`, jakarta.className)}>
        <NextTopLoader
          color="#1868DB"
          initialPosition={0.08}
          crawlSpeed={200}
          height={2}
          crawl={true}
          showSpinner={true}
          easing="ease"
          speed={200}
          shadow="0 0 10px #2299DD,0 0 5px #2299DD"
        />
        {children}
      </body>
    </html>
  );
}
