import { icons } from "@/public/assets/icons";
import React from "react";
import Button from "../atoms/button";
import Logo from "../atoms/logo";
import Link from "next/link";
import { Input } from "../ui/input";

export default function Footer() {
  const socialLinks = [
    {
      icon: icons.linkedIn,
      link: "https://linkedin.com",
    },
    {
      icon: icons.facebook,
      link: "https://facebook.com",
    },
    {
      icon: icons.x,
      link: "https://x.com",
    },
    {
      icon: icons.instagram,
      link: "https://instagram.com",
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
          path: "/affiliate",
        },
      ],
    },
    {
      header: "Legal",
      links: [
        {
          label: "terms & condition ",
          path: "/",
        },
        {
          label: "Privacy policy",
          path: "/",
        },
      ],
    },
    {
      header: "resources",
      links: [
        {
          label: "blog",
          path: "/blog",
        },
        {
          label: "FAQ",
          path: "/faq",
        },
      ],
    },
  ];
  return (
    <div className="bg-dark">
      <div className="container mx-auto">
        <div className="space-y-10 py-10">
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <h1 className="text-white font-bold text-2xl">
                Let&apos;s stay in touch!
              </h1>
              <p className="font-normal text-sm text-white">
                We&apos;ll send you a nice letter once per week. No Spam.
              </p>
            </div>
            <div className="flex gap-4">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white border-none h-12 w-[262px]"
              />
              <Button label="subscribe" />
            </div>
          </div>
          <div className="flex justify-between">
            <div className="space-y-3">
              <Logo />
              <p className="text-white font-semibold">
                Reimagine what is possible
              </p>
            </div>
            <div className="flex gap-16">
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
        <div className="border-t py-7 flex items-center justify-between">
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
