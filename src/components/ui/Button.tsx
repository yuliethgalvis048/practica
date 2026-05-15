import Link from "next/link";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-500 text-white hover:bg-brand-600 shadow-md shadow-brand-500/25",
  secondary: "bg-white text-brand-500 hover:bg-brand-50 border border-brand-200",
  outline:
    "bg-transparent border-2 border-brand-500 text-brand-500 hover:bg-brand-500 hover:text-white",
  ghost: "bg-transparent text-brand-text hover:text-brand-500 hover:bg-brand-100",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm rounded-xl",
  md: "px-6 py-3 text-base rounded-2xl",
  lg: "px-8 py-4 text-lg rounded-2xl",
};

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkButtonProps = BaseProps & {
  href: string;
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  ...props
}: ButtonProps | LinkButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-brand-500 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...(props as ButtonProps)}>
      {children}
    </button>
  );
}
