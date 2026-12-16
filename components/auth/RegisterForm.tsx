"use client";

import { useState, type FormEvent } from "react";
import {
  registerSchema,
  type RegisterFieldErrors,
  type RegisterValues,
} from "@/schemas/auth.schema";
import { CitySelect } from "@/components/auth/CitySelect";
import { RegisterPersonalFields } from "@/components/auth/RegisterPersonalFields";
import { RegisterSecurityFields } from "@/components/auth/RegisterSecurityFields";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { FormAlert } from "@/components/ui/FormAlert";

type RegisterFormProps = {
  onSubmit?: (values: RegisterValues) => void | Promise<void>;
};

type Status = "idle" | "submitting" | "success" | "error";

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [errors, setErrors] = useState<RegisterFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const pending = status === "submitting";
  const completed = status === "success";
  const disabled = pending || completed;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const formData = new FormData(event.currentTarget);
    const result = registerSchema.safeParse({
      name: formData.get("name"),
      lastName: formData.get("lastName"),
      userName: formData.get("userName"),
      birthDate: formData.get("birthDate"),
      phoneNumber: formData.get("phoneNumber"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
      city: formData.get("city"),
      terms: formData.get("terms") === "on",
    });

    if (!result.success) {
      const nextErrors: RegisterFieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof RegisterValues | undefined;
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
      setMessage("¡Listo! Tu cuenta fue creada correctamente.");
    } catch {
      setStatus("error");
      setMessage("No pudimos crear tu cuenta. Intentá de nuevo.");
    }
  }

  function handleInput(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLElement).getAttribute("name");
    if (!name) return;

    const key = name as keyof RegisterValues;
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
      {message && (
        <FormAlert variant={completed ? "success" : "error"}>{message}</FormAlert>
      )}

      <RegisterPersonalFields errors={errors} disabled={disabled} />
      <RegisterSecurityFields errors={errors} disabled={disabled} />
      <CitySelect errors={errors} disabled={disabled} />

      <div className="space-y-1.5">
        <Checkbox
          id="terms"
          name="terms"
          disabled={disabled}
          invalid={Boolean(errors.terms)}
          aria-describedby={errors.terms ? "terms-error" : undefined}
          label={
            <>
              Acepto los <span className="font-medium text-text">términos y condiciones</span>
              <span aria-hidden="true" className="ml-0.5 text-danger">
                *
              </span>
            </>
          }
        />
        {errors.terms && (
          <p id="terms-error" role="alert" className="text-xs text-danger-strong">
            {errors.terms}
          </p>
        )}
      </div>

      <Button type="submit" pending={pending} disabled={completed}>
        Crear cuenta
      </Button>
    </form>
  );
}
