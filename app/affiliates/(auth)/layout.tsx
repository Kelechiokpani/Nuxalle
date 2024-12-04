import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen">
        <div className="hidden w-1/2 min-h-full items-center justify-center p-10 lg:flex bg-[url('/assets/images/affiliate/img-05.png')] bg-cover bg-top bg-no-repeat"></div>

        <div className="flex flex-1 flex-col items-center bg-white p-4 py-10 lg:justify-center lg:p-12 lg:py-0">
            {children}
        </div>
    </div>
  );
};

export default Layout;