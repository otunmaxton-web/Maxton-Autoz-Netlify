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
    "Browse affordable used cars, SUVs and hatchbacks from Maxton Autoz and Services Inc. in Calgary, Alberta. Filter by make, price, body type and kilometres. All prices in Canadian dollars.",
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

export default function InventoryPage() {
  const inventory = listedInventory();

  return (
    <>
      <PageHeader
        eyebrow="Inventory"
        title="Used vehicles in Calgary"
        lead="Every listing shows its status. Vehicles marked Available can be viewed and bought now. Vehicles marked Coming Soon are not available for sale yet. All prices are in Canadian dollars."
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
