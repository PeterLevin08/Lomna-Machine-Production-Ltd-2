import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { capabilities, site } from "@/lib/site";
import { Container, SectionHeader } from "@/components/site/section";
import { Reveal, Stagger, StaggerItem } from "@/components/site/reveal";
import { Hero } from "@/components/site/hero";
import { ContactSection } from "@/components/site/contact-section";
import { CapabilityIcon } from "@/components/site/icon";
import { Media } from "@/components/site/media";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Capabilities */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="What we do"
            title="A full-service custom machine shop"
            intro="From precision machining to certified fittings, Lomna delivers accurate, dependable metalwork for industry across the Etobicoke–Mississauga area."
          />

          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((cap) => (
              <StaggerItem key={cap.title}>
                <Card className="group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                  <div className="mb-5 grid size-12 place-items-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <CapabilityIcon name={cap.icon} className="size-6" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-navy">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {cap.blurb}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1} className="mt-10">
            <Button asChild variant="outline">
              <Link href="/services">
                Explore all capabilities
                <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* Inside the shop — the floor itself, at scale */}
      <section className="border-y border-border bg-secondary/40 py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="Inside the shop"
            title="Our floor in Etobicoke"
            intro={`Manual and CNC turning, pipe threading, and a full material rack under one roof at ${site.address.line1} — with overhead crane coverage for the heavy work.`}
          />

          <div className="mt-14 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
            <Reveal>
              <Media
                src="/shop-floor.jpg"
                alt="The main machining floor at Lomna Machine Products, with lathes and mills to the left and material racking to the right"
                label="SHOP FLOOR"
                className="aspect-[4/3] h-full rounded-xl border border-border shadow-sm"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Media
                src="/shop-aisle.jpg"
                alt="Looking down the main aisle at Lomna, machines either side beneath the crane bay"
                label="CRANE BAY"
                className="aspect-[3/4] h-full rounded-xl border border-border shadow-sm lg:aspect-auto"
                imgClassName="object-[center_68%]"
                sizes="(max-width: 1024px) 100vw, 38vw"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Contact */}
      <ContactSection withHeader />
    </>
  );
}
