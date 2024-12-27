"use client";

// import React, { useEffect, useState } from "react";
import Button from "../atoms/button";
import { useRouter } from "nextjs-toploader/app";

function IntroducingNucord() {
  const router = useRouter();
//   const [isLargeScreen, setIsLargeScreen] = useState(
//     typeof window !== "undefined" && window.innerWidth >= 1204
//   );

//   useEffect(() => {
//     const handleResize = () => {
//       setIsLargeScreen(window.innerWidth >= 1204);
//     };

//     window.addEventListener("resize", handleResize);

//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

  return (
    <div
    //   style={
    //     isLargeScreen
    //       ? {
    //           backgroundImage:
    //             "url('/assets/images/intro-left.png'), url('/assets/images/intro-right.png')",
    //           backgroundPosition: "left center, right center",
    //           backgroundRepeat: "no-repeat",
    //         }
    //       : {}
    //   }
      className="relative bg-[#EEF0FF] rounded-[24px] py-12 px-6 sm:pt-24 sm:pb-24 overflow-hidden bg-no-repeat bg-contain 
      xl:bg-[url('/assets/images/intro-left.png'),url('/assets/images/intro-right.png')] xl:[background-position:left_center,right_center]"
    >
      <div className="w-full flex flex-col justify-center items-center text-center sm:max-w-[535px] m-auto">
        <h3 className="font-[500] text-base text-black">Introducing</h3>
        <h1 className="font-bold text-5xl text-black">Nucord</h1>
        <p className="text-base font-normal text-dark mt-2">
          Simplified Sales and Inventory Management
        </p>
        <p className="font-normal text-base text-[#667085] mt-6 mb-10">
          Nucord is a comprehensive sales and inventory management app designed
          for small and medium-sized enterprises (SMEs) in Nigeria and across
          Africa. As a pivotal tool for modernising business operations, Nucord
          aims to enhance the efficiency, accuracy, and strategic capabilities
          of SMEs by integrating a suite of robust features designed to
          streamline inventory tracking, sales management, and overall business
          performance.
        </p>
        <Button
          label="Join Waitlist"
          className="bg-transparent text-primary border-2 border-primary font-bold hover:text-white"
          onClick={() => router.push("/nucord")}
        />
      </div>
    </div>
  );
}

export default IntroducingNucord;
