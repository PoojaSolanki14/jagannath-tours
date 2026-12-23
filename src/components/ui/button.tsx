import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline-gold" | "outline-navy" | "navy" | "ghost" | "whatsapp";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  "outline-gold": "border border-white/40 text-white hover:border-white hover:bg-white hover:text-navy",
  "outline-navy": "border border-line bg-white text-navy hover:border-navy",
  navy: "bg-navy text-white hover:bg-navy-light",
  ghost: "text-navy hover:bg-mist",
  whatsapp: "bg-[#178044] text-white hover:bg-[#126a38]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-[52px] px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "inline-flex select-none items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition duration-150 disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

type Common = { variant?: Variant; size?: Size };

export function Button({ variant, size, className, ...props }: ComponentProps<"button"> & Common) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  external,
  ...props
}: ComponentProps<typeof Link> & Common & { external?: boolean }) {
  const extra = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <Link className={buttonClass(variant, size, className)} {...extra} {...props} />;
}
