"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import VehicleCard from "./VehicleCard";
import { MAX_COMPARE, cleanCompareIds, compareHref } from "@/lib/compare";
import type { ListedVehicle } from "@/lib/inventory";
import {
  ACCIDENT_LABELS,
  KILOMETRE_RANGES,
  RECENT_DAYS,
  SORT_OPTIONS,
  STATUS_LABELS,
  accidentLabel,
  askingPrice,
  formatCad,
  vehicleName,
} from "@/lib/vehicle-format";

/* ───────────────────────────── Filter definitions ───────────────────────────── */

/** Filters chosen from a list. The choices are the values the vehicles really have. */
const SELECTS = [
  { key: "make", label: "Make", any: "All makes", core: true, value: (v: ListedVehicle) => v.make },
  { key: "model", label: "Model", any: "All models", core: true, value: (v: ListedVehicle) => v.model },
  { key: "body", label: "Body style", any: "All body styles", core: true, value: (v: ListedVehicle) => v.bodyType },
  { key: "trim", label: "Trim", any: "Any trim", core: false, value: (v: ListedVehicle) => v.trim },
  { key: "drivetrain", label: "Drivetrain", any: "Any drivetrain", core: false, value: (v: ListedVehicle) => v.drivetrain },
  { key: "transmission", label: "Transmission", any: "Any transmission", core: false, value: (v: ListedVehicle) => v.transmission },
  { key: "fuel", label: "Fuel type", any: "Any fuel type", core: false, value: (v: ListedVehicle) => v.fuelType },
  { key: "extColour", label: "Exterior colour", any: "Any colour", core: false, value: (v: ListedVehicle) => v.exteriorColour },
  { key: "intColour", label: "Interior colour", any: "Any colour", core: false, value: (v: ListedVehicle) => v.interiorColour },
  { key: "condition", label: "Vehicle condition", any: "Any condition", core: false, value: (v: ListedVehicle) => v.condition },
  { key: "location", label: "Location", any: "Any location", core: false, value: (v: ListedVehicle) => v.location },
  { key: "status", label: "Availability", any: "Any availability", core: true, value: (v: ListedVehicle) => v.status },
] as const;

type SelectKey = (typeof SELECTS)[number]["key"];

/** Tick-box filters. Each is only offered when at least one vehicle qualifies. */
const TOGGLES = [
  { key: "carfax", label: "CARFAX report available", test: (v: ListedVehicle) => v.carfaxUrl !== null },
  {
    key: "accident",
    label: ACCIDENT_LABELS["none-reported"],
    test: (v: ListedVehicle) => accidentLabel(v) === ACCIDENT_LABELS["none-reported"],
  },
  { key: "financing", label: "Financing can be discussed", test: (v: ListedVehicle) => v.financingAvailable },
  { key: "recent", label: `Added in the last ${RECENT_DAYS} days`, test: isRecent },
] as const;

type ToggleKey = (typeof TOGGLES)[number]["key"];
type NumberKey = "minYear" | "maxYear" | "minPrice" | "maxPrice";
type FilterKey = "q" | SelectKey | ToggleKey | NumberKey | "km" | "features" | "sort";
type Filters = Record<FilterKey, string>;

const NUMBER_KEYS: NumberKey[] = ["minYear", "maxYear", "minPrice", "maxPrice"];

const DEFAULTS = {
  q: "",
  ...Object.fromEntries(SELECTS.map((item) => [item.key, ""])),
  ...Object.fromEntries(TOGGLES.map((item) => [item.key, ""])),
  ...Object.fromEntries(NUMBER_KEYS.map((key) => [key, ""])),
  km: "",
  features: "",
  sort: "featured",
} as Filters;

const FILTER_KEYS = Object.keys(DEFAULTS) as FilterKey[];

/** How many vehicles are shown before "Load more" is needed. */
const PAGE_SIZE = 9;

function isRecent(vehicle: ListedVehicle): boolean {
  if (!vehicle.addedOn) return false;
  const age = Date.now() - new Date(vehicle.addedOn).getTime();
  return age >= 0 && age <= RECENT_DAYS * 24 * 60 * 60 * 1000;
}

const unique = (values: (string | null)[]) =>
  Array.from(new Set(values.filter((value): value is string => Boolean(value)))).sort((a, b) => a.localeCompare(b));

type Choices = Record<SelectKey, string[]> & { features: string[]; years: number[] };

function buildChoices(vehicles: ListedVehicle[]): Choices {
  const choices = Object.fromEntries(
    SELECTS.map((item) => [item.key, unique(vehicles.map(item.value))]),
  ) as Record<SelectKey, string[]>;
  return {
    ...choices,
    features: unique(vehicles.flatMap((vehicle) => vehicle.features)),
    years: Array.from(new Set(vehicles.map((vehicle) => vehicle.year))).sort((a, b) => a - b),
  };
}

/** Reads filters from the address bar, ignoring anything that is not a known option. */
function parseFilters(params: URLSearchParams, choices: Choices): Filters {
  const filters = { ...DEFAULTS };
  filters.q = (params.get("q") ?? "").slice(0, 80);
  for (const { key } of SELECTS) {
    const value = params.get(key) ?? "";
    if (choices[key].includes(value)) filters[key] = value;
  }
  for (const { key } of TOGGLES) if (params.get(key) === "1") filters[key] = "1";
  for (const key of NUMBER_KEYS) {
    const value = params.get(key) ?? "";
    if (/^\d{1,7}$/.test(value)) filters[key] = value;
  }
  const km = params.get("km") ?? "";
  if (KILOMETRE_RANGES.some((range) => range.value === km)) filters.km = km;
  filters.features = (params.get("features") ?? "")
    .split(",")
    .filter((feature) => choices.features.includes(feature))
    .join(",");
  const sort = params.get("sort") ?? "";
  if (SORT_OPTIONS.some((option) => option.value === sort)) filters.sort = sort;
  return filters;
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
  const number = (key: NumberKey) => (filters[key] ? Number(filters[key]) : null);
  const [minYear, maxYear, minPrice, maxPrice] = NUMBER_KEYS.map(number);
  const priceFilterOn = minPrice !== null || maxPrice !== null;
  const kmRange = KILOMETRE_RANGES.find((range) => range.value === filters.km);
  const wanted = filters.features ? filters.features.split(",") : [];

  let hiddenForPrice = 0;

  const matches = vehicles.filter((vehicle) => {
    const haystack = [
      vehicle.year,
      vehicle.make,
      vehicle.model,
      vehicle.trim,
      vehicle.bodyType,
      vehicle.drivetrain,
      vehicle.transmission,
      vehicle.fuelType,
      vehicle.exteriorColour,
      vehicle.stockNumber,
      ...vehicle.features,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    if (!words.every((word) => haystack.includes(word))) return false;
    for (const item of SELECTS) if (filters[item.key] && item.value(vehicle) !== filters[item.key]) return false;
    for (const item of TOGGLES) if (filters[item.key] && !item.test(vehicle)) return false;
    if (minYear !== null && vehicle.year < minYear) return false;
    if (maxYear !== null && vehicle.year > maxYear) return false;
    if (kmRange && (vehicle.kilometres < kmRange.min || vehicle.kilometres > kmRange.max)) return false;
    if (!wanted.every((feature) => vehicle.features.includes(feature))) return false;
    if (priceFilterOn) {
      // A vehicle without a price to show cannot honestly be placed in a price range.
      const price = askingPrice(vehicle);
      if (price === null) {
        hiddenForPrice += 1;
        return false;
      }
      if (minPrice !== null && price < minPrice) return false;
      if (maxPrice !== null && price > maxPrice) return false;
    }
    return true;
  });

  const byPrice = (direction: 1 | -1) => (a: ListedVehicle, b: ListedVehicle) => {
    // Vehicles without a price to show always go last.
    const [x, y] = [askingPrice(a), askingPrice(b)];
    if (x === null || y === null) return Number(x === null) - Number(y === null);
    return (x - y) * direction;
  };

  // The list arrives in display order (Available first), which is what "featured" keeps.
  const sorted = [...matches];
  if (filters.sort === "price-asc") sorted.sort(byPrice(1));
  else if (filters.sort === "price-desc") sorted.sort(byPrice(-1));
  else if (filters.sort === "km-asc") sorted.sort((a, b) => a.kilometres - b.kilometres);
  else if (filters.sort === "year-desc") sorted.sort((a, b) => b.year - a.year);
  else if (filters.sort === "newest") sorted.sort((a, b) => (b.addedOn ?? "").localeCompare(a.addedOn ?? ""));

  return { results: sorted, hiddenForPrice };
}

/** The wording of each active filter, shown as a removable chip. */
function activeChips(filters: Filters): { key: FilterKey; label: string; feature?: string }[] {
  const chips: { key: FilterKey; label: string; feature?: string }[] = [];
  if (filters.q.trim()) chips.push({ key: "q", label: `"${filters.q.trim()}"` });
  for (const item of SELECTS) {
    const value = filters[item.key];
    if (value) {
      const text = item.key === "status" ? STATUS_LABELS[value as keyof typeof STATUS_LABELS] : value;
      chips.push({ key: item.key, label: `${item.label}: ${text}` });
    }
  }
  if (filters.minYear) chips.push({ key: "minYear", label: `From ${filters.minYear}` });
  if (filters.maxYear) chips.push({ key: "maxYear", label: `Up to ${filters.maxYear}` });
  if (filters.minPrice) chips.push({ key: "minPrice", label: `From ${formatCad(Number(filters.minPrice))}` });
  if (filters.maxPrice) chips.push({ key: "maxPrice", label: `Up to ${formatCad(Number(filters.maxPrice))}` });
  const km = KILOMETRE_RANGES.find((range) => range.value === filters.km);
  if (km) chips.push({ key: "km", label: km.label });
  for (const item of TOGGLES) if (filters[item.key]) chips.push({ key: item.key, label: item.label });
  for (const feature of filters.features ? filters.features.split(",") : []) {
    chips.push({ key: "features", label: feature, feature });
  }
  return chips;
}

const groupTitle = "text-xs font-semibold uppercase tracking-[0.12em] text-muted";

/* ─────────────────────────────────── Component ─────────────────────────────────── */

export default function InventoryBrowser({ vehicles }: { vehicles: ListedVehicle[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();

  const choices = useMemo(() => buildChoices(vehicles), [vehicles]);
  const knownIds = useMemo(() => vehicles.map((vehicle) => vehicle.id), [vehicles]);

  const [filters, setFilters] = useState<Filters>(() => parseFilters(searchParams, choices));
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    cleanCompareIds(searchParams.getAll("compare"), knownIds),
  );
  const [panelOpen, setPanelOpen] = useState(false);
  const [shown, setShown] = useState(PAGE_SIZE);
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

  // The page behind the phone filter panel does not scroll while it is open.
  useEffect(() => {
    if (!panelOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setPanelOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [panelOpen]);

  const { results, hiddenForPrice } = useMemo(() => applyFilters(vehicles, filters), [vehicles, filters]);
  const visible = results.slice(0, shown);

  const set = (changes: Partial<Filters>) => {
    setFilters((current) => ({ ...current, ...changes }));
    setShown(PAGE_SIZE);
  };
  const clearAll = () => set({ ...DEFAULTS, sort: filters.sort });

  const compared = compareIds.flatMap((id) => vehicles.find((vehicle) => vehicle.id === id) ?? []);
  const compareFull = compareIds.length >= MAX_COMPARE;
  const toggleCompare = (id: string) =>
    setCompareIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      return current.length < MAX_COMPARE ? [...current, id] : current;
    });

  // Models are narrowed to the chosen make.
  const modelChoices = filters.make
    ? unique(vehicles.filter((vehicle) => vehicle.make === filters.make).map((vehicle) => vehicle.model))
    : choices.model;
  const optionsFor = (key: SelectKey) => (key === "model" ? modelChoices : choices[key]);
  const optionLabel = (key: SelectKey, value: string) =>
    key === "status" ? STATUS_LABELS[value as keyof typeof STATUS_LABELS] : value;

  const toggles = TOGGLES.filter((item) => vehicles.some(item.test));
  const sortOptions = SORT_OPTIONS.filter(
    (option) => option.value !== "newest" || vehicles.some((vehicle) => vehicle.addedOn),
  );
  const chips = activeChips(filters);
  const pickedFeatures = filters.features ? filters.features.split(",") : [];
  const availableCount = vehicles.filter((vehicle) => vehicle.status === "available").length;

  const select = (key: SelectKey) => {
    const item = SELECTS.find((entry) => entry.key === key)!;
    const options = optionsFor(key);
    // Beyond the main filters, a list is only worth showing when there is a real choice to make.
    if (!item.core && options.length < 2) return null;
    return (
      <div key={key}>
        <label htmlFor={`filter-${key}`} className="label">
          {item.label}
        </label>
        <select
          id={`filter-${key}`}
          value={filters[key]}
          onChange={(event) => set(key === "make" ? { make: event.target.value, model: "" } : { [key]: event.target.value })}
          className="input"
          data-testid={`filter-${key}`}
        >
          <option value="">{item.any}</option>
          {options.map((value) => (
            <option key={value} value={value}>
              {optionLabel(key, value)}
            </option>
          ))}
        </select>
      </div>
    );
  };

  const numberInput = (key: NumberKey, label: string, placeholder: string) => (
    <div>
      <label htmlFor={`filter-${key}`} className="sr-only">
        {label}
      </label>
      <input
        id={`filter-${key}`}
        type="text"
        inputMode="numeric"
        value={filters[key]}
        onChange={(event) => set({ [key]: event.target.value.replace(/\D/g, "").slice(0, 7) })}
        placeholder={placeholder}
        className="input"
        data-testid={`filter-${key}`}
      />
    </div>
  );

  const yearSelect = (key: "minYear" | "maxYear", label: string, any: string) => (
    <div>
      <label htmlFor={`filter-${key}`} className="sr-only">
        {label}
      </label>
      <select
        id={`filter-${key}`}
        value={filters[key]}
        onChange={(event) => set({ [key]: event.target.value })}
        className="input"
        data-testid={`filter-${key}`}
      >
        <option value="">{any}</option>
        {choices.years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
    </div>
  );

  const historySelects = [select("condition")].filter(Boolean);
  const moreSelects = [select("location")].filter(Boolean);

  return (
    <div className="container-page py-10 md:py-14" data-testid="inventory-browser">
      {/* Search, sort and the phone filter button */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="inventory-keyword" className="label">
            Search our inventory
          </label>
          <div className="relative">
            <Search
              size={20}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              id="inventory-keyword"
              type="search"
              value={filters.q}
              onChange={(event) => set({ q: event.target.value })}
              placeholder="Search by make, model, year, body style or stock number"
              className="input h-14 pl-12 text-base"
              autoComplete="off"
              data-testid="filter-keyword"
            />
          </div>
        </div>
        <div className="sm:w-60">
          <label htmlFor="inventory-sort" className="label">
            Sort by
          </label>
          <select
            id="inventory-sort"
            value={filters.sort}
            onChange={(event) => set({ sort: event.target.value })}
            className="input h-14"
            data-testid="sort-select"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="btn-secondary h-14 lg:hidden"
          aria-expanded={panelOpen}
          aria-controls="inventory-filters"
          onClick={() => setPanelOpen(true)}
          data-testid="filters-toggle"
        >
          <SlidersHorizontal size={16} aria-hidden="true" />
          Filters
          {chips.length > 0 && ` (${chips.length})`}
        </button>
      </div>

      {/* Body styles as one-tap categories */}
      <nav aria-label="Browse by body style" className="mt-5" data-testid="category-nav">
        <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {["", ...choices.body].map((body) => {
            const active = filters.body === body;
            const count = body ? vehicles.filter((vehicle) => vehicle.bodyType === body).length : vehicles.length;
            return (
              <li key={body || "all"} className="shrink-0">
                <button
                  type="button"
                  onClick={() => set({ body })}
                  aria-pressed={active}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-200 ${
                    active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
                  }`}
                  data-testid="category-button"
                >
                  {body || "All vehicles"}
                  <span className={active ? "text-white/60" : "text-muted"}>{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside>
          <form
            id="inventory-filters"
            role="search"
            aria-label="Filter inventory"
            onSubmit={(event) => event.preventDefault()}
            className={
              panelOpen
                ? "fixed inset-0 z-[70] flex flex-col bg-white lg:static lg:z-auto lg:block"
                : "hidden lg:block"
            }
            data-testid="filter-panel"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3 lg:hidden">
              <h2 className="font-display text-lg font-extrabold tracking-tight text-ink">Filters</h2>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                aria-label="Close filters"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink"
                data-testid="filters-close"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-7 overflow-y-auto p-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:rounded-card lg:border lg:border-line">
              <fieldset className="space-y-4">
                <legend className={groupTitle}>Vehicle</legend>
                {select("make")}
                {select("model")}
                <div>
                  <p className="label">Year</p>
                  <div className="grid grid-cols-2 gap-3">
                    {yearSelect("minYear", "Oldest year", "From")}
                    {yearSelect("maxYear", "Newest year", "To")}
                  </div>
                </div>
                {select("body")}
                {select("trim")}
                {select("drivetrain")}
                {select("fuel")}
                {select("transmission")}
                {select("extColour")}
                {select("intColour")}
              </fieldset>

              <fieldset className="space-y-4">
                <legend className={groupTitle}>Price and kilometres</legend>
                <div>
                  <p className="label">Cash price (CAD)</p>
                  <div className="grid grid-cols-2 gap-3">
                    {numberInput("minPrice", "Minimum price", "Min")}
                    {numberInput("maxPrice", "Maximum price", "Max")}
                  </div>
                </div>
                <div>
                  <label htmlFor="filter-km" className="label">
                    Kilometres
                  </label>
                  <select
                    id="filter-km"
                    value={filters.km}
                    onChange={(event) => set({ km: event.target.value })}
                    className="input"
                    data-testid="filter-km"
                  >
                    <option value="">Any kilometres</option>
                    {KILOMETRE_RANGES.map((range) => (
                      <option key={range.value} value={range.value}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                </div>
              </fieldset>

              <fieldset className="space-y-4">
                <legend className={groupTitle}>Availability and history</legend>
                {select("status")}
                {historySelects}
                {moreSelects}
                {toggles.map((item) => (
                  <label key={item.key} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm text-ink">
                    <input
                      type="checkbox"
                      checked={filters[item.key] === "1"}
                      onChange={(event) => set({ [item.key]: event.target.checked ? "1" : "" })}
                      className="h-4 w-4 accent-brand-600"
                      data-testid={`filter-${item.key}`}
                    />
                    {item.label}
                  </label>
                ))}
              </fieldset>

              {choices.features.length > 0 && (
                <fieldset>
                  <legend className={groupTitle}>Features and options</legend>
                  <div className="mt-3 space-y-1">
                    {choices.features.map((feature) => (
                      <label key={feature} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm text-ink">
                        <input
                          type="checkbox"
                          checked={pickedFeatures.includes(feature)}
                          onChange={(event) =>
                            set({
                              features: (event.target.checked
                                ? [...pickedFeatures, feature]
                                : pickedFeatures.filter((item) => item !== feature)
                              ).join(","),
                            })
                          }
                          className="h-4 w-4 accent-brand-600"
                          data-testid="filter-feature"
                        />
                        {feature}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              <button
                type="button"
                onClick={clearAll}
                disabled={chips.length === 0}
                className="btn-secondary hidden w-full disabled:cursor-not-allowed disabled:opacity-50 lg:inline-flex"
                data-testid="clear-filters"
              >
                Clear all filters
              </button>
            </div>

            <div className="flex gap-3 border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden">
              <button
                type="button"
                onClick={clearAll}
                disabled={chips.length === 0}
                className="btn-secondary flex-1 disabled:opacity-50"
                data-testid="clear-filters-mobile"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="btn-primary flex-[2]"
                data-testid="filters-apply"
              >
                Show {results.length} {results.length === 1 ? "vehicle" : "vehicles"}
              </button>
            </div>
          </form>
        </aside>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p className="font-display text-lg font-bold tracking-tight text-ink" role="status" aria-live="polite" data-testid="results-count">
              Showing {results.length} of {vehicles.length} vehicles
            </p>
            <p className="text-sm text-muted" data-testid="available-count">
              {availableCount} available now
            </p>
          </div>

          {chips.length > 0 && (
            <ul className="mt-3 flex flex-wrap items-center gap-2" aria-label="Active filters" data-testid="active-filters">
              {chips.map((chip) => (
                <li key={`${chip.key}-${chip.label}`}>
                  <button
                    type="button"
                    onClick={() =>
                      set(
                        chip.feature
                          ? { features: pickedFeatures.filter((item) => item !== chip.feature).join(",") }
                          : chip.key === "make"
                            ? { make: "", model: "" }
                            : { [chip.key]: "" },
                      )
                    }
                    aria-label={`Remove filter: ${chip.label}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-surface px-3 text-sm font-medium text-ink ring-1 ring-line transition-colors duration-200 hover:ring-ink"
                    data-testid="active-filter"
                  >
                    {chip.label}
                    <X size={14} aria-hidden="true" />
                  </button>
                </li>
              ))}
              <li>
                <button type="button" onClick={clearAll} className="link min-h-[36px] px-2 text-sm" data-testid="clear-active">
                  Clear all
                </button>
              </li>
            </ul>
          )}

          <p className="mt-2 text-sm text-muted" data-testid="compare-hint">
            Tick Compare on two or three vehicles to see them side by side.
          </p>
          {hiddenForPrice > 0 && (
            <p className="mt-1 text-sm text-muted" data-testid="price-filter-note">
              {hiddenForPrice === 1
                ? "1 vehicle without a listed price is not shown while a price filter is on."
                : `${hiddenForPrice} vehicles without a listed price are not shown while a price filter is on.`}
            </p>
          )}

          {results.length > 0 ? (
            <>
              <ul className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-3" data-testid="inventory-grid">
                {visible.map((vehicle, index) => (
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
              {results.length > visible.length && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setShown((value) => value + PAGE_SIZE)}
                    className="btn-secondary"
                    data-testid="load-more"
                  >
                    Load more vehicles ({results.length - visible.length} more)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="card mt-5 p-10 text-center" data-testid="inventory-empty">
              <h2 className="h3">No vehicles match your search</h2>
              <p className="mt-2 text-sm text-muted">
                Try removing a filter, or contact us and tell us what you are looking for.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={clearAll} className="btn-primary">
                  Clear all filters
                </button>
                <Link href="/contact" className="btn-secondary">
                  Contact us
                </Link>
              </div>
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
