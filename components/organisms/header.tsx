"use client";

import React from "react";
import Logo from "../atoms/logo";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import Button from "../atoms/button";
import Image from "next/image";
// import lightLogo from "/assets/logo-light.svg";

export default function Header() {
  const pathname = usePathname();

  const navlinks = [
    {
      label: "Home",
      path: "/",
    },
    {
      label: "About",
      path: "/about",
    },
    {
      label: "Services",
      path: "/services",
    },
    {
      label: "Case studies",
      path: "/case-studies",
    },
    {
      label: "products",
      path: "/products",
    },
    {
      label: "affiliates",
      path: "/affiliates",
    },
  ];
  return (
    <div className="bg-dark py-5 sticky top-0">
      <div className="container mx-auto text-white flex justify-between">
        <Logo />

        <ul className="flex items-center">
          {navlinks.map((nav, index) => (
            <li key={index}>
              <Link
                href={nav.path}
                className={cn(
                  "font-medium text-base text-[#B0B0B0] py-3 px-4 capitalize rounded-[78px] border border-transparent hover:text-white duration-150",
                  pathname === nav.path ? " border-primary text-white" : null
                )}
              >
                {nav.label}
              </Link>
            </li>
          ))}
        </ul>

        <Button label="Book a call" />
      </div>
    </div>
  );
}
