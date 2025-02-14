"use client";

import React, { useEffect, useState } from "react";
import { SiteLayout } from "@/components/layouts/website-layout";
import LetsChat from "@/components/molecules/lets-chat";
import Loader from "@/components/atoms/Loader";
import Image from "next/image";
import avatar from "../../public/assets/GroupAvatar.png";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/ReactToastify.css";
import MailerLiteForm from "@/components/molecules/mailerlite-form";
import {Input} from "@/components/ui/input";
import Button from "@/components/atoms/button";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

export default function Page() {

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = async () => {
    if (!email) {
      setMessage("Please enter a valid email.");
      return;
    }

    setLoading(true);
    setMessage("");

    const response = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();
    setLoading(false);

    if (response.ok) {
      setSubscribed(true);
      setMessage("Thank you for joining our waitlist! You're now at the forefront of innovation!!");
      setEmail("");

      setTimeout(() => {
        setSubscribed(false);
        // setEmail("");
        setMessage("");
      }, 10000);
    } else {
      setMessage(data?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <SiteLayout>
      <div className=" bg-dark pt-20 px-5">
        <div className="bg-dark flex flex-col bg-[url('/assets/global-bg.png')] bg-cover">
          <div className="w-full max-w-[1022px] mx-auto flex flex-col gap-9 items-center">
            <Image src={avatar} alt="avatar" />
            <h1 className="text-white text-3xl font-bold text-center md:text-6xl w-full max-w-[759px] ">
              Be the First to Experience the Future – Join Our Waitlist Now!
            </h1>
            <p className="text-center font-normal text-white text-xl md:text-2xl">
              Join the waitlist to be among the first to experience
              Nucord&apos;s groundbreaking innovations. Get priority access to
              new features, exclusive updates, and special offers before anyone
              else.
            </p>

            {message ? (<p className="text-1xl text-white font-bold">{message}</p>): (
                <div className="flex flex-col md:flex-row gap-4 items-center w-full md:w-auto">
                  <Input
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      placeholder="Enter your email"
                      className="bg-white border-none h-12 w-full md:w-[262px]"
                      disabled={subscribed}
                  />
                  <Button
                      onClick={subscribe}
                      disabled={loading || subscribed}
                      label={loading ? "Please wait..." : subscribed ? "Joined Nuxalle!" : "Join Waitlist"}
                      // className="w-full md:w-auto"
                      className={`w-full md:w-auto h-12 px-4 rounded ${
                          loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
                      }`}
                  />
                </div>
            )}

            {/* Email Form */}
            {/* <form
              onSubmit={handleSubmit}
              className="flex flex-col items-center gap-3 w-full max-w-[617px]"
            >
              <div className="flex flex-col gap-4 md:flex-row  w-full">
                <input
                  className="bg-[#303030] px-4 py-3 rounded-xl outline-0 text-white flex-grow"
                  type="text"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <button
                  className="bg-primary px-5 py-[10px] rounded-[8px] text-white shrink-0"
                  disabled={loading}
                >
                  {loading ? (
                    <Loader color="#ffffff" size={15} />
                  ) : (
                    "Join Waitlist"
                  )}
                </button>
                <ToastContainer theme="dark" transition={Bounce} />
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
            </form> */}
            {/*<MailerLiteForm formId="28CUc9" />*/}
            {/* <div className="ml-embedded" data-form="28CUc9" />; */}
          </div>
        </div>

        {/* Coming soon design */}

        <div className="mt-20 mx-5 my-10 container">
          <Image
            src={"/assets/Coming-Soon.png"}
            alt="coming soon"
            height={252}
            width={1300}
          />
        </div>

        {/* Lets Chat component */}
        <LetsChat />
      </div>
    </SiteLayout>
  );
}
