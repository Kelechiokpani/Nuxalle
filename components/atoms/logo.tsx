import Image from "next/image";
import React from "react";

export default function Logo({
  variation = 'light',
  width = 170,
  height = 40,
}: {
  variation?: "light" | "dark";
  width?: number;
  height?: number;
}) {
  return (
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
  );
}
