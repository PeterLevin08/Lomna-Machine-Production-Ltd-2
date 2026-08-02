import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Renders a real photo when `src` is set, otherwise a tasteful blueprint
 * placeholder. Drop photos into /public/work and set `src` in lib/site.ts
 * (or pass `src` directly) to replace the placeholders.
 */
export function Media({
  src,
  alt,
  label,
  className,
  imgClassName,
  priority,
  sizes,
}: {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-secondary",
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(max-width: 768px) 100vw, 33vw"}
          priority={priority}
          className={cn("object-cover", imgClassName)}
        />
      ) : (
        <div
          className="blueprint-grid absolute inset-0 grid place-items-center"
          role="img"
          aria-label={alt}
        >
          <div className="flex flex-col items-center gap-2 px-4 text-center">
            <ImageIcon className="size-7 text-muted-foreground/50" aria-hidden="true" />
            {label && (
              <span className="label-mono text-[0.62rem] text-muted-foreground/70">
                {label}
              </span>
            )}
          </div>
          {/* corner ticks for a technical feel */}
          <span className="pointer-events-none absolute left-3 top-3 size-3 border-l border-t border-primary/30" />
          <span className="pointer-events-none absolute right-3 top-3 size-3 border-r border-t border-primary/30" />
          <span className="pointer-events-none absolute bottom-3 left-3 size-3 border-b border-l border-primary/30" />
          <span className="pointer-events-none absolute bottom-3 right-3 size-3 border-b border-r border-primary/30" />
        </div>
      )}
    </div>
  );
}
