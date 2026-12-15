"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { BRANDS } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Real, icon-only platform logos. `mono` logos are dark/monochrome (e.g.
 * TikTok's black glyph) and get whitened with a brightness/invert filter so
 * they read on the dark section; full-color logos are left untouched.
 * `w` is the display width at the uniform 28px row height (logos are square
 * except Xendit), so next/image gets exact dimensions and skips layout work.
 */
const LOGOS: Record<(typeof BRANDS)[number], { src: string; w: number; mono?: boolean }> = {
  WhatsApp: { src: "/logos/whatsapp.svg", w: 28 },
  Tokopedia: { src: "/logos/tokopedia.png", w: 28 },
  Shopee: { src: "/logos/shopee.svg", w: 28 },
  "TikTok Shop": { src: "/logos/tiktok.svg", w: 28, mono: true },
  Xendit: { src: "/logos/xendit.svg", w: 26 },
  "Google Sheets": { src: "/logos/google-sheets.svg", w: 28 },
  "Google Calendar": { src: "/logos/google-calendar.svg", w: 28 },
  Telegram: { src: "/logos/telegram.svg", w: 28 },
};

export function Brands() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Integrasi platform" className="border-y border-[#355543] bg-[#10291f] py-6 sm:py-8">
      <div className="mb-5 flex items-center justify-center gap-2 px-5 text-[#c3d8c7]">
        <p className="text-center font-mono text-[10px] font-semibold uppercase leading-relaxed tracking-[0.14em] sm:text-[11px]">
          Platform yang bisa dihubungkan · integrasi mengikuti paket
        </p>
        <button type="button" onClick={() => setPaused(value => !value)}
          aria-label={paused ? "Putar animasi logo" : "Jeda animasi logo"}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 hover:bg-white/10 motion-reduce:hidden">
          {paused ? <Play size={13} aria-hidden /> : <Pause size={13} aria-hidden />}
        </button>
      </div>
      <div className="mask-fade-x mx-auto max-w-[1600px] overflow-hidden motion-reduce:[mask-image:none]">
        <div className="flex w-max animate-marquee items-center motion-reduce:w-full"
          style={{ animationPlayState: paused ? "paused" : "running" }}>
          {[0, 1, 2, 3].map(copy => (
            <ul key={copy} aria-hidden={copy > 0 || undefined}
              className={cn("flex shrink-0 items-center", copy === 0 ? "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center" : "motion-reduce:hidden")}>
              {BRANDS.map(brand => {
                const logo = LOGOS[brand];
                return (
                  <li key={brand} className="grid h-10 w-[104px] place-items-center sm:w-28 motion-reduce:w-20">
                    <Image src={logo.src} alt={brand} width={logo.w} height={28}
                      unoptimized draggable={false}
                      className={cn("h-7 object-contain", logo.mono && "brightness-0 invert")} />
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
