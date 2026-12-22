"use client";

import { useState } from "react";
import { CalendarDays, Minus, Plus, RotateCcw, Users, X } from "lucide-react";
import { site } from "@/config/site";
import { cn, whatsappUrl } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/icons";
import { TempoIcon } from "@/components/ui/motifs";
import { buttonClass } from "@/components/ui/button";

/** Stops a visitor can add to their own yatra. TODO(content): keep only places you actually cover. */
const STOPS = [
  { name: "Dwarkadhish Temple", note: "Jagat Mandir" },
  { name: "Gomti Ghat", note: "Evening aarti" },
  { name: "Rukmini Devi Temple", note: "Near Dwarka" },
  { name: "Nageshwar Jyotirlinga", note: "Jyotirlinga" },
  { name: "Gopi Talav", note: "On the Bet road" },
  { name: "Bet Dwarka", note: "Boat from Okha" },
  { name: "Shivrajpur Beach", note: "Blue Flag beach" },
  { name: "Porbandar", note: "Kirti Mandir" },
  { name: "Somnath", note: "Jyotirlinga" },
  { name: "Jamnagar", note: "Airport / city" },
];

type VehicleOption = { name: string; seats: number };

function Stepper({ label, icon, value, min, max, onChange, unit }: {
  label: string;
  icon: React.ReactNode;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="rounded-[10px] border border-dashed border-line bg-paper p-3">
      <p className="flex items-center gap-1.5 text-[13px] font-medium text-muted">
        {icon} {label}
      </p>
      <div className="mt-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Fewer ${unit}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-kumkum text-kumkum transition hover:bg-kumkum hover:text-white disabled:opacity-30"
        >
          <Minus className="h-4 w-4" />
        </button>
        <output aria-live="polite" className="min-w-12 text-center font-display text-3xl leading-none text-kumkum">
          {value}
        </output>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`More ${unit}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-kumkum bg-kumkum text-white transition hover:bg-kumkum-light disabled:opacity-30"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/**
 * Build-your-own-yatra: pick stops in the order you want them, set the group
 * size and days, see the route and a suggested vehicle, then send it all on WhatsApp.
 */
export function YatraPlanner({ vehicles, whatsapp }: { vehicles: VehicleOption[]; whatsapp: string }) {
  const [stops, setStops] = useState<string[]>(["Dwarkadhish Temple"]);
  const [people, setPeople] = useState(6);
  const [days, setDays] = useState(2);
  const [date, setDate] = useState("");

  const toggle = (name: string) => setStops((s) => (s.includes(name) ? s.filter((x) => x !== name) : [...s, name]));

  const sorted = [...vehicles].sort((a, b) => a.seats - b.seats);
  const vehicle = sorted.find((v) => v.seats >= people);
  const count = vehicle ? 1 : sorted.length ? Math.ceil(people / sorted[sorted.length - 1].seats) : 0;
  const suggestion = vehicle ? vehicle.name : sorted.length ? `${count} × ${sorted[sorted.length - 1].name}` : "We will suggest one";

  const message = [
    `Hello ${site.name}, I planned this yatra on your website:`,
    "",
    `*Route:* Dwarka → ${stops.length ? stops.join(" → ") : "(please suggest)"} → Dwarka`,
    `*Yatris:* ${people}`,
    `*Days:* ${days}`,
    ...(date ? [`*Start date:* ${date.split("-").reverse().join("/")}`] : []),
    `*Vehicle:* ${suggestion} (suggested)`,
    "",
    "Please send me a quotation.",
  ].join("\n");

  return (
    <div className="grid overflow-hidden rounded-[18px] border border-line bg-white shadow-[var(--shadow-lift)] lg:grid-cols-[1.25fr_1fr]">
      {/* ---- choose ---- */}
      <div className="p-5 sm:p-7 md:p-9">
        <p className="eyebrow-dark">Step 1</p>
        <h3 className="mt-1 text-2xl">Tap the places you want to visit</h3>
        <p className="mt-1 text-sm text-muted">Tap them in order — that becomes your route.</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {STOPS.map((s) => {
            const idx = stops.indexOf(s.name);
            const on = idx >= 0;
            return (
              <li key={s.name}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(s.name)}
                  className={cn(
                    "group flex items-center gap-2 rounded-full border-2 py-1.5 pr-3.5 pl-1.5 text-left text-sm transition active:scale-95",
                    on ? "border-kumkum bg-kumkum text-white" : "border-line bg-paper text-ink hover:border-haldi",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition",
                      on ? "bg-haldi text-kumkum-dark" : "bg-chandan text-muted group-hover:bg-haldi-soft",
                    )}
                  >
                    {on ? idx + 1 : "+"}
                  </span>
                  <span className="leading-tight">
                    {s.name}
                    <span className={cn("block text-[11px]", on ? "text-white/70" : "text-muted")}>{s.note}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <p className="eyebrow-dark mt-8">Step 2</p>
        <h3 className="mt-1 text-2xl">Who is coming, and for how long?</h3>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stepper label="Yatris" unit="people" icon={<Users className="h-4 w-4" />} value={people} min={1} max={60} onChange={setPeople} />
          <Stepper label="Days" unit="days" icon={<CalendarDays className="h-4 w-4" />} value={days} min={1} max={15} onChange={setDays} />
          <label className="col-span-2 rounded-[10px] border border-dashed border-line bg-paper p-3 sm:col-span-1">
            <span className="flex items-center gap-1.5 text-[13px] font-medium text-muted">
              <CalendarDays className="h-4 w-4" /> Start date
            </span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              onFocus={(e) => {
                const d = new Date();
                e.currentTarget.min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
              }}
              className="mt-2 h-9 w-full rounded-[6px] border border-[#dcc6a4] bg-white px-2 text-sm text-ink focus:border-kumkum focus:outline-none"
            />
          </label>
        </div>
      </div>

      {/* ---- live route ---- */}
      <div className="bg-kumkum-pattern relative flex flex-col p-5 text-white sm:p-7 md:p-9">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="eyebrow">Your yatra</p>
            <p className="mt-1 font-display text-2xl leading-tight">
              {stops.length || "No"} stop{stops.length === 1 ? "" : "s"} · {days} day{days === 1 ? "" : "s"}
            </p>
          </div>
          {stops.length > 0 && (
            <button
              type="button"
              onClick={() => setStops([])}
              className="inline-flex items-center gap-1 rounded-full border border-white/30 px-3 py-1 text-xs text-white/80 transition hover:bg-white/10"
            >
              <RotateCcw className="h-3 w-3" /> Clear
            </button>
          )}
        </div>

        <ol className="relative mt-6 flex-1 space-y-3 pl-8">
          <span className="absolute top-3 bottom-3 left-[11px] border-l-2 border-dashed border-haldi/60" aria-hidden="true" />
          <li className="relative">
            <span className="absolute top-1/2 -left-8 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-haldi text-[10px] font-bold text-kumkum-dark">
              ★
            </span>
            <span className="text-sm text-white/70">Pickup ·</span> <span className="font-semibold">Dwarka</span>
          </li>
          {stops.map((s, i) => (
            <li key={s} className="pop-in relative flex items-center justify-between gap-2 rounded-[8px] bg-white/10 px-3 py-2">
              <span className="absolute top-1/2 -left-8 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border-2 border-haldi bg-kumkum-dark text-xs font-bold text-haldi">
                {i + 1}
              </span>
              <span className="font-medium">{s}</span>
              <button type="button" onClick={() => toggle(s)} aria-label={`Remove ${s}`} className="rounded-full p-1 text-white/60 hover:bg-white/10 hover:text-white">
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
          {stops.length === 0 && <li className="font-hand text-lg text-white/70">Tap a place on the left to add it…</li>}
          <li className="relative">
            <span className="absolute top-1/2 -left-8 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-haldi text-[10px] font-bold text-kumkum-dark">
              ★
            </span>
            <span className="text-sm text-white/70">Drop ·</span> <span className="font-semibold">Back to Dwarka</span>
          </li>
        </ol>

        <div className="mt-6 flex items-center gap-3 rounded-[10px] border border-haldi/40 bg-kumkum-dark/50 p-3">
          <span className="flex h-11 w-14 shrink-0 items-center justify-center rounded-[8px] bg-haldi-soft">
            <TempoIcon />
          </span>
          <p className="text-sm leading-snug">
            <span className="block text-white/65">Suggested for {people} yatri{people === 1 ? "" : "s"}</span>
            <span className="font-semibold text-haldi">{suggestion}</span>
          </p>
        </div>

        <a
          href={whatsappUrl(whatsapp, message)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass("whatsapp", "lg", "mt-5 w-full")}
        >
          <WhatsAppIcon className="h-5 w-5" /> Send this plan on WhatsApp
        </a>
        <p className="mt-2 text-center text-xs text-white/60">No sign-up. Your plan opens in WhatsApp, ready to send.</p>
      </div>
    </div>
  );
}
