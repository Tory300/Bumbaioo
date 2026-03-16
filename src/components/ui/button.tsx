"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "black";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const variants = {
      primary: "bg-white text-[#0B0B0B] hover:bg-gray-100 border border-gray-200",
      secondary: "bg-transparent border border-white text-white hover:bg-white hover:text-[#0B0B0B]",
      black: "bg-[#0B0B0B] text-white hover:bg-[#333333]",
      outline: "bg-transparent border border-[#0B0B0B] text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white",
      ghost: "bg-transparent text-[#0B0B0B] hover:text-[#6A6A6A]",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-button font-semibold rounded-lg transition-all duration-200",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };