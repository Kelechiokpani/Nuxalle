"use client"
import { icons } from "@/public/assets/icons";
import React, {useState} from "react";
import Button from "../atoms/button";
import Logo from "../atoms/logo";
import Link from "next/link";
import { Input } from "../ui/input";
import MailerLiteForm from "../molecules/mailerlite-form";

export default function Footer() {
  const socialLinks = [
    {
      icon: icons.linkedIn,
      link: "https://www.linkedin.com/company/nuxalle/",
    },
    {
      icon: icons.tiktok,
      link: "https://www.tiktok.com/@nuxalle",
    },
    {
      icon: icons.facebook,
      link: "https://web.facebook.com/nuxalle",
    },
    {
      icon: icons.x,
      link: "https://x.com/nuxalle",
    },
    {
      icon: icons.instagram,
      link: "https://www.instagram.com/nuxalle/",
    },
  ];
  const footerLinks = [
    {
      header: "Quick links",
      links: [
        {
          label: "about us",
          path: "/about",
        },
        {
          label: "services",
          path: "/services",
        },
        {
          label: "affiliate",
          path: "/affiliates",
        },
      ],
    },
    {
      header: "Legal",
      links: [
        {
          label: "terms & condition ",
          path: "/privacy-policy",
        },
        {
          label: "Privacy policy",
          path: "/privacy-policy",
        },
      ],
    },
    {
      header: "resources",
      links: [
        {
          label: "contact us",
          path: "/contact",
        },
        {
          label: "blog",
          path: "/blog",
        },
        {
          label: "Faq",
          path: "/faq",
        },
      ],
    },
  ];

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

    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();
    setLoading(false);

    if (response.ok) {
      setSubscribed(true);
      setMessage(data?.message);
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
    <div className="bg-dark">
      <div className="container mx-auto px-4">
        <div className="space-y-10 py-10">
          <div className="flex flex-col md:flex-row justify-between items-center md:space-y-0 space-y-6">
            <div className="space-y-2 text-center md:text-left">
              <h1 className="text-white font-bold text-2xl">
                Let&apos;s stay in touch!
              </h1>
              <p className="font-normal text-sm text-white">
                We&apos;ll send you a news letter per week. No Spam.
              </p>
            </div>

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
                      label={loading ? "Please wait..." : subscribed ? "Subscribed!" : "Subscribe"}
                      // className="w-full md:w-auto"
                      className={`w-full md:w-auto h-12 px-4 rounded ${
                          loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
                      }`}
                  />
                </div>
            )}


            {/*<MailerLiteForm formId="vHYSlI" />*/}
          </div>

          <div className="flex flex-col md:flex-row justify-between space-y-10 md:space-y-0">
            <div className="space-y-3">
              <Logo/>
              <p className="text-white font-semibold">
                Reimagine what is possible
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-16">
              {footerLinks.map((column, index) => (
                  <div key={index} className="flex flex-col gap-5">
                    <h1 className="font-bold text-white text-xl capitalize">
                    {column.header}
                  </h1>
                  <div className="flex flex-col gap-4">
                    {column.links.map((link, index) => (
                      <Link
                        key={index}
                        href={link.path}
                        className="font-normal text-[#B0B0B0] hover:text-white capitalize text-base duration-150"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t py-7 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <p className="font-normal text-white text-sm">
            © {new Date().getFullYear()} Nuxalle. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                className="hover:rotate-6 duration-200 hover:scale-110"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
