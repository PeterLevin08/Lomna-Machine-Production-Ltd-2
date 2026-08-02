import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight, FileText } from "lucide-react";

import { site, stats } from "@/lib/site";
import { Container, Eyebrow } from "./section";
import { Reveal } from "./reveal";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="relative flex min-h-[620px] flex-col justify-end sm:min-h-[88svh] lg:min-h-[86vh]">
        {/* Full photo of the threaded parts. */}
        <div className="absolute inset-0">
          {/* To swap: replace /hero-cylinders.png in /public with your photo. */}
          <Image
            src="/hero-cylinders.png"
            alt="Rows of precision-threaded industrial fittings machined at Lomna Machine Products"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* thin top strip so the navbar stays legible over the shelf */}
        <div
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-navy/45 to-transparent"
          aria-hidden="true"
        />
        {/* soft left vignette — darkens only behind the headline; the threaded
            parts stay bright on the right, so the photo isn't flatly tinted */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,var(--navy)_0%,color-mix(in_srgb,var(--navy)_58%,transparent)_32%,color-mix(in_srgb,var(--navy)_12%,transparent)_58%,transparent_78%)]"
          aria-hidden="true"
        />
        {/* gentle base fade to seat the text */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--navy)_72%,transparent)_0%,transparent_100%)]"
          aria-hidden="true"
        />

        <Container className="relative z-10 pb-14 pt-32 sm:pb-20">
          <Reveal>
            <Eyebrow
              tone="light"
              className="[text-shadow:0_1px_3px_rgba(9,16,28,0.9)]"
            >
              Custom Machine Shop · {site.region}
            </Eyebrow>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight [text-shadow:0_2px_6px_rgba(9,16,28,0.85),0_4px_30px_rgba(9,16,28,0.8)] sm:text-5xl lg:text-6xl">
              Machined &amp; threaded, built to spec since{" "}
              <span className="italic text-primary">1973</span>.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white [text-shadow:0_1px_4px_rgba(9,16,28,0.95),0_2px_18px_rgba(9,16,28,0.85)] sm:text-lg">
              Precision machining and TSSA-certified welded &amp; non-welded
              industrial fittings for industry across the GTA.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg">
                <Link href="/quote">
                  <FileText />
                  Get a Quote
                </Link>
              </Button>
              <Button asChild size="lg">
                <a href={`tel:${site.phone}`}>
                  <Phone />
                  Call {site.phoneDisplay}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/5 text-white hover:border-white/50 hover:bg-white/10"
              >
                <Link href="/quote">
                  Get a Quote
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </div>

      {/* Stat strip */}
      <div className="relative border-t border-white/10 bg-navy">
        <Container>
          <Reveal>
            <dl className="grid grid-cols-2 divide-white/10 sm:grid-cols-4 sm:divide-x">
              {stats.map((s) => (
                <div key={s.label} className="px-2 py-6 text-center sm:py-7">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-bold text-white sm:text-3xl">
                      {s.value}
                    </span>
                    <span className="label-mono mt-1 block text-[0.6rem] text-white/50">
                      {s.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
