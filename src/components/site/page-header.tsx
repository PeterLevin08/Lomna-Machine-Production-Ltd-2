import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Container, Eyebrow } from "./section";
import { Reveal } from "./reveal";

function Breadcrumb({ breadcrumb }: { breadcrumb: string }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-1.5 text-xs text-white/60"
    >
      <Link href="/" className="transition-colors hover:text-white">
        Home
      </Link>
      <ChevronRight className="size-3.5" aria-hidden="true" />
      <span className="text-white/85">{breadcrumb}</span>
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
  breadcrumb,
  bgImage,
  fullImage,
  bgAspect = "1448 / 1086",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  breadcrumb: string;
  /** Optional background photo (path in /public). */
  bgImage?: string;
  /** Show the whole photo uncropped (section grows to the image's height). */
  fullImage?: boolean;
  /** width / height of the photo, so the full-image section keeps its ratio. */
  bgAspect?: string;
}) {
  // ── Full-image header: the entire photo is visible, title overlaid at the base
  if (bgImage && fullImage) {
    return (
      <section className="relative bg-navy text-white">
        <div className="relative w-full" style={{ aspectRatio: bgAspect }}>
          <Image
            src={bgImage}
            alt={`${title}`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* top: keep navbar + breadcrumb legible */}
          <div
            className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy/85 via-navy/35 to-transparent"
            aria-hidden="true"
          />
          {/* base: anchor the title */}
          <div
            className="absolute inset-x-0 bottom-0 h-[68%] bg-[linear-gradient(to_top,var(--navy)_0%,color-mix(in_srgb,var(--navy)_80%,transparent)_28%,color-mix(in_srgb,var(--navy)_30%,transparent)_58%,transparent_100%)]"
            aria-hidden="true"
          />

          <Container className="absolute inset-x-0 top-0 pt-24 sm:pt-28">
            <Reveal>
              <Breadcrumb breadcrumb={breadcrumb} />
            </Reveal>
          </Container>

          <Container className="absolute inset-x-0 bottom-0 pb-7 sm:pb-12">
            <Reveal>
              <Eyebrow tone="light">{eyebrow}</Eyebrow>
              <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-tight [text-shadow:0_2px_18px_rgba(9,16,28,0.6)] sm:mt-4 sm:text-5xl">
                {title}
              </h1>
              {intro && (
                <p className="mt-4 hidden max-w-2xl text-base leading-relaxed text-white/75 sm:block sm:text-lg">
                  {intro}
                </p>
              )}
            </Reveal>
          </Container>
        </div>
      </section>
    );
  }

  // ── Default header (blueprint / cropped background)
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {bgImage ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-[center_38%]"
            style={{ backgroundImage: `url(${bgImage})` }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-navy/45" aria-hidden="true" />
          <div
            className="absolute inset-0 bg-[linear-gradient(to_top,var(--navy)_0%,color-mix(in_srgb,var(--navy)_78%,transparent)_34%,color-mix(in_srgb,var(--navy)_38%,transparent)_72%,transparent_100%)]"
            aria-hidden="true"
          />
        </>
      ) : (
        <div className="thread-grooves-dark absolute inset-0" aria-hidden="true" />
      )}
      <div
        className="absolute -right-24 -top-24 size-96 rounded-full bg-primary/15 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative pb-16 pt-32 sm:pb-20 sm:pt-40">
        <Reveal>
          <div className="mb-6">
            <Breadcrumb breadcrumb={breadcrumb} />
          </div>
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {intro}
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
