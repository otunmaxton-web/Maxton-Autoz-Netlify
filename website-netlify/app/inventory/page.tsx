import type { Metadata } from "next";
import { Suspense } from "react";
import InventoryBrowser from "@/components/InventoryBrowser";
import PageHeader from "@/components/PageHeader";
import VehicleCard from "@/components/VehicleCard";
import CtaBand from "@/components/CtaBand";
import type { ListedVehicle } from "@/lib/inventory";
import { listedInventory } from "@/lib/listing";

export const metadata: Metadata = {
  title: "Used Car Inventory in Calgary, AB",
  description:
    "Browse affordable used cars, SUVs and hatchbacks from Maxton Autoz and Services Inc. in Calgary, Alberta. Search by make, model, year, price, body style and kilometres. All prices in Canadian dollars.",
  alternates: { canonical: "/inventory" },
};

/** Shown while the interactive filters load, and to visitors without JavaScript. */
function InventoryList({ inventory }: { inventory: ListedVehicle[] }) {
  return (
    <div className="container-page py-10 md:py-14">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {inventory.map((vehicle) => (
          <li key={vehicle.id} className="flex flex-col [&>article]:flex-1">
            <VehicleCard vehicle={vehicle} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function InventoryPage() {
  const inventory = await listedInventory();

  return (
    <>
      <PageHeader
        eyebrow="Inventory"
        title="Used vehicles in Calgary"
        lead="Search and filter every vehicle we have listed. Each listing shows its status: Available vehicles can be viewed and bought now, and Coming Soon vehicles are not for sale yet. All prices are in Canadian dollars."
      />
      <Suspense fallback={<InventoryList inventory={inventory} />}>
        <InventoryBrowser vehicles={inventory} />
      </Suspense>
      <CtaBand
        title="Not seeing what you need?"
        text="Tell us what you are looking for and what you can comfortably spend. We will let you know if we can help."
      />
    </>
  );
}
