"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Item = {
  src: string;
  href: string;
  alt?: string;
  label?: string;
};

// Vrstvy od prostřední karty ven, poslední je skrytá
const LAYERS = [
  { width: 420, offset: 0, top: "0%", scale: 1, opacity: 1, z: 20 },
  { width: 320, offset: 360, top: "6%", scale: 0.95, opacity: 0.8, z: 10 },
  { width: 260, offset: 520, top: "12%", scale: 0.9, opacity: 0.6, z: 5 },
  { width: 260, offset: 620, top: "12%", scale: 0.9, opacity: 0, z: 1 }
];

function Card({
  item,
  className,
  style,
  z = 1
}: {
  item: Item;
  className?: string;
  style?: React.CSSProperties;
  z?: number;
}) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`absolute rounded-xl overflow-hidden border border-white/10 bg-black shadow-2xl ${className ?? ""}`}
      style={{ zIndex: z, ...style }}
      aria-label="Otevřít příspěvek na Instagramu"
    >
      <Image
        src={item.src}
        alt={item.alt ?? "Instagram post"}
        fill
        sizes="420px"
        className="object-cover"
      />
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded bg-white/95 px-4 py-1 text-xs font-semibold text-black shadow">
        {item.label ?? "@extroworld_"}
      </div>
    </a>
  );
}

export default function InstagramShowcase({ items }: { items: Item[] }) {
  // jednoduchá rotace bez „morphingu“ – plynulé přes CSS transitions
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isSm, setIsSm] = useState(false);
  const n = items.length;
  useEffect(() => {
    if (n === 0) return;
    if (paused) return;
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % n);
    }, 3500);
    return () => window.clearInterval(t);
  }, [n, paused]);

  // Responsive – zmenši karty na mobilech a zabraň horizontálnímu posuvu
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const apply = () => setIsSm(mq.matches);
    apply();
    // Kompatibilita: starší prohlížeče/typové definice používají addListener/removeListener
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", apply);
      return () => mq.removeEventListener?.("change", apply);
    } else {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mqa = mq as any;
      if (typeof mqa.addListener === "function") {
        mqa.addListener(apply);
        return () => mqa.removeListener?.(apply);
      }
    }
    return;
  }, []);
  const scale = isSm ? 0.7 : 1;

  return (
    <div className="mx-auto max-w-7xl px-6 py-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <h2 className="mb-6 text-xl font-semibold text-white text-center">Sleduj nás</h2>
      <div className="relative h-[70vh] w-full overflow-hidden">
        {items.map((item, i) => {
          // Vzdálenost od prostřední karty, např. pro 7 karet −3 až 3
          let offset = (((i - index) % n) + n) % n;
          if (offset > n / 2) offset -= n;
          const layer = LAYERS[Math.min(Math.abs(offset), LAYERS.length - 1)];
          return (
            <Card
              key={item.src}
              item={item}
              z={layer.z}
              className="aspect-[3/4]"
              style={{
                width: layer.width * scale,
                left: `calc(50% + ${Math.sign(offset) * layer.offset * scale}px)`,
                top: layer.top,
                transform: `translateX(-50%) scale(${layer.scale})`,
                opacity: layer.opacity,
                visibility: layer.opacity === 0 ? "hidden" : "visible",
                transition: "all 600ms cubic-bezier(0.2,0.8,0.2,1), z-index 0s"
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
