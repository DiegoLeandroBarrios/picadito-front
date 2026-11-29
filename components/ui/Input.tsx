import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const fieldBaseClassName =
  "h-12 w-full rounded-lg border bg-surface px-3 text-sm text-text placeholder:text-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-strong focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60";

export function fieldBorderClassName(invalid: boolean) {
  return invalid ? "border-danger" : "border-border-strong";
}

type InputProps = ComponentProps<"input"> & {
  invalid?: boolean;
};

export function Input({ className, invalid = false, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(fieldBaseClassName, fieldBorderClassName(invalid), className)}
      {...props}
    />
  );
}
