import { cn } from "@/lib/utils";
import React from "react";

function Button({
  label,
  className,
  onClick,
  children,
}: {
  label?: string;
  className?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}) {
  return (
    <button
      className={cn(
        "bg-primary rounded-lg font-medium text-white first-letter:uppercase px-5 py-3 hover:bg-primary/90",
        className
      )}
      onClick={onClick}
    >
      {children}
      {label}
    </button>
  );
}

export default Button;
