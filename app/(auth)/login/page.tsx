import type { Metadata } from "next";
import { AuthSwitchLink } from "@/components/auth/AuthSwitchLink";
import { AuthTitle } from "@/components/auth/AuthTitle";
import { LoginForm } from "@/components/auth/LoginForm";
import { SocialAuth } from "@/components/auth/SocialAuth";
import { Separator } from "@/components/ui/Separator";

export const metadata: Metadata = {
  title: "Iniciar sesión",
  description: "Iniciá sesión y organizá tu próximo partido.",
};

export default function LoginPage() {
  return (
    <>
      <AuthTitle
        title="¡Qué bueno tenerte de vuelta!"
        subtitle="Iniciá sesión y organizá tu próximo partido."
      />
      <div className="mt-6 space-y-5">
        <SocialAuth mode="login" />
        <Separator label="O" />
        <LoginForm />
        <AuthSwitchLink
          prompt="¿No tenés una cuenta?"
          href="/register"
          label="Registrate"
        />
      </div>
    </>
  );
}
