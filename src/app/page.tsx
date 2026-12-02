"use client";

import React, { useMemo, useState } from "react";
import {
  ShoppingBag,
  Wrench,
  Sparkles,
  MapPin,
  X,
  Plus,
  Minus,
  CheckCircle2,
} from "lucide-react";

type Category = "All" | "Commuter" | "Road & Gravel" | "Electric" | "Track";

interface BikeModel {
  id: string;
  name: string;
  category: Exclude<Category, "All">;
  price: number;
  weight: string;
  drivetrain: string;
  summary: string;
  accentHex: string;
  tintBg: string;
  colors: { label: string; hex: string }[];
}

interface CartItem {
  id: string;
  name: string;
  color: string;
  size: string;
  price: number;
  qty: number;
}

function BikeGraphic({
  accentHex,
  tintBg,
  label,
}: {
  accentHex: string;
  tintBg: string;
  label: string;
}) {
  return (
    <div
      className="flex h-48 w-full flex-col justify-between rounded-xl border border-[#E5E5E7] p-4"
      style={{ backgroundColor: tintBg }}
    >
      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
        {label}
      </span>
      <svg viewBox="0 0 400 170" className="h-28 w-full" aria-label={label}>
        <circle cx="95" cy="122" r="34" fill="none" stroke="#111111" strokeWidth="5" />
        <circle cx="305" cy="122" r="34" fill="none" stroke="#111111" strokeWidth="5" />
        <path
          d="M95 122 L175 62 L285 62 L305 122 M175 62 L205 122 L95 122 M285 62 L268 32"
          fill="none"
          stroke={accentHex}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="160"
          y1="54"
          x2="192"
          y2="54"
          stroke="#111111"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <line
          x1="260"
          y1="32"
          x2="282"
          y2="32"
          stroke="#111111"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

const LOOKBOOK_SWATCHES = [
  {
    name: "Taxi Cab Yellow",
    hex: "#EAB308",
    tint: "#FEF9C3",
    note: "High-visibility commuter finish for crosstown traffic and dusk rides.",
  },
  {
    name: "Hudson Cobalt",
    hex: "#2563EB",
    tint: "#DBEAFE",
    note: "Deep river-inspired gloss blue paired with clean alloy hardware.",
  },
  {
    name: "Bridge Vermilion",
    hex: "#DC2626",
    tint: "#FEE2E2",
    note: "Punchy red-orange colorway built for brisk sprint and track geometry.",
  },
  {
    name: "Central Park Sage",
    hex: "#16A34A",
    tint: "#DCFCE7",
    note: "Muted botanical green tailored for endurance road and park loops.",
  },
];

const BIKES: BikeModel[] = [
  {
    id: "hudson-8",
    name: "Hudson Commuter 8-Speed",
    category: "Commuter",
    price: 1180,
    weight: "23.4 lbs",
    drivetrain: "Shimano Alfine 8-Speed Internal Hub",
    summary:
      "Sealed belt-ready commuter geometry with full fenders and integrated rack mounts.",
    accentHex: "#EAB308",
    tintBg: "#FEF9C3",
    colors: [
      { label: "Taxi Cab Yellow", hex: "#EAB308" },
      { label: "Hudson Cobalt", hex: "#2563EB" },
      { label: "Central Park Sage", hex: "#16A34A" },
    ],
  },
  {
    id: "broadway-track",
    name: "Broadway Track Pro",
    category: "Track",
    price: 1450,
    weight: "17.8 lbs",
    drivetrain: "49T Alloy Crankset / 16T Fixed-Free Flip Hub",
    summary:
      "Crisp aluminum tubeset tuned for fast sprints, tight cornering, and bridge climbs.",
    accentHex: "#DC2626",
    tintBg: "#FEE2E2",
    colors: [
      { label: "Bridge Vermilion", hex: "#DC2626" },
      { label: "Hudson Cobalt", hex: "#2563EB" },
      { label: "Taxi Cab Yellow", hex: "#EAB308" },
    ],
  },
  {
    id: "central-park-carbon",
    name: "Central Park Endurance Carbon",
    category: "Road & Gravel",
    price: 2890,
    weight: "16.9 lbs",
    drivetrain: "2x12 Electronic Shifting + Hydraulic Disc",
    summary:
      "Compliance-tuned carbon frame built for early morning loops and long weekend miles.",
    accentHex: "#16A34A",
    tintBg: "#DCFCE7",
    colors: [
      { label: "Central Park Sage", hex: "#16A34A" },
      { label: "Bridge Vermilion", hex: "#DC2626" },
      { label: "Taxi Cab Yellow", hex: "#EAB308" },
    ],
  },
  {
    id: "crosstown-egride",
    name: "Crosstown E-Glide",
    category: "Electric",
    price: 2350,
    weight: "34.0 lbs",
    drivetrain: "350W Rear Hub Assist + Gates Belt Drive",
    summary:
      "Smooth pedal assist up to 20 mph with removable downtube battery and bright LEDs.",
    accentHex: "#2563EB",
    tintBg: "#DBEAFE",
    colors: [
      { label: "Hudson Cobalt", hex: "#2563EB" },
      { label: "Taxi Cab Yellow", hex: "#EAB308" },
      { label: "Central Park Sage", hex: "#16A34A" },
    ],
  },
];

const SERVICES = [
  {
    id: "commuter-check",
    title: "The Commuter Check",
    price: 85,
    turnaround: "Same-Day",
    details:
      "Brake caliper & cable tension, shift indexing, tire pressure & puncture check, safety bolt torque.",
  },
  {
    id: "borough-overhaul",
    title: "Full Borough Overhaul",
    price: 195,
    turnaround: "24 Hours",
    details:
      "Drivetrain degrease & re-lube, wheel true check, hub/headset inspection, full frame wash & polish.",
  },
  {
    id: "pro-rebuild",
    title: "Pro Strip & Rebuild",
    price: 340,
    turnaround: "48 Hours",
    details:
      "Complete frame strip, bearing service, fresh cables/housing or hydraulic bleed, torque-verified build.",
  },
];

const SIZES = ["S (50cm)", "M (54cm)", "L (58cm)"];
const NYC_TAX_RATE = 0.08875;

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [selectedLookbookColor, setSelectedLookbookColor] =
    useState<string>("Taxi Cab Yellow");
  const [colorByBike, setColorByBike] = useState<Record<string, string>>({
    "hudson-8": "Taxi Cab Yellow",
    "broadway-track": "Bridge Vermilion",
    "central-park-carbon": "Central Park Sage",
    "crosstown-egride": "Hudson Cobalt",
  });
  const [sizeByBike, setSizeByBike] = useState<Record<string, string>>({
    "hudson-8": "M (54cm)",
    "broadway-track": "M (54cm)",
    "central-park-carbon": "L (58cm)",
    "crosstown-egride": "M (54cm)",
  });
  const [activeSpecBike, setActiveSpecBike] = useState<BikeModel | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: "hudson-8",
      name: "Hudson Commuter 8-Speed",
      color: "Taxi Cab Yellow",
      size: "M (54cm)",
      price: 1180,
      qty: 1,
    },
  ]);
  const [selectedService, setSelectedService] = useState(SERVICES[0].id);
  const [riderName, setRiderName] = useState("");
  const [dropOffDay, setDropOffDay] = useState("Tomorrow Morning");
  const [serviceBooked, setServiceBooked] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const visibleBikes = useMemo(
    () =>
      selectedCategory === "All"
        ? BIKES
        : BIKES.filter((b) => b.category === selectedCategory),
    [selectedCategory]
  );

  const applySwatchToMatchingBikes = (colorLabel: string) => {
    setSelectedLookbookColor(colorLabel);
    setColorByBike((prev) => {
      const next = { ...prev };
      for (const bike of BIKES) {
        if (bike.colors.some((c) => c.label === colorLabel)) {
          next[bike.id] = colorLabel;
        }
      }
      return next;
    });
  };

  const addToCart = (
    id: string,
    name: string,
    color: string,
    size: string,
    price: number
  ) => {
    setOrderPlaced(false);
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.id === id && i.color === color && i.size === size
      );
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...prev, { id, name, color, size, price, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * NYC_TAX_RATE;
  const total = subtotal + tax;

  const handleBookService = (e: React.FormEvent) => {
    e.preventDefault();
    const svc = SERVICES.find((s) => s.id === selectedService);
    setServiceBooked(
      `Reserved "${svc?.title}" (${dropOffDay}) for ${riderName.trim() || "Walk-In Rider"}.`
    );
    setRiderName("");
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111]">
      <header className="sticky top-0 z-30 border-b border-[#E5E5E7] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight"
          >
            <span className="inline-block h-3 w-3 rounded-full bg-[#EAB308]" />
            <span>MANHATTAN BICYCLES</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-neutral-600 md:flex">
            <a href="#lookbook" className="hover:text-black">
              Lookbook
            </a>
            <a href="#lineup" className="hover:text-black">
              Floor Lineup
            </a>
            <a href="#service" className="hover:text-black">
              Tune-Ups
            </a>
            <a href="#studio" className="hover:text-black">
              Build Studio
            </a>
          </nav>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E7] bg-[#FAFAFA] px-4 py-2 text-sm font-medium hover:bg-neutral-100"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart ({cartCount})</span>
          </button>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
              NoHo Flagship · 418 Lafayette St, NYC
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Engineered for the Five Boroughs.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Prestocked daily commuters, carbon road frames, e-bikes, and
              fixed/single-speed builds ready for floor test rides and same-week shop
              service.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#lookbook"
                className="rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
              >
                Explore Lookbook
              </a>
              <a
                href="#lineup"
                className="rounded-full border border-[#E5E5E7] bg-white px-5 py-2.5 text-sm font-medium text-[#111111] hover:bg-neutral-50"
              >
                Browse Floor Bikes
              </a>
            </div>
          </div>
          <BikeGraphic
            accentHex="#EAB308"
            tintBg="#FEF9C3"
            label="NOHO FLAGSHIP · COMMUTER FRAME"
          />
        </section>

        <section
          id="lookbook"
          className="mx-auto max-w-6xl border-t border-[#E5E5E7] px-6 py-14"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                2026 Finish Study
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                Borough Colorway Lookbook
              </h2>
            </div>
            <p className="text-sm text-neutral-600">
              Click any finish card to sync matching bikes in the lineup below.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LOOKBOOK_SWATCHES.map((swatch) => {
              const active = selectedLookbookColor === swatch.name;
              return (
                <div
                  key={swatch.name}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-4 transition ${
                    active
                      ? "border-[#111111] ring-1 ring-[#111111]"
                      : "border-[#E5E5E7]"
                  }`}
                >
                  <div>
                    <BikeGraphic
                      accentHex={swatch.hex}
                      tintBg={swatch.tint}
                      label={swatch.name.toUpperCase()}
                    />
                    <div className="mt-3.5 flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-neutral-300"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <h3 className="text-sm font-semibold">{swatch.name}</h3>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                      {swatch.note}
                    </p>
                  </div>
                  <a
                    href="#lineup"
                    onClick={() => applySwatchToMatchingBikes(swatch.name)}
                    className="mt-4 inline-flex items-center justify-center rounded-full border border-[#E5E5E7] bg-[#FAFAFA] px-3.5 py-2 text-xs font-medium text-[#111111] hover:bg-neutral-100"
                  >
                    Apply {swatch.name}
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="lineup"
          className="mx-auto max-w-6xl border-t border-[#E5E5E7] px-6 py-14"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                2026 Floor Lineup
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                Select a colorway swatch and frame size before adding to your bag.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  "All",
                  "Commuter",
                  "Track",
                  "Road & Gravel",
                  "Electric",
                ] as Category[]
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    selectedCategory === cat
                      ? "bg-[#111111] text-white"
                      : "border border-[#E5E5E7] bg-white text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {visibleBikes.map((bike) => {
              const activeColor = colorByBike[bike.id] || bike.colors[0].label;
              const activeSize = sizeByBike[bike.id] || "M (54cm)";
              const activeHex =
                bike.colors.find((c) => c.label === activeColor)?.hex ||
                bike.accentHex;
              return (
                <article
                  key={bike.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E5E7] bg-white p-5"
                >
                  <div>
                    <BikeGraphic
                      accentHex={activeHex}
                      tintBg={bike.tintBg}
                      label={`${bike.category.toUpperCase()} · ${activeColor.toUpperCase()}`}
                    />
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs uppercase text-neutral-500">
                          {bike.category} · {bike.weight}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold">{bike.name}</h3>
                      </div>
                      <p className="font-mono text-base font-semibold">
                        ${bike.price.toLocaleString()}
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-neutral-600">{bike.summary}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex items-center gap-2">
                        {bike.colors.map((c) => (
                          <button
                            key={c.label}
                            type="button"
                            title={c.label}
                            onClick={() =>
                              setColorByBike((prev) => ({
                                ...prev,
                                [bike.id]: c.label,
                              }))
                            }
                            className={`h-6 w-6 rounded-full border ${
                              activeColor === c.label
                                ? "ring-2 ring-[#111111] ring-offset-2"
                                : "border-neutral-300"
                            }`}
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                        <span className="ml-1 text-xs text-neutral-600">
                          {activeColor}
                        </span>
                      </div>
                      <select
                        aria-label={`Frame size for ${bike.name}`}
                        value={activeSize}
                        onChange={(e) =>
                          setSizeByBike((prev) => ({
                            ...prev,
                            [bike.id]: e.target.value,
                          }))
                        }
                        className="rounded-lg border border-[#E5E5E7] bg-[#FAFAFA] px-2.5 py-1.5 text-xs font-medium"
                      >
                        {SIZES.map((sz) => (
                          <option key={sz} value={sz}>
                            {sz}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 border-t border-[#E5E5E7] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(
                          bike.id,
                          bike.name,
                          activeColor,
                          activeSize,
                          bike.price
                        )
                      }
                      className="flex-1 rounded-full bg-[#111111] py-2.5 text-xs font-medium text-white hover:bg-neutral-800"
                    >
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSpecBike(bike)}
                      className="rounded-full border border-[#E5E5E7] bg-white px-4 py-2.5 text-xs font-medium hover:bg-neutral-50"
                    >
                      Quick Specs
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="service"
          className="mx-auto max-w-6xl border-t border-[#E5E5E7] px-6 py-14"
        >
          <div className="flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            <h2 className="text-2xl font-semibold tracking-tight">
              Tune-Ups &amp; Workstand Bay
            </h2>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {SERVICES.map((svc) => {
              const selected = selectedService === svc.id;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setSelectedService(svc.id)}
                  className={`rounded-2xl border p-5 text-left transition ${
                    selected
                      ? "border-[#111111] bg-white ring-1 ring-[#111111]"
                      : "border-[#E5E5E7] bg-white hover:border-neutral-400"
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-semibold">{svc.title}</h3>
                    <span className="font-mono text-sm font-semibold">
                      ${svc.price}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-neutral-500">
                    {svc.turnaround}
                  </p>
                  <p className="mt-3 text-sm text-neutral-600">{svc.details}</p>
                </button>
              );
            })}
          </div>
          <form
            onSubmit={handleBookService}
            className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#E5E5E7] bg-white p-5 sm:flex-row sm:items-end"
          >
            <div className="flex-1">
              <label className="block text-xs font-medium text-neutral-600">
                Rider Name
              </label>
              <input
                type="text"
                value={riderName}
                onChange={(e) => setRiderName(e.target.value)}
                placeholder="Alex Rivera"
                className="mt-1 w-full rounded-lg border border-[#E5E5E7] bg-[#FAFAFA] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-600">
                Drop-Off Window
              </label>
              <select
                value={dropOffDay}
                onChange={(e) => setDropOffDay(e.target.value)}
                className="mt-1 rounded-lg border border-[#E5E5E7] bg-[#FAFAFA] px-3 py-2 text-sm"
              >
                <option>Tomorrow Morning</option>
                <option>Tomorrow Afternoon</option>
                <option>Saturday 10:00 AM</option>
              </select>
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
            >
              Reserve Stand
            </button>
          </form>
          {serviceBooked && (
            <p className="mt-3 flex items-center gap-2 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              <span>{serviceBooked}</span>
            </p>
          )}
        </section>

        <section
          id="studio"
          className="mx-auto max-w-6xl border-t border-[#E5E5E7] px-6 py-14"
        >
          <div className="grid gap-6 rounded-2xl border border-[#E5E5E7] bg-white p-6 md:grid-cols-2 md:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-neutral-500">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Custom Build Studio</span>
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Wheelbuilds &amp; Five-Borough Weather Kit
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Hand-tensioned wheels, puncture-resistant commuter tires, and
                security skewers built for NYC potholes and rain.
              </p>
              <button
                type="button"
                onClick={() =>
                  addToCart(
                    "weather-kit",
                    "Five-Borough Weather & Security Kit",
                    "Matte Black",
                    "Universal",
                    145
                  )
                }
                className="mt-5 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-medium text-white hover:bg-neutral-800"
              >
                Add Kit to Cart — $145
              </button>
            </div>
            <div className="rounded-xl border border-[#E5E5E7] bg-[#FAFAFA] p-5 text-sm">
              <p className="flex items-center gap-2 font-medium">
                <MapPin className="h-4 w-4" />
                <span>418 Lafayette St, New York, NY 10003</span>
              </p>
              <p className="mt-2 text-neutral-600">Mon–Fri: 8:30 AM – 7:30 PM</p>
              <p className="text-neutral-600">Sat–Sun: 9:00 AM – 6:00 PM</p>
            </div>
          </div>
        </section>
      </main>

      {activeSpecBike && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E5E5E7] bg-white p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs text-neutral-500">
                  {activeSpecBike.category}
                </p>
                <h3 className="text-xl font-semibold">{activeSpecBike.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveSpecBike(null)}
                className="rounded-full p-1 hover:bg-neutral-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm text-neutral-600">{activeSpecBike.summary}</p>
            <dl className="mt-4 space-y-2 border-t border-[#E5E5E7] pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-neutral-500">Weight</dt>
                <dd className="font-mono">{activeSpecBike.weight}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-neutral-500">Drivetrain</dt>
                <dd className="text-right font-medium">
                  {activeSpecBike.drivetrain}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-neutral-500">Price</dt>
                <dd className="font-mono font-semibold">
                  ${activeSpecBike.price.toLocaleString()}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <div className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#E5E5E7] pb-4">
                <h2 className="text-lg font-semibold">Your Cart ({cartCount})</h2>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="rounded-full p-1 hover:bg-neutral-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {cart.length === 0 ? (
                <p className="mt-8 text-sm text-neutral-500">Your cart is empty.</p>
              ) : (
                <ul className="mt-4 divide-y divide-[#E5E5E7]">
                  {cart.map((item, idx) => (
                    <li
                      key={`${item.id}-${item.color}-${item.size}`}
                      className="py-4"
                    >
                      <div className="flex justify-between text-sm font-medium">
                        <span>{item.name}</span>
                        <span className="font-mono">
                          ${(item.price * item.qty).toLocaleString()}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-neutral-500">
                        {item.color} · {item.size}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQty(idx, -1)}
                          className="rounded border border-[#E5E5E7] p-1"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono text-xs">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(idx, 1)}
                          className="rounded border border-[#E5E5E7] p-1"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="border-t border-[#E5E5E7] pt-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span className="font-mono">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>NYC Tax (8.875%)</span>
                  <span className="font-mono">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-1 text-base font-semibold">
                  <span>Total</span>
                  <span className="font-mono">${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                type="button"
                disabled={cart.length === 0}
                onClick={() => setOrderPlaced(true)}
                className="mt-4 w-full rounded-full bg-[#111111] py-3 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-40"
              >
                Place Mockup Order
              </button>
              {orderPlaced && (
                <p className="mt-3 text-center text-xs font-medium text-emerald-700">
                  Mockup order confirmed for NoHo pickup.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
