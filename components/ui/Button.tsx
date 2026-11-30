import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background,color,border-color,box-shadow,transform] duration-300 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-violet text-white shadow-[0_0_0_1px_rgb(255_255_255/0.12)_inset,0_10px_30px_-10px_rgb(124_92_255/0.8)] hover:bg-[#8a6dff] hover:shadow-[0_0_0_1px_rgb(255_255_255/0.2)_inset,0_14px_40px_-10px_rgb(124_92_255/0.95)]",
  outline: "border border-line-strong text-fg hover:border-violet-soft/60 hover:bg-white/[0.04]",
  ghost: "text-fg hover:bg-white/[0.06]",
};

const sizes = {
  sm: "px-5 py-2.5 text-[0.88rem]",
  md: "px-6 py-3 text-[0.94rem]",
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
