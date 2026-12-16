import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AuthLayoutProps = {
  children: ReactNode;
  brand?: ReactNode;
  className?: string;
};

export function AuthLayout({ children, brand, className }: AuthLayoutProps) {
  return (
    <div className="flex flex-1 bg-background">
      {brand && <div className="hidden w-1/2 max-w-xl shrink-0 md:block">{brand}</div>}
      <main className="flex w-full items-center justify-center px-4 py-8 sm:px-6 md:w-1/2 md:py-12 lg:px-8">
        <div
          className={cn(
            "w-full max-w-md rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-8",
            className,
          )}
        >
          {children}
        </div>
      </main>
    </div>
  );
}
