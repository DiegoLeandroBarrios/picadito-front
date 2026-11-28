import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TitleSize = "sm" | "md" | "lg";
type SubtitleSize = "sm" | "md";
type Align = "left" | "center";

type AuthTitleProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  titleSize?: TitleSize;
  subtitleSize?: SubtitleSize;
  align?: Align;
  className?: string;
};

const titleSizes: Record<TitleSize, string> = {
  sm: "text-xl",
  md: "text-2xl",
  lg: "text-3xl",
};

const subtitleSizes: Record<SubtitleSize, string> = {
  sm: "text-xs",
  md: "text-sm",
};

const alignments: Record<Align, string> = {
  left: "text-left",
  center: "text-center",
};

export function AuthTitle({
  title,
  subtitle,
  titleSize = "lg",
  subtitleSize = "md",
  align = "center",
  className,
}: AuthTitleProps) {
  return (
    <div className={cn("space-y-1.5", alignments[align], className)}>
      <h1
        className={cn(
          "font-semibold tracking-tight text-text",
          titleSizes[titleSize],
        )}
      >
        {title}
      </h1>
      {subtitle && (
        <p className={cn("text-text-secondary", subtitleSizes[subtitleSize])}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
