import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

import { site } from "@/lib/site";
import { PageHeader } from "@/components/site/page-header";
import { ContactSection } from "@/components/site/contact-section";
import { Container } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact & Location",
  description: `Call Lomna Machine Products at ${site.phoneDisplay} or visit us at ${site.address.line1}, ${site.address.city}, ${site.address.province} ${site.address.postal}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Contact"
        eyebrow="Contact & Location"
        title="Let's talk about your project."
        intro="The fastest way to get a quote is to give the shop a call. We're happy to talk through drawings, materials, and timelines."
      />

      <section className="py-10 sm:py-14">
        <Container>
          <Card className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                <FileText className="size-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-navy">
                  Prefer to submit details online?
                </h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Fill out our quote form with your specs, materials, and
                  quantities and we&apos;ll get back to you promptly.
                </p>
              </div>
            </div>
            <Button asChild className="shrink-0">
              <Link href="/quote">
                Request a Quote Online
                <ArrowRight />
              </Link>
            </Button>
          </Card>
        </Container>
      </section>

      <ContactSection />
    </>
  );
}
