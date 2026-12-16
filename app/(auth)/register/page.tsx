import type { Metadata } from "next";
import { AuthSwitchLink } from "@/components/auth/AuthSwitchLink";
import { AuthTitle } from "@/components/auth/AuthTitle";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { SocialAuth } from "@/components/auth/SocialAuth";
import { Separator } from "@/components/ui/Separator";

export const metadata: Metadata = {
  title: "Crear cuenta",
  description: "Sumate a la comunidad futbolera.",
};

export default function RegisterPage() {
  return (
    <>
      <AuthTitle
        title="Crear tu cuenta"
        subtitle="Sumate a la comunidad futbolera"
      />
      <div className="mt-6 space-y-5">
        <SocialAuth mode="register" />
        <Separator label="O" />
        <RegisterForm />
        <AuthSwitchLink
          prompt="¿Ya tenés una cuenta?"
          href="/login"
          label="Iniciá sesión"
        />
      </div>
    </>
  );
}
