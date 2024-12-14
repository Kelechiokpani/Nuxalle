"use client";

import Button from "@/components/atoms/button";
import { icons } from "@/public/assets/icons";
import Image from "next/image";
import { useRouter } from "nextjs-toploader/app";
import React from "react";
import { ReactTyped } from "react-typed";

function HeroSession() {
  const router = useRouter();
  return (
    <div className="bg-dark pb-40 pt-20">
      <section className="container">
        <div className="flex flex-col lg:flex-row gap-12 items-center w-full">
          <div className="w-full lg:w-1/2">
            <div className="text-white">
              <h2 className="relative ml-[45px] mb-4 text-sm font-[500] text-primary before:absolute before:bg-white before:left-[-45px] before:top-1/2 before:transform before:-translate-y-1/2 before:w-[38px] before:h-0.5 before:mr-8 ">
                Welcome to Nuxalle
              </h2>
              <h1 className="text-[28px] leading-[30px] md:text-[40px] md:leading-[48px] xl:text-[50px] xl:leading-[70px] mb-6 font-bold capitalize">
                We provide{" "}
                <span className="text-primary">digital solution </span> for{" "}
                <span className="text-primary">
                  <ReactTyped
                    strings={[
                      "Improved Visibility",
                      "Enhanced Performance",
                      "Optimized Results",
                    ]}
                    typeSpeed={100}
                    backSpeed={100}
                    backDelay={3000}
                    loop
                  />
                </span>
              </h1>
              <p className="font-normal sm:text-base text-[#B0B0B0] mb-10">
                We are a digital transformation company harnessing the power of
                technology to redefine the way businesses operate.With a
                globally distributed team of passionate experts we collaborate
                closely with clients around the world to tackle real challenges
                head-on. Our passion lies in developing and offering products
                and services that solve real-world challenges, empowering
                businesses to thrive in a digital-first landscape.
              </p>
              <Button
                label="Book a Call"
                className="lg:hidden mr-6"
                onClick={() => router.push("/book-an-appointment")}
              />
              <Button
                label="Contact Us"
                className="border border-primary bg-transparent lg:bg-primary"
                onClick={() => router.push("/contact")}
              />
              
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <div className="relative max-w-[275px] h-[362px] sm:max-w-[474px] sm:h-[600px] m-auto rounded-[23px] object-cover before:absolute before:border-2 before:border-primary before:h-full before:w-full before:rounded-[23px] before:-right-[25px] sm:before:-right-[35px] before:top-[24px]">
                <Image
                  src="/assets/images/home/img-01.png"
                  alt="home hero"
                  fill
                  className="object-cover rounded-[23px]"
                />

                <div className="flex items-center gap-2 sm:gap-3 bg-white py-2.5 px-3 rounded-[8px] absolute top-[21px] -left-[25px] sm:top-[45px] lg:-left-[32px] lg:top-[35px] xl:-left-[75px]">
                  {icons.bulb}

                  <div className="flex-1">
                    <h2 className="text-xs sm:font-[500] sm:text-base text-dark">
                      At Nuxalle, We Reimagine <br /> What is Possible{" "}
                    </h2>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 bg-white py-2.5 px-3 rounded-[8px] absolute bottom-[30px] -left-[25px] md:bottom-[30px] lg:-left-[32px] xl:-left-[75px]">
                  {icons.flash}

                  <div className="flex-1">
                    <h2 className="text-xs sm:font-[500] sm:text-base text-dark">
                      We always deliver <br /> faster than Expected
                    </h2>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 bg-white py-2.5 px-3 rounded-[8px] absolute top-[160px] -right-[35px] sm:-right-[65px] sm:top-[230px] lg:-right-[60px] xl:-right-[70px]">
                  {icons.cube}
                  <div className="flex-1">
                    <h2 className="text-xs sm:font-[500] sm:text-base text-dark">
                      We Think Like there is no <br /> Box
                    </h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HeroSession;
