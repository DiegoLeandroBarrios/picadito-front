import type { ComponentProps } from "react";
import { fieldBaseClassName, fieldBorderClassName } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

type SelectProps = ComponentProps<"select"> & {
  invalid?: boolean;
};

export function Select({ className, invalid = false, ...props }: SelectProps) {
  return (
    <select
      aria-invalid={invalid || undefined}
      className={cn(
        fieldBaseClassName,
        fieldBorderClassName(invalid),
        "cursor-pointer",
        className,
      )}
      {...props}
    />
  );
}
