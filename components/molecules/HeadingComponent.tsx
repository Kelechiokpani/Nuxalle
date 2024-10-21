import React from "react";

export const HeadingComponent = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) => {
  return (
    <div style={{marginBottom:"8rem", marginTop:"5rem"}} className="m-8">
      <div className="flex items-center justify-center mt-5 mb-2">
        <div className="h-[2px] w-8 bg-black mt-1"></div>
        <p className="font-medium text-md px-2 text-primary">{title}</p>
        <div className="h-[2px] w-8 bg-black mt-1"></div>
      </div>
      <h3 className="font-bold text-3xl text-center">{subtitle}</h3>
    </div>
  );
};
