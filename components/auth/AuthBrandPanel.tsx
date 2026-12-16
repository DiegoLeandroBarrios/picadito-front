import Image from "next/image";
import { CalendarDays, MapPin, Trophy, Users } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Encontrá tu equipo",
    description: "Conectá con jugadores de tu zona.",
  },
  {
    icon: CalendarDays,
    title: "Organizá partidos",
    description: "Sumate o creá una nueva convocatoria.",
  },
  {
    icon: Trophy,
    title: "Subí tu nivel",
    description: "Ganá puntos y destacate en la comunidad.",
  },
];

export function AuthBrandPanel() {
  return (
    <div className="relative flex h-full min-h-[600px] flex-col justify-center gap-8 overflow-hidden bg-primary-strong p-10 text-white [container-type:size]">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/40"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-primary-light/10"
      />

      <div className="relative">
        <div className="flex items-center gap-3 text-lg font-bold">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary p-1.5">
            <Image
              src="/picadito_logo_solopelota.png"
              alt="Logo de Picadito"
              width={44}
              height={48}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          Picadito
        </div>
        <h2 className="mt-10 max-w-sm text-4xl font-bold leading-tight tracking-tight">
          El fútbol se juega mejor en compañía.
        </h2>
        <p className="mt-4 max-w-sm text-sm text-white/80">
          Sumate a la comunidad futbolera y encontrá tu próximo
          partido cerca tuyo.
        </p>
      </div>

      <div className="relative hidden [@container(min-height:820px)]:block">
        <div className="relative aspect-[3/2] max-h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-sm">
          <Image
            src="/img_auth2.jpg"
            alt="Jugadores reunidos en una cancha de fútbol"
            fill
            sizes="(min-width: 768px) 40vw, 0px"
            className="object-cover"
          />
        </div>
      </div>

      <ul className="relative space-y-5">
        {features.map(({ icon: Icon, title, description }) => (
          <li key={title} className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
              <Icon aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-xs text-white/80">{description}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="relative hidden [@container(min-height:820px)]:block">
        <div className="relative aspect-[3/2] max-h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-sm">
          <Image
            src="/img_auth3.jpg"
            alt="Pelota de fútbol sobre una cancha"
            fill
            sizes="(min-width: 768px) 40vw, 0px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="relative flex items-center gap-2 rounded-xl bg-white/10 p-3 text-xs">
        <MapPin aria-hidden="true" className="h-4 w-4" />
        Resistencia · Fontana · Corrientes
      </div>
    </div>
  );
}
