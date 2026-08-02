import type { Metadata } from "next";
import { ShieldCheck, Target, Users, Award } from "lucide-react";

import { site } from "@/lib/site";
import { Container, SectionHeader } from "@/components/site/section";
import { Reveal, Stagger, StaggerItem } from "@/components/site/reveal";
import { PageHeader } from "@/components/site/page-header";
import { CtaBand } from "@/components/site/cta-band";
import { Media } from "@/components/site/media";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Established in 1973, Lomna Machine Products is a custom machine shop in the Etobicoke–Mississauga area specializing in precision machining and TSSA-certified fittings.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Target,
    title: "Precision first",
    body: "Every part is machined to spec and checked before it leaves the floor. Close enough isn't good enough.",
  },
  {
    icon: ShieldCheck,
    title: "Certified & accountable",
    body: "TSSA-certified fabrication, qualified welders, and documented procedures you can rely on.",
  },
  {
    icon: Users,
    title: "Built on relationships",
    body: "Many of our customers have worked with us for decades. We earn that trust one job at a time.",
  },
  {
    icon: Award,
    title: "Craft & experience",
    body: "Five decades of hands-on machining knowledge behind every quote and every cut.",
  },
];

const timeline = [
  {
    year: "1973",
    title: "The doors open",
    body: "Lomna Machine Products is established as a custom machine shop serving local industry.",
  },
  {
    year: "1980s–90s",
    title: "Growing capabilities",
    body: "Expanded machining capacity and added certified fabrication of welded industrial fittings.",
  },
  {
    year: "TSSA",
    title: "Certified fabrication",
    body: "Welded and non-welded industrial fittings fabricated to TSSA-regulated standards.",
  },
  {
    year: "Today",
    title: "50+ years on",
    body: "A trusted name for precision machining and custom fabrication across the GTA.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        breadcrumb="About"
        eyebrow="About Lomna"
        title="Fifty years of precision, right here in Etobicoke."
        intro={`Established in ${site.established}, Lomna Machine Products is a custom machine shop built on accurate work, certified fabrication, and long-standing customer relationships.`}
        bgImage="/lomna-front.jpg"
        fullImage
        bgAspect="1448 / 1086"
      />

      {/* Story */}
      <section className="py-20 sm:py-28">
        <Container className="grid items-start gap-14 lg:grid-cols-2">
          <Reveal>
            <Media
              src="/rick-lavor.jpg"
              alt="Rick Lavor on the floor at Lomna Machine Products"
              className="aspect-[4/5] rounded-xl border border-border shadow-sm"
              imgClassName="object-[center_22%]"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <SectionHeader
              eyebrow="Our story"
              title="A custom machine shop, built to last"
            />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Since {site.established}, Lomna Machine Products has been
                manufacturing precision components and custom machined parts for
                industry across the Etobicoke–Mississauga area.
              </p>
              <p>
                Our work spans tight-tolerance machining and the fabrication of
                welded and non-welded industrial fittings — the latter certified
                by the TSSA for regulated pressure applications.
              </p>
              <p>
                Whether you bring us a detailed drawing or a worn part that needs
                replacing, our focus is the same: get it right, and get it back
                to you when you need it.
              </p>
            </div>

            <figure className="mt-8">
              <Media
                src="/rick-and-dad.jpg"
                alt="Rick and his father — the family behind Lomna Machine Products since 1973"
                className="aspect-[3/2] max-w-sm rounded-xl border border-border shadow-sm"
                sizes="(max-width: 1024px) 100vw, 24rem"
              />
              <figcaption className="label-mono mt-3 text-muted-foreground">
                A family business since {site.established}
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/* Timeline */}
      <section className="border-y border-border bg-secondary/40 py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="Milestones"
            title="Five decades of machining"
            align="center"
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((t) => (
              <StaggerItem key={t.year}>
                <Card className="h-full p-6">
                  <span className="font-display text-2xl font-bold text-primary">
                    {t.year}
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold text-navy">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t.body}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="What we stand for"
            title="How we work"
            intro="The principles that have kept customers coming back for over fifty years."
          />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <Card className="flex h-full gap-5 p-6">
                  <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <v.icon className="size-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-navy">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {v.body}
                    </p>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* TSSA callout */}
      <section className="pb-20 sm:pb-28">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-border bg-navy p-8 text-white sm:p-12">
              <div
                className="thread-grooves-dark absolute inset-0"
                aria-hidden="true"
              />
              <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div className="grid size-16 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                  <ShieldCheck className="size-8" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold sm:text-2xl">
                    TSSA-certified welded &amp; non-welded fittings
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
                    Our fabrication of industrial fittings is certified by the
                    Technical Standards and Safety Authority — assurance that the
                    work meets Ontario&apos;s regulated standards for pressure
                    applications.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
