export const CITIES = ["Resistencia", "Fontana", "Corrientes"] as const;

export type City = (typeof CITIES)[number];
