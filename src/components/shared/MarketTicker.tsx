import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { fetchPrices, MaterialPrice } from "@/lib/api";

// Fallback static data shown while loading or if API is unreachable
const FALLBACK: MaterialPrice[] = [
  { id: 1,  label: "Dangote Cement (50kg)",   value: "₦8,500",   unit: "/bag",    change: 2.4,  updatedAt: "" },
  { id: 2,  label: "BUA Cement (50kg)",       value: "₦8,200",   unit: "/bag",    change: 1.8,  updatedAt: "" },
  { id: 3,  label: "Iron Rod 16mm (Y16)",     value: "₦1,420",   unit: "/kg",     change: -1.2, updatedAt: "" },
  { id: 4,  label: "Iron Rod 12mm (Y12)",     value: "₦1,380",   unit: "/kg",     change: -0.8, updatedAt: "" },
  { id: 5,  label: "Sharp Sand",              value: "₦95,000",  unit: "/tipper", change: 3.1,  updatedAt: "" },
  { id: 6,  label: "Granite (3/4\")",         value: "₦145,000", unit: "/tipper", change: 2.7,  updatedAt: "" },
  { id: 7,  label: "Hollow Blocks (9\")",     value: "₦850",     unit: "/unit",   change: 1.5,  updatedAt: "" },
  { id: 8,  label: "Skilled Labour",          value: "₦12,000",  unit: "/day",    change: 4.2,  updatedAt: "" },
  { id: 9,  label: "Unskilled Labour",        value: "₦6,500",   unit: "/day",    change: 3.8,  updatedAt: "" },
  { id: 10, label: "Diesel",                  value: "₦1,350",   unit: "/litre",  change: -2.1, updatedAt: "" },
  { id: 11, label: "Roofing Sheet (0.55mm)",  value: "₦3,800",   unit: "/m²",     change: 1.3,  updatedAt: "" },
  { id: 12, label: "Plywood (8×4 ft)",        value: "₦6,800",   unit: "/sheet",  change: -0.4, updatedAt: "" },
];

const TrendIcon = ({ change }: { change: number }) => {
  if (change > 0) return <TrendingUp className="w-3 h-3 text-red-400 shrink-0" />;
  if (change < 0) return <TrendingDown className="w-3 h-3 text-emerald-400 shrink-0" />;
  return <Minus className="w-3 h-3 text-muted-foreground shrink-0" />;
};

const TickerCard = ({ item }: { item: MaterialPrice }) => (
  <span className="inline-flex items-center gap-2 px-4 whitespace-nowrap">
    <span className="text-primary-foreground/50 text-[11px] font-medium">{item.label}</span>
    <span className="text-primary-foreground font-bold text-[11px]">{item.value}{item.unit}</span>
    <span className={`inline-flex items-center gap-0.5 text-[10px] font-semibold ${item.change > 0 ? "text-red-400" : item.change < 0 ? "text-emerald-400" : "text-muted-foreground"}`}>
      <TrendIcon change={item.change} />
      {item.change > 0 ? "+" : ""}{item.change}%
    </span>
    <span className="text-primary-foreground/20 ml-2">·</span>
  </span>
);

const MarketTicker = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [items, setItems] = useState<MaterialPrice[]>(FALLBACK);

  useEffect(() => {
    fetchPrices()
      .then((res) => { if (res.data.length > 0) setItems(res.data); })
      .catch(() => { /* silently keep fallback */ });
  }, []);

  const doubled = [...items, ...items];

  return (
    <div
      className="bg-primary border-b border-primary-foreground/10 overflow-hidden h-8 flex items-center relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Nigeria construction material price ticker"
    >
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

      {/* Label badge */}
      <div className="absolute left-0 top-0 bottom-0 z-20 flex items-center">
        <span className="bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-widest px-3 h-full flex items-center">
          Live Rates
        </span>
      </div>

      <div
        ref={trackRef}
        className="flex items-center pl-28"
        style={{
          animation: `ticker-scroll 60s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {doubled.map((item, i) => (
          <TickerCard key={i} item={item} />
        ))}
      </div>
    </div>
  );
};

export default MarketTicker;
