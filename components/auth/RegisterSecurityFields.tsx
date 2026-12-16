import { FormField } from "@/components/ui/FormField";
import { PasswordInput } from "@/components/ui/PasswordInput";
import type { RegisterFieldErrors } from "@/schemas/auth.schema";

type RegisterSecurityFieldsProps = {
  errors: RegisterFieldErrors;
  disabled?: boolean;
};

export function RegisterSecurityFields({
  errors,
  disabled = false,
}: RegisterSecurityFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormField
        label="Contraseña"
        name="password"
        error={errors.password}
        required
      >
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          placeholder="Mínimo 8 caracteres"
          required
          disabled={disabled}
          invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "password-error" : undefined}
        />
      </FormField>

      <FormField
        label="Confirmar contraseña"
        name="confirmPassword"
        error={errors.confirmPassword}
        required
      >
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Repetí tu contraseña"
          required
          disabled={disabled}
          invalid={Boolean(errors.confirmPassword)}
          aria-describedby={
            errors.confirmPassword ? "confirmPassword-error" : undefined
          }
        />
      </FormField>
    </div>
  );
}
