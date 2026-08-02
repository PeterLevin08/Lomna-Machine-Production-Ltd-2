import * as React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  className,
  tone = "primary",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "primary" | "light";
}) {
  return (
    <span
      className={cn(
        "label-mono inline-flex items-center gap-2",
        tone === "light" ? "text-white/70" : "text-primary",
        className
      )}
    >
      <span
        className={cn(
          "h-px w-6",
          tone === "light" ? "bg-white/40" : "bg-primary/50"
        )}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "primary",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "primary" | "light";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Eyebrow
          tone={tone}
          className={align === "center" ? "justify-center" : undefined}
        >
          {eyebrow}
        </Eyebrow>
      )}
      <h2
        className={cn(
          "mt-4 font-display text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl",
          tone === "light" ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
