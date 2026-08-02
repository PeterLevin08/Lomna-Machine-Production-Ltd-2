import { Phone, MapPin, Clock, Navigation, FileText } from "lucide-react";
import Link from "next/link";

import { site } from "@/lib/site";
import { Container, SectionHeader } from "./section";
import { Reveal } from "./reveal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  site.mapsQuery
)}&output=embed`;
const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  site.mapsQuery
)}`;

/**
 * The contact UI (details + hours + map). Used on the /contact page and,
 * with `withHeader`, as a section on the home page.
 */
export function ContactSection({ withHeader = false }: { withHeader?: boolean }) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        {withHeader && (
          <SectionHeader
            eyebrow="Contact & Location"
            title="Visit the shop"
            intro="The fastest way to get a quote is to give the shop a call — we're happy to talk through drawings, materials, and timelines."
            className="mb-12"
          />
        )}

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Details */}
          <div className="space-y-6">
            <Reveal>
              <Card className="p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-navy">
                  Get in touch
                </h2>

                <div className="mt-6 space-y-5">
                  <a
                    href={`tel:${site.phone}`}
                    className="group flex items-start gap-4"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Phone className="size-5" />
                    </span>
                    <span>
                      <span className="label-mono block text-muted-foreground">
                        Phone
                      </span>
                      <span className="font-display text-lg font-semibold text-navy group-hover:text-primary">
                        {site.phoneDisplay}
                      </span>
                    </span>
                  </a>

                  <div className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="size-5" />
                    </span>
                    <span>
                      <span className="label-mono block text-muted-foreground">
                        Address
                      </span>
                      <span className="text-base font-medium text-navy">
                        {site.address.line1}
                        <br />
                        {site.address.city}, {site.address.province}{" "}
                        {site.address.postal}
                      </span>
                    </span>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="flex-1">
                    <Link href="/quote">
                      <FileText />
                      Get a Quote
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="flex-1">
                    <a href={`tel:${site.phone}`}>
                      <Phone />
                      Call now
                    </a>
                  </Button>
                </div>
                <Button asChild size="lg" variant="outline" className="w-full">
                  <a href={directions} target="_blank" rel="noopener noreferrer">
                    <Navigation />
                    Directions
                  </a>
                </Button>
              </Card>
            </Reveal>

            {/* Hours */}
            <Reveal delay={0.08}>
              <Card className="p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Clock className="size-5 text-primary" />
                  <h2 className="font-display text-lg font-bold text-navy">
                    Shop hours
                  </h2>
                </div>
                <dl className="mt-5 divide-y divide-border">
                  {site.hours.map((h) => (
                    <div
                      key={h.day}
                      className="flex items-center justify-between py-3 text-sm"
                    >
                      <dt className="font-medium text-navy">{h.day}</dt>
                      <dd className="tabular text-muted-foreground">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={0.12}>
            <div className="h-full overflow-hidden rounded-xl border border-border shadow-sm">
              <iframe
                title={`Map to ${site.name}`}
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[420px] w-full"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
