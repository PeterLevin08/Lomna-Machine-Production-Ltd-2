import { site } from "@/lib/site";

export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "MachineShop",
    name: site.name,
    description: site.description,
    foundingDate: String(site.established),
    telephone: site.phone,
    url: "https://lomnamachine.com",
    areaServed: "Greater Toronto Area",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: site.address.city,
      addressRegion: site.address.province,
      postalCode: site.address.postal,
      addressCountry: "CA",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    knowsAbout: [
      "Precision machining",
      "Custom machining",
      "TSSA-certified welded industrial fittings",
      "Non-welded industrial fittings",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
