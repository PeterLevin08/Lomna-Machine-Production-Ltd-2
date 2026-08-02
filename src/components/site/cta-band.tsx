import { Phone, ArrowRight } from "lucide-react";

import { site } from "@/lib/site";
import { Container, Eyebrow } from "./section";
import { Reveal } from "./reveal";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div
        className="thread-grooves-dark absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <Container className="relative py-16 sm:py-20">
        <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <Eyebrow tone="light">Start a project</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Have a drawing or a part that needs machining?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              Call the shop and talk to someone who has been doing this since{" "}
              {site.established}. We&apos;ll help you get it made — accurately,
              and on time.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              <a href={`tel:${site.phone}`}>
                <Phone />
                {site.phoneDisplay}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:border-white/60"
            >
              <Link href="/contact">
                Visit the shop
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
