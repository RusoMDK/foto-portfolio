import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  size?: Size;
};

type LinkButtonProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
};

type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonProps = LinkButtonProps | NativeButtonProps;

const baseStyles =
  "inline-flex items-center justify-center rounded-full font-semibold transition duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-white/30";

const variantStyles: Record<Variant, string> = {
  primary:
    "border border-[#c9a96b]/35 bg-[#c7a06a] text-[#0b0805] hover:text-[#0b0805] hover:bg-[#b98f58] shadow-[0_14px_34px_rgba(201,169,107,0.18)]",
  secondary:
    "border border-white/15 bg-white/5 text-white hover:bg-white/10 backdrop-blur-sm",
  ghost: "text-white/80 hover:text-white",
};

const sizeStyles: Record<Size, string> = {
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-sm md:text-base",
};

export function Button(props: ButtonProps) {
  const { children, className, variant = "primary", size = "md" } = props;

  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  if ("href" in props) {
    const { href, target, rel } = props;
    return (
      <Link href={href} target={target} rel={rel} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...rest } = props;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
