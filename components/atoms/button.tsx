import { cn } from "@/lib/utils";
import React from "react";

function Button({
  label,
  className,
  onClick,
  children,
   type = "button",
   disabled = false
}: {
  label?: string;
  className?: string;
  onClick?: () => void;
  children?: React.ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}) {
  return (
    <button
      type={type} 
      disabled={disabled}
      className={cn(
        "bg-primary rounded-lg font-medium text-white first-letter:uppercase px-5 py-3 hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50",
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
