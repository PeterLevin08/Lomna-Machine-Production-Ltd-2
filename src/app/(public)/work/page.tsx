import type { Metadata } from "next";

import { workItems } from "@/lib/site";
import { Container } from "@/components/site/section";
import { PageHeader } from "@/components/site/page-header";
import { CtaBand } from "@/components/site/cta-band";
import { WorkGallery } from "@/components/site/work-gallery";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "A gallery of precision-machined parts, TSSA-certified fittings, and custom fabrications from Lomna Machine Products.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Work"
        eyebrow="Selected Work"
        title="Precision parts and fabrications off our floor."
        intro="A look at the kind of machining and fabrication we do every day. Filter by category, or tap any piece to view it closer."
        bgImage="/work-header.jpg"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <WorkGallery items={workItems} />

          <p className="mt-12 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            These are placeholder frames. Send us your project photos and
            we&apos;ll drop them straight into this gallery — organized by
            category, with the lightbox and filtering ready to go.
          </p>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
