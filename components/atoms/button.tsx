import { cn } from "@/lib/utils";
import React from "react";

function Button({
  label,
  className,
  onClick,
}: {
  label: string;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      className={cn(
        "bg-primary rounded-lg font-medium text-white first-letter:uppercase px-5 py-3 hover:bg-primary/90",
        className
      )}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default Button;
