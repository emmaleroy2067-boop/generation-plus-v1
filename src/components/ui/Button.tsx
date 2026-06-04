"use client";

import React from "react";

type ButtonVariant = "primary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  as?: "button" | "a";
  href?: string;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#D42B2B] text-white border-2 border-[#D42B2B] hover:bg-[#B82424] hover:border-[#B82424] active:bg-[#9A1E1E]",
  ghost:
    "bg-transparent text-[#0A0A0A] border-2 border-transparent hover:border-[#0A0A0A]",
  outline:
    "bg-transparent text-[#D42B2B] border-2 border-[#D42B2B] hover:bg-[#D42B2B] hover:text-white",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  as: Tag = "button",
  href,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = [
    "btn-base",
    "rounded-none", // style éditorial carré
    "transition-all duration-250",
    variantStyles[variant],
    sizeStyles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (Tag === "a" && href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
