import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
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
  dashColor?: string;
}) => {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.5 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center justify-center mt-5 mb-2"
      >
        <div className={cn("h-[2px] w-8 bg-black", dashColor)}></div>
        <p className="font-medium text-xs px-1 text-primary">{title}</p>
        <div className={cn("h-[2px] w-8 bg-black", dashColor)}></div>
      </motion.div>
      <motion.h3
        initial={{ opacity: 0, x: 30 }}
        transition={{ duration: 0.5 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className={cn(`font-bold ${textSize} text-center`, textColor)}
      >
        {subtitle}
      </motion.h3>
    </div>
  );
};
