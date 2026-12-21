"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { HERO_CHAT, type ChatMessage } from "@/lib/content";
import { cn } from "@/lib/utils";


const sizeQuestion = "Ada ukuran apa saja?";
const sizeAnswer = "Untuk kaos polos putih, pilihannya S, M, L, dan XL, Kak.";
const transcript: ChatMessage[] = [
  ...HERO_CHAT.slice(0, 2),
  { side: "in", text: sizeQuestion },
  { side: "out", text: sizeAnswer },
  ...HERO_CHAT.slice(2),
];

function Bubble({ side, text }: ChatMessage) {
  return (
    <div className={cn(
      "max-w-[86%] shrink-0 rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed motion-safe:animate-bubble-in",
      side === "in"
        ? "self-start rounded-bl-sm border border-white/10 bg-[#254639] text-white"
        : "self-end rounded-br-sm bg-[#cdeac0] text-[#163c2e]"
    )}>
      <span className="sr-only">{side === "in" ? "Pelanggan" : "AI Agent Alurnova"}: </span>
      {text}
    </div>
  );
}

function TypingBubble() {
  return (
    <div aria-hidden="true" className="flex shrink-0 items-center gap-1 self-end rounded-2xl rounded-br-sm bg-[#cdeac0] px-4 py-3.5 motion-safe:animate-bubble-in">
      <span className="h-1.5 w-1.5 rounded-full bg-[#387052] motion-safe:animate-typing-1" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#387052] motion-safe:animate-typing-2" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#387052] motion-safe:animate-typing-3" />
    </div>
  );
}

export function ChatMockup() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(1);
  const [typing, setTyping] = useState(false);
  const [run, setRun] = useState(0);
  const demoRef = useRef<HTMLElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const followLatest = useRef(true);
  const previousScrollTop = useRef(0);

  useEffect(() => {
    const demo = demoRef.current;
    if (!demo) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    }, { threshold: 0.2 });

    observer.observe(demo);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!visible || paused || reduced) return;
    const next = transcript[count];
    let typingTimer: number | undefined;
    let timer: number;
    if (fading) {
      timer = window.setTimeout(() => {
        followLatest.current = true;
        setCount(1);
        setRun(value => value + 1);
        setFading(false);
      }, 560);
    } else if (!next) {
      timer = window.setTimeout(() => setFading(true), 4600);
    } else {
      const replying = next.side === "out";
      const previous = transcript[count - 1].text;
      const readingDelay = 900 + previous.split(/\s+/).length * 220;
      const typingStart = 650;
      if (replying) typingTimer = window.setTimeout(() => setTyping(true), typingStart);
      const delay = replying ? typingStart + 650 + next.text.length * 21 : readingDelay;
      timer = window.setTimeout(() => {
        setTyping(false);
        setCount(count + 1);
      }, delay);
    }
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(typingTimer);
    };
  }, [visible, paused, reduced, count, fading]);

  useEffect(() => {
    const log = logRef.current;
    if (log && followLatest.current) {
      log.scrollTo({ top: log.scrollHeight, behavior: count === 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }, [count, typing, run]);

  return (
    <section id="contoh-chat" ref={demoRef} aria-labelledby="chat-demo-title"
      className="mx-auto w-full max-w-[470px] overflow-hidden rounded-3xl border border-[#315844] bg-[#102e23] text-white shadow-xl lg:mr-0">
      <header className="flex items-center gap-3 border-b border-white/10 bg-[#193c2e] px-4 py-4 sm:px-5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#102e23]">
          <Image src="/alurnova-logo-512.webp" alt="" width={28} height={28} />
        </span>
        <div>
          <h2 id="chat-demo-title" className="text-base">AI Agent Alurnova</h2>
          <p className="text-xs text-[#cdeac0]">Demo otomatis · Toko kaos</p>
        </div>
        <button type="button" onClick={() => setPaused(value => !value)}
          aria-label={paused ? "Lanjutkan demo" : "Jeda demo"}
          className="ml-auto grid h-9 w-9 place-items-center rounded-full text-[#cdeac0] hover:bg-white/10 motion-reduce:hidden">
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </header>

      <div ref={logRef} role="log" aria-label="Percakapan contoh toko kaos"
        aria-live="off"
        onScroll={(event) => {
          const log = event.currentTarget;
          if (log.scrollHeight - log.clientHeight - log.scrollTop < 12) followLatest.current = true;
          else if (log.scrollTop < previousScrollTop.current) followLatest.current = false;
          previousScrollTop.current = log.scrollTop;
        }}
        style={{ opacity: fading && !reduced ? 0 : 1 }}
        className="transition-opacity duration-500 ease-in-out flex h-64 flex-col gap-2 overflow-y-auto overscroll-contain px-4 py-4 [overflow-anchor:none] [scrollbar-gutter:stable] sm:h-72 sm:px-5">
        {transcript.slice(0, reduced ? transcript.length : count).map((message, index) => <Bubble key={run + "-" + index} {...message} />)}
        {typing && !reduced && transcript[count] && (
          <div aria-hidden="true" className="relative flex shrink-0 flex-col">
            <div className="invisible flex flex-col"><Bubble {...transcript[count]} /></div>
            <div className="absolute right-0 top-0"><TypingBubble /></div>
          </div>
        )}
      </div>

    </section>
  );
}

