import { cn } from "@/lib/utils";
import React from "react";

export const HeadingComponent = ({
  title,
  subtitle,
  textSize = "text-2xl",
  textColor,
  dashColor,
}: {
  title: string;
  subtitle: string;
  textSize?: string;
  textColor?: string;
  dashColor?:string;
}) => {
  return (
    <div style={{padding:"6rem 0"}}>
      <div className="flex items-center justify-center mt-5 mb-2">
        <div className={cn("h-[2px] w-8 bg-black", dashColor)}></div>
        <p className="font-medium text-xs px-1 text-primary">{title}</p>
        <div className={cn("h-[2px] w-8 bg-black", dashColor)}></div>
      </div>
      <h3 className={cn(`font-bold ${textSize} text-center`, textColor)}>
        {subtitle}
      </h3>
    </div>
  );
};
