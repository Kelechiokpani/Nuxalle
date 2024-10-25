"use client";

import React, { useState } from "react";
import Logo from "../atoms/logo";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import Button from "../atoms/button";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navlinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Case studies", path: "/case-studies" },
    { label: "Products", path: "/products" },
    { label: "Affiliates", path: "/affiliates" },
  ];

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
      <div className="bg-dark py-5 sticky top-0 z-50">
        <div className="container flex justify-between items-center text-white">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation for screens lg and up */}
          <ul className="hidden lg:flex items-center space-x-6">
            {navlinks.map((nav, index) => (
                <li key={index}>
                  <Link
                      href={nav.path}
                      className={cn(
                          "font-medium text-base text-[#B0B0B0] py-3 px-4 capitalize rounded-[78px] border border-transparent hover:text-white duration-150",
                          pathname === nav.path ? "border-primary text-white" : null
                      )}
                  >
                    {nav.label}
                  </Link>
                </li>
            ))}
          </ul>

          {/* Mobile/Tablet Menu Toggle Button */}
          <div className="lg:hidden">
            <button onClick={toggleMenu} aria-label="Toggle menu">
              {/*{isOpen ? (*/}
              {/*    <AiOutlineClose className="w-8 h-8 text-white" />*/}
              {/*) : (*/}
              {/*    <AiOutlineMenu className="w-8 h-8 text-white" />*/}
              {/*)}*/}
              {isOpen ? (
                  <AiOutlineClose className="w-8 h-8 text-white transition-transform duration-300 transform rotate-180" />
              ) : (
                  <AiOutlineMenu className="w-8 h-8 text-white transition-transform duration-300 transform rotate-0" />
              )}
            </button>
          </div>

          {/* Mobile/Tablet Navigation for screens md and smaller */}
          {/*<div*/}
          {/*    className={cn(*/}
          {/*        "absolute top-20 left-0 w-full bg-dark text-white flex flex-col items-center py-8 space-y-6 lg:hidden transition-transform duration-500 ease-in-out transform",*/}
          {/*        isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"*/}
          {/*    )}*/}
          {/*>*/}
          {isOpen && (
              <ul style={{background:"rgba(93,172,252,0.43)"}}
                  className="absolute top-20 left-0 w-full text-white flex flex-col items-center space-y-6 py-8 lg:hidden transition-transform duration-500 ease-in-out transform">

                {navlinks.map((nav, index) => (
                    <li key={index}>
                      <Link
                          href={nav.path}
                          onClick={toggleMenu}
                          className={cn(
                              "font-medium text-lg text-black py-2 px-4 capitalize hover:text-white duration-150",
                              pathname === nav.path ? "text-white border-b border-primary" : null
                          )}
                      >
                        {nav.label}
                      </Link>
                    </li>
                ))}
              </ul>
          )}
          </div>
          {/* CTA Button for larger screens */}
          <div className="hidden lg:block">
            <Button label="Book a call" />
          </div>
        {/*</div>*/}
      </div>
  );
}
