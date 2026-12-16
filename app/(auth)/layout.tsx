import type { ReactNode } from "react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";
import { AuthLayout } from "@/components/auth/AuthLayout";

export default function AuthRouteLayout({ children }: { children: ReactNode }) {
  return (
    <AuthLayout brand={<AuthBrandPanel />}>
      {children}
    </AuthLayout>
  );
}
