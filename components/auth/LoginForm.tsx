"use client";

import { useState, type FormEvent } from "react";
import { loginSchema, type LoginFieldErrors, type LoginValues } from "@/schemas/auth.schema";
import { Button } from "@/components/ui/Button";
import { FormAlert } from "@/components/ui/FormAlert";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";

type LoginFormProps = {
  onSubmit?: (values: LoginValues) => void | Promise<void>;
};

type Status = "idle" | "submitting" | "success" | "error";

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [errors, setErrors] = useState<LoginFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const pending = status === "submitting";
  const completed = status === "success";
  const disabled = pending || completed;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const formData = new FormData(event.currentTarget);
    const result = loginSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!result.success) {
      const nextErrors: LoginFieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof LoginValues | undefined;
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }

      setErrors(nextErrors);
      setStatus("error");
      setMessage("Revisá los campos marcados para continuar.");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setMessage(null);

    try {
      if (onSubmit) {
        await onSubmit(result.data);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 700));
      }
      setStatus("success");
      setMessage("¡Listo! Iniciaste sesión correctamente.");
    } catch {
      setStatus("error");
      setMessage("No pudimos iniciar sesión. Intentá de nuevo.");
    }
  }

  function handleInput(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLElement).getAttribute("name");
    if (!name) return;

    const key = name as keyof LoginValues;
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });

    if (status !== "idle") {
      setStatus("idle");
      setMessage(null);
    }
  }

  return (
    <form onSubmit={handleSubmit} onInput={handleInput} noValidate className="space-y-5">
      {message && <FormAlert variant={completed ? "success" : "error"}>{message}</FormAlert>}

      <FormField label="Correo electrónico" name="email" error={errors.email} required>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="juan@example.com"
          required
          disabled={disabled}
          invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
      </FormField>

      <FormField label="Contraseña" name="password" error={errors.password} required>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          placeholder="Tu contraseña"
          required
          disabled={disabled}
          invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "password-error" : undefined}
        />
      </FormField>

      <div className="flex justify-end">
        <span
          aria-disabled="true"
          className="text-sm font-medium text-text-secondary"
          title="Disponible próximamente"
        >
          ¿Olvidaste tu contraseña?
        </span>
      </div>

      <Button type="submit" pending={pending} disabled={completed}>
        Iniciar sesión
      </Button>
    </form>
  );
}
