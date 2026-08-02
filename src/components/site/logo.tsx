import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/**
 * Placeholder wordmark. To use the real logo, drop it into /public
 * (e.g. /public/logo.svg) and replace the markup below with:
 *   <Image src="/logo.svg" alt="Lomna Machine Products Ltd" width={150} height={40} priority />
 */
export function Logo({
  className,
  tone = "navy",
}: {
  className?: string;
  tone?: "navy" | "light";
}) {
  const isLight = tone === "light";
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      {/* Blueprint monogram mark */}
      <span
        className={cn(
          "grid size-9 place-items-center rounded-md border transition-colors",
          isLight
            ? "border-white/20 bg-white/10 text-white"
            : "border-primary/25 bg-primary/10 text-primary"
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4v16h16" />
          <path d="M4 14l5-5 4 4 6-7" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-bold tracking-wide",
            isLight ? "text-white" : "text-navy"
          )}
        >
          {site.wordmark}
        </span>
        <span
          className={cn(
            "label-mono mt-1 text-[0.58rem] tracking-[0.22em]",
            isLight ? "text-white/60" : "text-muted-foreground"
          )}
        >
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
