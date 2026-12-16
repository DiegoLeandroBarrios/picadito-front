import { CITIES } from "@/lib/constants";
import { FormField } from "@/components/ui/FormField";
import { Select } from "@/components/ui/Select";
import type { RegisterFieldErrors } from "@/schemas/auth.schema";

type CitySelectProps = {
  errors: RegisterFieldErrors;
  disabled?: boolean;
};

export function CitySelect({ errors, disabled = false }: CitySelectProps) {
  return (
    <FormField label="Ciudad" name="city" error={errors.city} required>
      <Select
        id="city"
        name="city"
        defaultValue=""
        required
        disabled={disabled}
        invalid={Boolean(errors.city)}
        aria-describedby={errors.city ? "city-error" : undefined}
      >
        <option value="" disabled>
          Seleccioná tu ciudad
        </option>
        {CITIES.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </Select>
    </FormField>
  );
}
