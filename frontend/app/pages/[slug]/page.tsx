import React from "react";
import { notFound } from "next/navigation";

const POLICIES: Record<
  string,
  { title: string; sections: Array<{ heading: string; body: string }> }
> = {
  "privacy-policy": {
    title: "Privacy Policy",
    sections: [
      {
        heading: "Information We Collect",
        body: "DEE:WARS collects only the contact, shipping, and order preference details required to fulfill your poster and framed art orders.",
      },
      {
        heading: "How We Use Your Data",
        body: "We use your information to process orders, send dispatch tracking updates, and—if opted in—notify you of new limited-run poster drops.",
      },
    ],
  },
  "terms-and-conditions": {
    title: "Terms and Conditions",
    sections: [
      {
        heading: "Archival Print Specifications",
        body: "All posters are printed on 300 GSM archival paper. Slight color variations between calibrated screens and physical pigment ink prints are normal.",
      },
      {
        heading: "Intellectual Property",
        body: "All original graphic layouts, typography specimens, and DEE:WARS branding remain the exclusive property of DEE:WARS.",
      },
    ],
  },
  "return-policy": {
    title: "Shipping & Return Policy",
    sections: [
      {
        heading: "Dispatch & Tracking",
        body: "We process and ship all unframed and framed orders within 24–36 hours of purchase. A tracking link is shared via email once dispatched.",
      },
      {
        heading: "Damaged or Incorrect Prints",
        body: "If your poster arrives damaged in transit or with a framing defect, write to support@deewars.in within 72 hours of delivery with unboxing photos for a free replacement.",
      },
      {
        heading: "Return Eligibility",
        body: "Items must be unused, unmounted, and returned in their original protective kraft tube or corner-guarded box.",
      },
    ],
  },
  "cancellation-policy": {
    title: "Cancellation Policy",
    sections: [
      {
        heading: "Order Cancellation Window",
        body: "Orders can be cancelled within 4 hours of placement before they enter our print and framing queue.",
      },
      {
        heading: "Custom Framed Editions",
        body: "Once a framed A2 or A1 order has been assembled and sealed, cancellations are no longer possible.",
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }));
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = POLICIES[slug];
  if (!policy) notFound();

  return (
    <div className="bg-[#FBFAF8]">
      <div className="bg-[#141414] text-[#CDFF65] py-10">
        <div className="page-container">
          <h1 className="font-heading text-4xl md:text-5xl font-medium uppercase">
            {policy.title}
          </h1>
        </div>
      </div>

      <div className="page-container py-12 max-w-3xl space-y-8">
        {policy.sections.map((s) => (
          <section key={s.heading} className="space-y-2">
            <h2 className="font-heading text-2xl font-medium uppercase">
              {s.heading}
            </h2>
            <p className="text-sm md:text-base text-[#171717]/80 leading-relaxed">
              {s.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
