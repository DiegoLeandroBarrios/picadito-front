import type { ReactNode } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type FormAlertProps = {
  variant?: "success" | "error";
  children: ReactNode;
  className?: string;
};

export function FormAlert({
  variant = "error",
  children,
  className,
}: FormAlertProps) {
  const success = variant === "success";
  const Icon = success ? CircleCheck : CircleAlert;

  return (
    <div
      role={success ? "status" : "alert"}
      className={cn(
        "flex items-start gap-2 rounded-lg border px-3 py-2.5 text-sm text-text",
        success
          ? "border-primary bg-primary-light"
          : "border-danger bg-danger/5",
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn(
          "mt-0.5 h-4 w-4 shrink-0",
          success ? "text-primary-strong" : "text-danger-strong",
        )}
      />
      <div>{children}</div>
    </div>
  );
}
