import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type FormFieldProps = {
  label: string;
  name: string;
  children: ReactNode;
  error?: string;
  required?: boolean;
  className?: string;
};

export function FormField({
  label,
  name,
  children,
  error,
  required = false,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={name} className="block text-sm font-medium text-text">
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="ml-0.5 text-danger">
              *
            </span>
            <span className="sr-only"> (obligatorio)</span>
          </>
        )}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} role="alert" className="text-xs text-danger-strong">
          {error}
        </p>
      )}
    </div>
  );
}
