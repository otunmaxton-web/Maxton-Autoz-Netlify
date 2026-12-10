"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { MAX_PRICE_OPTIONS, formatCad } from "@/lib/vehicle-format";

/** Homepage search bar. Sends the visitor to /inventory with the chosen filters applied. */
export default function HomeSearch({ makes }: { makes: string[] }) {
  const router = useRouter();

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    for (const key of ["q", "make", "maxPrice"]) {
      const value = String(data.get(key) ?? "").trim();
      if (value) params.set(key, value);
    }
    const query = params.toString();
    router.push(query ? `/inventory?${query}` : "/inventory");
  }

  return (
    // The form also works without JavaScript: it submits straight to /inventory.
    <form
      action="/inventory"
      method="get"
      role="search"
      aria-label="Search inventory"
      onSubmit={onSubmit}
      className="card grid gap-4 p-5 shadow-lift md:grid-cols-[1.5fr_1fr_1fr_auto] md:items-end md:p-6"
      data-testid="home-search"
    >
      <div>
        <label htmlFor="home-search-keyword" className="label">
          Keyword
        </label>
        <input
          id="home-search-keyword"
          name="q"
          type="search"
          placeholder="Make, model or body type"
          className="input"
          autoComplete="off"
          data-testid="home-search-keyword"
        />
      </div>
      <div>
        <label htmlFor="home-search-make" className="label">
          Make
        </label>
        <select id="home-search-make" name="make" defaultValue="" className="input" data-testid="home-search-make">
          <option value="">All makes</option>
          {makes.map((make) => (
            <option key={make} value={make}>
              {make}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="home-search-max-price" className="label">
          Maximum price
        </label>
        <select
          id="home-search-max-price"
          name="maxPrice"
          defaultValue=""
          className="input"
          data-testid="home-search-max-price"
        >
          <option value="">No maximum</option>
          {MAX_PRICE_OPTIONS.map((price) => (
            <option key={price} value={price}>
              Up to {formatCad(price)}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn-primary" data-testid="home-search-submit">
        <Search size={16} aria-hidden="true" />
        Search Inventory
      </button>
    </form>
  );
}
