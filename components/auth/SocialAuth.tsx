"use client";

import { Button } from "@/components/ui/Button";

type SocialAuthProps = {
  mode?: "register" | "login";
  disabled?: boolean;
  pending?: boolean;
  onGoogle?: () => void | Promise<void>;
};

function GoogleLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5 fill-current">
      <path d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
  );
}

export function SocialAuth({
  mode = "register",
  disabled = false,
  pending = false,
  onGoogle,
}: SocialAuthProps) {
  const label =
    mode === "register" ? "Continuar con Google" : "Iniciar sesión con Google";

  return (
    <Button
      variant="outline"
      onClick={onGoogle}
      disabled={disabled}
      pending={pending}
      aria-label={label}
    >
      <GoogleLogo />
      {label}
    </Button>
  );
}
