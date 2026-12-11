import type { Metadata } from "next";
import { Suspense } from "react";
import CompareView from "@/components/CompareView";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import { listedInventory } from "@/lib/listing";

export const metadata: Metadata = {
  title: "Compare Vehicles",
  description:
    "Compare two or three used vehicles from Maxton Autoz and Services Inc. in Calgary, Alberta side by side: price, kilometres, body type, drivetrain and availability.",
  alternates: { canonical: "/compare" },
  // What this page shows depends on the vehicles picked, so it is left out of search results.
  robots: { index: false, follow: true },
};

export default async function ComparePage() {
  const inventory = await listedInventory();

  return (
    <>
      <PageHeader
        eyebrow="Compare"
        title="Compare vehicles side by side"
        lead="Choose two or three vehicles to see their price, kilometres, body type and availability next to each other."
      />
      <Suspense
        fallback={
          <div className="container-page py-10 md:py-14">
            <p className="text-sm text-muted">Loading your comparison.</p>
          </div>
        }
      >
        <CompareView vehicles={inventory} />
      </Suspense>
      <CtaBand
        title="Have a question about one of these?"
        text="Call or email us and we will share the vehicle information and history we have."
      />
    </>
  );
}
