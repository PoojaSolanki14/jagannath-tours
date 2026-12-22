import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline-haldi" | "outline-kumkum" | "kumkum" | "ghost" | "whatsapp";
type Size = "sm" | "md" | "lg";

/* Block-print style: flat colour with a hard offset shadow that "presses in" on click. */
const press = "active:translate-x-[2px] active:translate-y-[2px] active:shadow-none";
const variants: Record<Variant, string> = {
  primary: `bg-haldi text-kumkum-dark shadow-[3px_3px_0_var(--color-kumkum)] hover:bg-[#f7b73c] ${press}`,
  "outline-haldi": "border-2 border-haldi text-haldi hover:bg-haldi hover:text-kumkum-dark",
  "outline-kumkum": "border-2 border-kumkum text-kumkum hover:bg-kumkum hover:text-white",
  kumkum: `bg-kumkum text-white shadow-[3px_3px_0_var(--color-haldi)] hover:bg-kumkum-light ${press}`,
  ghost: "text-kumkum hover:bg-chandan",
  whatsapp: `bg-[#1fa855] text-white shadow-[3px_3px_0_#0d5a2c] hover:bg-[#1b9a4d] ${press}`,
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-7 text-[15px]",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "inline-flex select-none items-center justify-center gap-2 rounded-[4px] font-semibold whitespace-nowrap transition duration-150 disabled:pointer-events-none disabled:opacity-60",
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
