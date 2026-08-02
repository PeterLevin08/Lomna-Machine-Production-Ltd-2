import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";

import { capabilities, site } from "@/lib/site";
import { Container, SectionHeader } from "@/components/site/section";
import { Reveal, Stagger, StaggerItem } from "@/components/site/reveal";
import { PageHeader } from "@/components/site/page-header";
import { CtaBand } from "@/components/site/cta-band";
import { CapabilityIcon } from "@/components/site/icon";
import { Media } from "@/components/site/media";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Precision machining, custom machining, and TSSA-certified welded and non-welded industrial fittings from Lomna Machine Products in Etobicoke.",
  alternates: { canonical: "/services" },
};

const materials = [
  "Carbon & alloy steel",
  "Stainless steel",
  "Aluminum",
  "Brass & bronze",
  "Cast iron",
  "Tool steel",
];

const industries = [
  "Manufacturing & OEM",
  "Industrial maintenance",
  "Pressure & process systems",
  "Mechanical & equipment repair",
  "Fabrication shops",
  "Municipal & utilities",
];

const faqs = [
  {
    q: "Do you work from drawings, or can you reverse-engineer a part?",
    a: "Both. Send us a drawing or CAD file, or bring in a sample or worn component and we'll machine a replacement to match.",
  },
  {
    q: "What does TSSA certification mean for your fittings?",
    a: "The Technical Standards and Safety Authority (TSSA) regulates pressure-retaining fittings in Ontario. Our welded and non-welded industrial fittings are fabricated to those certified standards, with qualified welders and documented procedures.",
  },
  {
    q: "Do you handle one-off parts, or only production runs?",
    a: "Both — from a single prototype or replacement part to repeat production runs. No job is too small.",
  },
  {
    q: "What tolerances can you hold?",
    a: "For precision machining we routinely hold tolerances to ±0.001″, depending on the material and geometry of the part.",
  },
  {
    q: "Where are you located and who do you serve?",
    a: `We're at ${site.address.line1}, ${site.address.city}, and serve industry throughout the Etobicoke–Mississauga area and the wider GTA.`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHeader
        breadcrumb="Services"
        eyebrow="Services & Capabilities"
        title="Precision machining and certified fabrication, under one roof."
        intro="Everything from tight-tolerance machined components to TSSA-certified industrial fittings — made accurately and built to last."
        bgImage="/services-machining.jpg"
      />

      {/* Capability detail rows */}
      <section className="py-20 sm:py-28">
        <Container className="space-y-20 sm:space-y-28">
          {capabilities.map((cap, i) => (
            <div
              key={cap.title}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal
                className={i % 2 === 1 ? "lg:order-2" : undefined}
              >
                <Media
                  src={cap.image}
                  alt={cap.title}
                  label={cap.title.toUpperCase()}
                  className="aspect-[4/3] rounded-xl border border-border shadow-sm"
                  imgClassName={cap.imagePos}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </Reveal>
              <Reveal
                delay={0.08}
                className={i % 2 === 1 ? "lg:order-1" : undefined}
              >
                <div className="mb-5 grid size-12 place-items-center rounded-lg bg-accent text-primary">
                  <CapabilityIcon name={cap.icon} className="size-6" />
                </div>
                <span className="label-mono text-muted-foreground">
                  0{i + 1} / Capability
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                  {cap.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {cap.blurb}
                </p>
                <ul className="mt-6 space-y-3">
                  {cap.points.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                      <span className="text-sm text-navy">{p}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </Container>
      </section>

      <CtaBand />

      {/* Materials & industries — headers share a row, card grids share a row
          so both columns stay level regardless of heading length. */}
      <section className="border-y border-border bg-secondary/40 py-20 sm:py-28">
        <Container className="mb-14">
          <Reveal>
            <Media
              src="/services/materials.jpg"
              alt="Bar stock, tube and round bar on the material rack at Lomna Machine Products"
              className="aspect-[21/9] rounded-xl border border-border shadow-sm"
              imgClassName="object-[center_55%]"
              sizes="100vw"
            />
          </Reveal>
        </Container>
        <Container className="grid gap-x-14 gap-y-8 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
          <SectionHeader
            eyebrow="Materials"
            title="Machined in the metal your job calls for"
            intro="We work across a broad range of metals and can advise on the right material for your application."
          />
          <Stagger className="grid grid-cols-2 gap-3">
            {materials.map((m) => (
              <StaggerItem key={m}>
                <Card className="flex items-center gap-3 p-4">
                  <span className="size-2 rounded-full bg-primary" />
                  <span className="text-sm font-medium text-navy">{m}</span>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
          <SectionHeader
            eyebrow="Industries"
            title="Trusted across the trades"
            intro="Businesses across the GTA rely on Lomna for parts and fittings they can count on."
          />
          <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {industries.map((m) => (
              <StaggerItem key={m}>
                <Card className="flex items-center gap-3 p-4">
                  <span className="size-2 rounded-full bg-primary" />
                  <span className="text-sm font-medium text-navy">{m}</span>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            eyebrow="Questions"
            title="Frequently asked"
            intro="Can't find what you need? Give the shop a call — we're happy to talk it through."
          />
          <Reveal delay={0.08}>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
