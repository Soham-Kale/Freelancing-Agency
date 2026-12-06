import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Design system buttons: primary (indigo pill), outline = button-secondary (white pill, slate text), ghost (text link). */
type Variant = "primary" | "ghost" | "outline";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background,color,border-color,box-shadow,transform] duration-300 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white shadow-cta hover:bg-primary-hover hover:-translate-y-0.5",
  outline: "border border-tertiary bg-white text-secondary hover:border-primary/40 hover:text-primary",
  ghost: "rounded-none text-on-surface hover:text-primary",
};

const sizes = {
  sm: "px-5 py-2.5 text-[14px] leading-5",
  md: "min-h-[52px] px-7 py-3.5 text-[16px] leading-6",
} as const;

type CommonProps = { variant?: Variant; size?: keyof typeof sizes; className?: string; children: ReactNode };

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </button>
  );
}
