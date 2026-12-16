import { z } from "zod";
import { CITIES } from "@/lib/constants";

const MIN_AGE = 14;

function hasMinAge(value: string, minAge: number) {
  const birthDate = new Date(value);
  if (Number.isNaN(birthDate.getTime())) return false;

  const today = new Date();
  const cutoff = new Date(today);
  cutoff.setFullYear(today.getFullYear() - minAge);

  return birthDate <= cutoff;
}

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Ingresá tu nombre.").max(50, "El nombre es demasiado largo."),
    lastName: z.string().trim().min(2, "Ingresá tu apellido.").max(50, "El apellido es demasiado largo."),
    userName: z
      .string()
      .trim()
      .toLowerCase()
      .min(3, "El nombre de usuario debe tener al menos 3 caracteres.")
      .max(30, "El nombre de usuario es demasiado largo.")
      .regex(/^[a-z0-9._]+$/, "Usá solo letras, números, puntos y guiones bajos."),
    birthDate: z
      .string()
      .min(1, "Ingresá tu fecha de nacimiento.")
      .refine((value) => hasMinAge(value, MIN_AGE), `Tenés que tener al menos ${MIN_AGE} años.`),
    phoneNumber: z
      .string()
      .trim()
      .min(7, "Ingresá un teléfono válido.")
      .max(20, "El teléfono es demasiado largo.")
      .regex(/^\+?[\d\s().-]+$/, "Ingresá un teléfono válido."),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Ingresá un correo válido.")
      .max(254, "El correo es demasiado largo."),
    password: z
      .string()
      .min(8, "La contraseña debe tener al menos 8 caracteres.")
      .max(72, "La contraseña es demasiado larga.")
      .regex(/[A-Za-z]/, "La contraseña debe incluir al menos una letra.")
      .regex(/\d/, "La contraseña debe incluir al menos un número."),
    confirmPassword: z.string().min(1, "Confirmá tu contraseña."),
    city: z
      .string()
      .refine(
        (value): value is (typeof CITIES)[number] => (CITIES as readonly string[]).includes(value),
        "Elegí tu ciudad.",
      ),
    terms: z.boolean().refine((value) => value === true, "Tenés que aceptar los términos para continuar."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden.",
    path: ["confirmPassword"],
  });

export type RegisterValues = z.infer<typeof registerSchema>;

export type RegisterFieldErrors = Partial<Record<keyof RegisterValues, string>>;

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Ingresá tu correo electrónico.")
    .email("Ingresá un correo válido.")
    .max(254, "El correo es demasiado largo."),
  password: z.string().min(1, "Ingresá tu contraseña."),
});

export type LoginValues = z.infer<typeof loginSchema>;

export type LoginFieldErrors = Partial<Record<keyof LoginValues, string>>;
