"use client";
import Image from "next/image";
import { useRouter } from "nextjs-toploader/app";
import React from "react";

export default function Logo({
  variation = "light",
  width = 170,
  height = 40,
}: {
  variation?: "light" | "dark";
  width?: number;
  height?: number;
}) {
  const router = useRouter();
  return (
    <button onClick={() => router.push("/")}>
      <Image
        src={
          variation.match("light")
            ? "/assets/logo-light.svg"
            : "/assets/logo-dark.svg"
        }
        width={width}
        height={height}
        alt="logo"
        draggable={false}
        priority
      />
    </button>
  );
}
