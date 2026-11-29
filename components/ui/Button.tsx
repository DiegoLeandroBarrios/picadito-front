import type { ComponentProps } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost" | "link";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pending?: boolean;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-strong text-white hover:brightness-95 focus-visible:ring-primary-strong disabled:bg-primary-light disabled:text-text-secondary",
  outline:
    "border border-border-strong bg-surface text-text hover:bg-primary-light focus-visible:ring-primary-strong disabled:opacity-60",
  ghost:
    "text-text hover:bg-primary-light focus-visible:ring-primary-strong disabled:opacity-60",
  link:
    "text-primary-strong underline-offset-4 hover:underline focus-visible:ring-primary-strong disabled:opacity-60",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-12 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  pending = false,
  type = "button",
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      className={cn(
        "inline-flex w-full items-center justify-center gap-2 rounded-lg font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {pending && <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
