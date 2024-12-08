"use client";

import React, { useState } from "react";
import { SiteLayout } from "@/components/layouts/website-layout";
import LetsChat from "@/components/molecules/lets-chat";
import Loader from "@/components/atoms/Loader";
import Image from "next/image";
import avatar from "../../public/assets/GroupAvatar.png";
import comingSoon from "../../public/assets/Coming-Soon.png";
import line from "../../public/assets/Line.png";
import { icons } from "@/public/assets/icons";

export default function Page() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validateEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!validateEmail.test(email)) {
      setError("Please enter a valid email address");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        console.log("You have successfully joined the waitlist!");
        setEmail("");
      } else {
        console.log("Failed to join the waitlist.");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteLayout>
      <div className="bg-dark pt-20">
        {/* Header */}
        <header>
          <div className="h-[350px] bg-dark flex flex-col justify-end pb-20 bg-[url('/assets/global-bg.png')] bg-cover">
            <div className="container flex flex-col gap-4 items-center">
              <Image src={avatar} alt="avatar" />
              <h1 className="text-white text-3xl font-bold text-center flex md:text-6xl lg:gap-4">
                Be the First to Experience the Future – Join Our Waitlist Now!
              </h1>
              <p className="text-center font-normal text-white max-w-xl">
                Join the waitlist to be among the first to experience
                Nucord&apos;s groundbreaking innovations. Get priority access to
                new features, exclusive updates, and special offers before
                anyone else.
              </p>
            </div>
          </div>
        </header>

        {/* Email Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center gap-3"
        >
          <div className="flex flex-col gap-4 md:flex-row">
            <input
              className="bg-[#303030] px-4 py-3  rounded-[16px] outline-0 text-white"
              type="text"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              className="bg-primary px-5 py-[10px] rounded-[8px] text-white"
              disabled={loading}
            >
              {loading ? <Loader color="#ffffff" size={15} /> : "Join Waitlist"}
            </button>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
        </form>

        {/* Coming soon design */}

        <div className="mt-20 mx-5 relative">
          <Image src={comingSoon} alt="coming soon" />
          <div className="flex justify-between flex-col items-center absolute bottom-5 w-full text-white gap-3 md:flex-row">
            <div className="flex items-center">
              <span>
                <Image src={line} alt="" />
              </span>
              <span>support@nuxalle.in</span>
            </div>
            <span className="flex items-center gap-2 text-sm">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-3 h-3 flex items-center justify-center"
              >
                {icons.linkedIn}
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-3 h-3 flex items-center justify-center"
              >
                {icons.x}
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-3 h-3 flex items-center justify-center"
              >
                {icons.instagram}
              </a>
            </span>
          </div>
        </div>

        {/* Lets Chat component */}
        <div className="mt-10">
          <LetsChat />
        </div>
      </div>
    </SiteLayout>
  );
}
