"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { TourPackage, Vehicle } from "@/types/content";
import { PackageCard, VehicleCard } from "@/components/cards";
import { Input, Select } from "@/components/enquiry/fields";

const capacityBands = [
  { value: "1-4", label: "Up to 4", min: 1, max: 4 },
  { value: "5-8", label: "5 – 8", min: 5, max: 8 },
  { value: "9-17", label: "9 – 17", min: 9, max: 17 },
  { value: "18+", label: "18 and above", min: 18, max: 999 },
];

function Empty({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-[12px] border border-dashed border-line bg-white px-6 py-14 text-center">
      <p className="font-serif text-xl text-kumkum">Nothing matches these filters.</p>
      <p className="mt-2 text-sm text-muted">Try another option, or tell us what you need and we will help.</p>
      <button type="button" onClick={onReset} className="mt-5 text-sm font-semibold text-kumkum underline decoration-haldi underline-offset-4">
        Clear filters
      </button>
    </div>
  );
}

function FilterBar({ children, count, label }: { children: React.ReactNode; count: number; label: string }) {
  return (
    <div className="mb-8 rounded-[12px] border border-line bg-white p-4 shadow-[var(--shadow-soft)] md:p-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-kumkum">
          <SlidersHorizontal className="h-4 w-4 text-haldi-dark" aria-hidden="true" /> Filter {label}
        </p>
        <p className="text-sm text-muted" aria-live="polite">
          {count} {count === 1 ? "result" : "results"}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{children}</div>
    </div>
  );
}

export function VehicleBrowser({ vehicles }: { vehicles: Vehicle[] }) {
  const [category, setCategory] = useState("");
  const [capacity, setCapacity] = useState("");
  const [ac, setAc] = useState("");
  const categories = useMemo(() => [...new Set(vehicles.map((v) => v.category))], [vehicles]);

  const list = vehicles.filter((v) => {
    if (category && v.category !== category) return false;
    const band = capacityBands.find((b) => b.value === capacity);
    if (band && (v.seats < band.min || v.seats > band.max)) return false;
    if (ac === "ac" && !v.ac) return false;
    if (ac === "non-ac" && v.ac) return false;
    return true;
  });
  const reset = () => {
    setCategory("");
    setCapacity("");
    setAc("");
  };

  return (
    <>
      <FilterBar count={list.length} label="vehicles">
        <label className="sr-only" htmlFor="f-cat">Category</label>
        <Select id="f-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </Select>
        <label className="sr-only" htmlFor="f-cap">Capacity</label>
        <Select id="f-cap" value={capacity} onChange={(e) => setCapacity(e.target.value)}>
          <option value="">Any capacity</option>
          {capacityBands.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label} seats
            </option>
          ))}
        </Select>
        <label className="sr-only" htmlFor="f-ac">AC</label>
        <Select id="f-ac" value={ac} onChange={(e) => setAc(e.target.value)}>
          <option value="">AC &amp; Non-AC</option>
          <option value="ac">AC only</option>
          <option value="non-ac">Non-AC only</option>
        </Select>
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-line text-sm font-medium text-muted transition hover:border-kumkum hover:text-kumkum"
        >
          <X className="h-4 w-4" aria-hidden="true" /> Reset
        </button>
      </FilterBar>
      {list.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((v) => (
            <VehicleCard key={v.slug} vehicle={v} />
          ))}
        </div>
      ) : (
        <Empty onReset={reset} />
      )}
    </>
  );
}

export function PackageBrowser({ packages }: { packages: TourPackage[] }) {
  const [q, setQ] = useState("");
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const dests = useMemo(() => [...new Set(packages.map((p) => p.destination))], [packages]);

  const term = q.trim().toLowerCase();
  const list = packages.filter((p) => {
    if (term && ![p.name, p.destination, ...p.places].some((t) => t.toLowerCase().includes(term))) return false;
    if (destination && p.destination !== destination) return false;
    if (duration === "1" && p.durationDays !== 1) return false;
    if (duration === "2-3" && (p.durationDays < 2 || p.durationDays > 3)) return false;
    if (duration === "4+" && p.durationDays < 4) return false;
    return true;
  });
  const reset = () => {
    setQ("");
    setDestination("");
    setDuration("");
  };

  return (
    <>
      <FilterBar count={list.length} label="packages">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <label className="sr-only" htmlFor="f-q">Search packages</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <Input id="f-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a place or package" className="pl-9" />
        </div>
        <label className="sr-only" htmlFor="f-dest">Destination</label>
        <Select id="f-dest" value={destination} onChange={(e) => setDestination(e.target.value)}>
          <option value="">All destinations</option>
          {dests.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </Select>
        <label className="sr-only" htmlFor="f-dur">Duration</label>
        <Select id="f-dur" value={duration} onChange={(e) => setDuration(e.target.value)}>
          <option value="">Any duration</option>
          <option value="1">1 day</option>
          <option value="2-3">2 – 3 days</option>
          <option value="4+">4 days or more</option>
        </Select>
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-line text-sm font-medium text-muted transition hover:border-kumkum hover:text-kumkum"
        >
          <X className="h-4 w-4" aria-hidden="true" /> Reset
        </button>
      </FilterBar>
      {list.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <PackageCard key={p.slug} pkg={p} />
          ))}
        </div>
      ) : (
        <Empty onReset={reset} />
      )}
    </>
  );
}
