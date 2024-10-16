import React from "react";

export const HeadingComponent = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) => {
  return (
    <>
      <div className="flex items-center justify-center mt-5 mb-2">
        <div className="h-[2px] w-8 bg-black"></div>
        <p className="font-medium text-xs px-1 text-primary">{title}</p>
        <div className="h-[2px] w-8 bg-black"></div>
      </div>
      <h3 className="font-bold text-2xl text-center">{subtitle}</h3>
    </>
  );
};
