import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import type { RegisterFieldErrors } from "@/schemas/auth.schema";

type RegisterPersonalFieldsProps = {
  errors: RegisterFieldErrors;
  disabled?: boolean;
};

export function RegisterPersonalFields({
  errors,
  disabled = false,
}: RegisterPersonalFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormField label="Nombre" name="name" error={errors.name} required>
        <Input
          id="name"
          name="name"
          type="text"
          autoComplete="given-name"
          placeholder="Juan"
          required
          disabled={disabled}
          invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
      </FormField>

      <FormField label="Apellido" name="lastName" error={errors.lastName} required>
        <Input
          id="lastName"
          name="lastName"
          type="text"
          autoComplete="family-name"
          placeholder="Pérez"
          required
          disabled={disabled}
          invalid={Boolean(errors.lastName)}
          aria-describedby={errors.lastName ? "lastName-error" : undefined}
        />
      </FormField>

      <FormField
        label="Nombre de usuario"
        name="userName"
        error={errors.userName}
        required
        className="sm:col-span-2"
      >
        <Input
          id="userName"
          name="userName"
          type="text"
          autoComplete="username"
          placeholder="juan.perez"
          required
          disabled={disabled}
          invalid={Boolean(errors.userName)}
          aria-describedby={errors.userName ? "userName-error" : undefined}
        />
      </FormField>

      <FormField
        label="Fecha de nacimiento"
        name="birthDate"
        error={errors.birthDate}
        required
      >
        <Input
          id="birthDate"
          name="birthDate"
          type="date"
          required
          disabled={disabled}
          invalid={Boolean(errors.birthDate)}
          aria-describedby={errors.birthDate ? "birthDate-error" : undefined}
        />
      </FormField>

      <FormField
        label="Teléfono"
        name="phoneNumber"
        error={errors.phoneNumber}
        required
      >
        <Input
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          autoComplete="tel"
          placeholder="+54 9 362 1234567"
          required
          disabled={disabled}
          invalid={Boolean(errors.phoneNumber)}
          aria-describedby={errors.phoneNumber ? "phoneNumber-error" : undefined}
        />
      </FormField>

      <FormField
        label="Correo electrónico"
        name="email"
        error={errors.email}
        required
        className="sm:col-span-2"
      >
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
    </div>
  );
}
