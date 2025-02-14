import Script from "next/script";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html>
      <head>
        {/*<Script*/}
        {/*  id="sender-script"*/}
        {/*  strategy="afterInteractive"*/}
        {/*  dangerouslySetInnerHTML={{*/}
        {/*    __html: `*/}
        {/*      (function (s, e, n, d, er) {*/}
        {/*        s['Sender'] = er;*/}
        {/*        s[er] = s[er] || function () {*/}
        {/*          (s[er].q = s[er].q || []).push(arguments)*/}
        {/*        }, s[er].l = 1 * new Date();*/}
        {/*        var a = e.createElement(n),*/}
        {/*            m = e.getElementsByTagName(n)[0];*/}
        {/*        a.async = 1;*/}
        {/*        a.src = d;*/}
        {/*        m.parentNode.insertBefore(a, m)*/}
        {/*      })(window, document, 'script', 'https://cdn.sender.net/accounts_resources/universal.js', 'sender');*/}
        {/*      sender('388caab0881672')*/}
        {/*    `,*/}
        {/*  }}*/}
        {/*/>*/}
      </head>
      <body>
        <div className="flex min-h-screen">
          <div className="hidden w-1/2 min-h-full items-center justify-center p-10 lg:flex bg-[url('/assets/images/affiliate/img-05.png')] bg-cover bg-top bg-no-repeat"></div>

          <div className="flex flex-1 flex-col items-center bg-white p-4 py-8 lg:justify-center lg:p-12 lg:py-0 ">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
};

export default Layout;
