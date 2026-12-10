"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import VehicleCard from "./VehicleCard";
import { MAX_COMPARE, cleanCompareIds, compareHref } from "@/lib/compare";
import type { ListedVehicle } from "@/lib/inventory";
import {
  KILOMETRE_RANGES,
  MAX_PRICE_OPTIONS,
  MIN_PRICE_OPTIONS,
  SORT_OPTIONS,
  STATUS_LABELS,
  formatCad,
  vehicleName,
} from "@/lib/vehicle-format";

type Filters = {
  q: string;
  make: string;
  minPrice: string;
  maxPrice: string;
  body: string;
  km: string;
  status: string;
  sort: string;
};

const DEFAULTS: Filters = {
  q: "",
  make: "",
  minPrice: "",
  maxPrice: "",
  body: "",
  km: "",
  status: "",
  sort: "featured",
};

const FILTER_KEYS = Object.keys(DEFAULTS) as (keyof Filters)[];

type Choices = { makes: string[]; bodyTypes: string[] };

/** Reads filters from the address bar, ignoring anything that is not a known option. */
function parseFilters(params: URLSearchParams, { makes, bodyTypes }: Choices): Filters {
  const pick = (key: string, allowed: readonly string[]) => {
    const value = params.get(key) ?? "";
    return allowed.includes(value) ? value : "";
  };
  return {
    q: (params.get("q") ?? "").slice(0, 80),
    make: pick("make", makes),
    minPrice: pick("minPrice", MIN_PRICE_OPTIONS.map(String)),
    maxPrice: pick("maxPrice", MAX_PRICE_OPTIONS.map(String)),
    body: pick("body", bodyTypes),
    km: pick("km", KILOMETRE_RANGES.map((range) => range.value)),
    status: pick("status", Object.keys(STATUS_LABELS)),
    sort: pick("sort", SORT_OPTIONS.map((option) => option.value)) || DEFAULTS.sort,
  };
}

function serialise(filters: Filters, compareIds: string[]): string {
  const params = new URLSearchParams();
  for (const key of FILTER_KEYS) {
    const value = key === "q" ? filters.q.trim() : filters[key];
    if (value && value !== DEFAULTS[key]) params.set(key, value);
  }
  // Vehicles ticked for comparison are kept in the address too, so Back returns to the same selection.
  for (const id of compareIds) params.append("compare", id);
  return params.toString();
}

function applyFilters(vehicles: ListedVehicle[], filters: Filters) {
  const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
  const min = filters.minPrice ? Number(filters.minPrice) : null;
  const max = filters.maxPrice ? Number(filters.maxPrice) : null;
  const priceFilterOn = min !== null || max !== null;
  const kmRange = KILOMETRE_RANGES.find((range) => range.value === filters.km);

  let hiddenForPrice = 0;

  const matches = vehicles.filter((vehicle) => {
    const haystack =
      `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim ?? ""} ${vehicle.bodyType} ${vehicle.drivetrain}`.toLowerCase();
    if (!words.every((word) => haystack.includes(word))) return false;
    if (filters.make && vehicle.make !== filters.make) return false;
    if (filters.body && vehicle.bodyType !== filters.body) return false;
    if (filters.status && vehicle.status !== filters.status) return false;
    if (kmRange && (vehicle.kilometres < kmRange.min || vehicle.kilometres > kmRange.max)) return false;
    if (priceFilterOn) {
      // A price that is still to be confirmed cannot honestly be placed in a price range.
      if (vehicle.price === null) {
        hiddenForPrice += 1;
        return false;
      }
      if (min !== null && vehicle.price < min) return false;
      if (max !== null && vehicle.price > max) return false;
    }
    return true;
  });

  const byPrice = (direction: 1 | -1) => (a: ListedVehicle, b: ListedVehicle) => {
    // Vehicles without a confirmed price always go last.
    if (a.price === null || b.price === null) return Number(a.price === null) - Number(b.price === null);
    return (a.price - b.price) * direction;
  };

  const sorted = [...matches];
  if (filters.sort === "price-asc") sorted.sort(byPrice(1));
  else if (filters.sort === "price-desc") sorted.sort(byPrice(-1));
  else if (filters.sort === "km-asc") sorted.sort((a, b) => a.kilometres - b.kilometres);
  else sorted.sort((a, b) => Number(b.status === "available") - Number(a.status === "available"));

  return { results: sorted, hiddenForPrice };
}

export default function InventoryBrowser({ vehicles }: { vehicles: ListedVehicle[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();

  // The choices in the Make and Body type menus come from the vehicles themselves.
  const choices = useMemo<Choices>(
    () => ({
      makes: Array.from(new Set(vehicles.map((vehicle) => vehicle.make))).sort(),
      bodyTypes: Array.from(new Set(vehicles.map((vehicle) => vehicle.bodyType))).sort(),
    }),
    [vehicles],
  );
  const { makes, bodyTypes } = choices;

  const knownIds = useMemo(() => vehicles.map((vehicle) => vehicle.id), [vehicles]);

  const [filters, setFilters] = useState<Filters>(() => parseFilters(searchParams, choices));
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    cleanCompareIds(searchParams.getAll("compare"), knownIds),
  );
  const [panelOpen, setPanelOpen] = useState(false);
  const lastQuery = useRef(query);

  // The address changed from outside (a menu link, the homepage search, Back).
  useEffect(() => {
    if (query !== lastQuery.current) {
      lastQuery.current = query;
      const params = new URLSearchParams(query);
      setFilters(parseFilters(params, choices));
      setCompareIds(cleanCompareIds(params.getAll("compare"), knownIds));
    }
  }, [query, choices, knownIds]);

  // Keep the address in step with the filters so a filtered view can be shared.
  useEffect(() => {
    const next = serialise(filters, compareIds);
    if (next !== lastQuery.current) {
      lastQuery.current = next;
      window.history.replaceState(null, "", next ? `${pathname}?${next}` : pathname);
    }
  }, [filters, compareIds, pathname]);

  const { results, hiddenForPrice } = useMemo(() => applyFilters(vehicles, filters), [vehicles, filters]);

  const compared = compareIds.flatMap((id) => vehicles.find((vehicle) => vehicle.id === id) ?? []);
  const compareFull = compareIds.length >= MAX_COMPARE;
  const toggleCompare = (id: string) =>
    setCompareIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      return current.length < MAX_COMPARE ? [...current, id] : current;
    });

  const update = (key: keyof Filters) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFilters((current) => ({ ...current, [key]: event.target.value }));

  const activeCount = FILTER_KEYS.filter(
    (key) => key !== "sort" && key !== "q" && filters[key] !== DEFAULTS[key],
  ).length;
  const anyActive = FILTER_KEYS.some((key) => (key === "q" ? filters.q.trim() !== "" : filters[key] !== DEFAULTS[key]));

  return (
    <div className="container-page py-10 md:py-14" data-testid="inventory-browser">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="inventory-keyword" className="label">
            Keyword search
          </label>
          <div className="relative">
            <Search
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              id="inventory-keyword"
              type="search"
              value={filters.q}
              onChange={update("q")}
              placeholder="Try a make, model or body type"
              className="input pl-10"
              autoComplete="off"
              data-testid="filter-keyword"
            />
          </div>
        </div>
        <div className="sm:w-64">
          <label htmlFor="inventory-sort" className="label">
            Sort by
          </label>
          <select
            id="inventory-sort"
            value={filters.sort}
            onChange={update("sort")}
            className="input"
            data-testid="sort-select"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="btn-secondary lg:hidden"
          aria-expanded={panelOpen}
          aria-controls="inventory-filters"
          onClick={() => setPanelOpen((value) => !value)}
          data-testid="filters-toggle"
        >
          <SlidersHorizontal size={16} aria-hidden="true" />
          {panelOpen ? "Hide filters" : "Show filters"}
          {activeCount > 0 && ` (${activeCount})`}
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside>
          <form
            id="inventory-filters"
            role="search"
            aria-label="Filter inventory"
            onSubmit={(event) => event.preventDefault()}
            className={`card space-y-5 p-5 lg:sticky lg:top-24 lg:block ${panelOpen ? "block" : "hidden"}`}
          >
            <div>
              <label htmlFor="filter-make" className="label">
                Make
              </label>
              <select id="filter-make" value={filters.make} onChange={update("make")} className="input" data-testid="filter-make">
                <option value="">All makes</option>
                {makes.map((make) => (
                  <option key={make} value={make}>
                    {make}
                  </option>
                ))}
              </select>
            </div>

            <fieldset>
              <legend className="label">Price range (CAD)</legend>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="filter-min-price" className="sr-only">
                    Minimum price
                  </label>
                  <select
                    id="filter-min-price"
                    value={filters.minPrice}
                    onChange={update("minPrice")}
                    className="input"
                    data-testid="filter-min-price"
                  >
                    <option value="">No min</option>
                    {MIN_PRICE_OPTIONS.map((price) => (
                      <option key={price} value={price}>
                        {formatCad(price)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="filter-max-price" className="sr-only">
                    Maximum price
                  </label>
                  <select
                    id="filter-max-price"
                    value={filters.maxPrice}
                    onChange={update("maxPrice")}
                    className="input"
                    data-testid="filter-max-price"
                  >
                    <option value="">No max</option>
                    {MAX_PRICE_OPTIONS.map((price) => (
                      <option key={price} value={price}>
                        {formatCad(price)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </fieldset>

            <div>
              <label htmlFor="filter-body" className="label">
                Body type
              </label>
              <select id="filter-body" value={filters.body} onChange={update("body")} className="input" data-testid="filter-body">
                <option value="">All body types</option>
                {bodyTypes.map((body) => (
                  <option key={body} value={body}>
                    {body}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-km" className="label">
                Kilometres
              </label>
              <select id="filter-km" value={filters.km} onChange={update("km")} className="input" data-testid="filter-km">
                <option value="">Any kilometres</option>
                {KILOMETRE_RANGES.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-status" className="label">
                Availability
              </label>
              <select
                id="filter-status"
                value={filters.status}
                onChange={update("status")}
                className="input"
                data-testid="filter-status"
              >
                <option value="">Available and Coming Soon</option>
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setFilters(DEFAULTS)}
              disabled={!anyActive}
              className="btn-secondary w-full disabled:cursor-not-allowed disabled:opacity-50"
              data-testid="clear-filters"
            >
              Clear filters
            </button>
          </form>
        </aside>

        <div>
          <p className="text-sm font-semibold text-ink" role="status" aria-live="polite" data-testid="results-count">
            Showing {results.length} of {vehicles.length} vehicles
          </p>
          <p className="mt-1 text-sm text-muted" data-testid="compare-hint">
            Tick Compare on two or three vehicles to see them side by side.
          </p>
          {hiddenForPrice > 0 && (
            <p className="mt-1 text-sm text-muted" data-testid="price-filter-note">
              {hiddenForPrice === 1
                ? "1 vehicle with a price still to be confirmed is not shown while a price filter is on."
                : `${hiddenForPrice} vehicles with a price still to be confirmed are not shown while a price filter is on.`}
            </p>
          )}

          {results.length > 0 ? (
            <ul className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-3" data-testid="inventory-grid">
              {results.map((vehicle, index) => (
                <li key={vehicle.id} className="flex">
                  <div className="flex w-full flex-col [&>article]:flex-1">
                    <VehicleCard
                      vehicle={vehicle}
                      priority={index < 3}
                      compare={{
                        checked: compareIds.includes(vehicle.id),
                        disabled: compareFull && !compareIds.includes(vehicle.id),
                        onChange: () => toggleCompare(vehicle.id),
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="card mt-5 p-10 text-center" data-testid="inventory-empty">
              <h2 className="h3">No vehicles match those filters</h2>
              <p className="mt-2 text-sm text-muted">
                Try removing a filter, or contact us and tell us what you are looking for.
              </p>
              <button type="button" onClick={() => setFilters(DEFAULTS)} className="btn-primary mt-6">
                Clear filters
              </button>
            </div>
          )}

          {/* Stays at the bottom of the screen while vehicles are ticked for comparison. */}
          {compared.length > 0 && (
            <div className="sticky bottom-4 z-20 mt-8" data-testid="compare-tray">
              <div className="flex flex-col gap-3 rounded-card bg-ink p-4 text-white shadow-lift sm:flex-row sm:items-center sm:justify-between sm:pl-5">
                <p className="text-sm" role="status" aria-live="polite" data-testid="compare-status">
                  <span className="font-semibold">
                    {compared.length} of {MAX_COMPARE} chosen to compare:
                  </span>{" "}
                  <span className="text-white/70">{compared.map(vehicleName).join(", ")}.</span>
                  {compared.length === 1 && " Tick one or two more."}
                </p>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => setCompareIds([])}
                    className="btn-outline-light px-4"
                    data-testid="compare-clear"
                  >
                    Clear
                  </button>
                  {compared.length > 1 && (
                    <Link href={compareHref(compareIds)} className="btn-primary flex-1" data-testid="compare-go">
                      Compare {compared.length} Vehicles
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
