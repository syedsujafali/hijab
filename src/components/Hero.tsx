import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, TouchEvent } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES } from "../data";
import type { HeroTransition } from "../data";
import { Btn } from "./ui";

const SLIDE_MS = 6500;
const TRANSITION_MS = 1350;

const ENTER_CLASS: Record<HeroTransition, string> = {
  curtain: "hero-enter-curtain",
  "blur-drift": "hero-enter-blur",
  iris: "hero-enter-iris",
  "silk-glide": "hero-enter-glide",
};

const MOTION_CLASS: Record<HeroTransition, string> = {
  curtain: "hero-motion-zoom-in",
  "blur-drift": "hero-motion-pan-left",
  iris: "hero-motion-zoom-out",
  "silk-glide": "hero-motion-diagonal",
};

export function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const remainingRef = useRef(SLIDE_MS);
  const startedAtRef = useRef(Date.now());

  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [tick, setTick] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[current];
  const isPaused = hovered || manualPaused;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % total) + total) % total;
      if (normalized === current) return;
      remainingRef.current = SLIDE_MS;
      setPrevious(current);
      setCurrent(normalized);
      setTick((t) => t + 1);
    },
    [current, total],
  );

  // Clear outgoing slide reference once the entrance transition finishes.
  useEffect(() => {
    if (previous === null) return;
    const id = window.setTimeout(() => setPrevious(null), TRANSITION_MS);
    return () => window.clearTimeout(id);
  }, [previous, tick]);

  // Auto-advance with synchronized pause/resume timing.
  useEffect(() => {
    if (isPaused || reduceMotion) return;
    startedAtRef.current = Date.now();
    const id = window.setTimeout(() => {
      goTo(current + 1);
    }, remainingRef.current);
    return () => {
      window.clearTimeout(id);
      const elapsed = Date.now() - startedAtRef.current;
      remainingRef.current = Math.max(200, remainingRef.current - elapsed);
    };
  }, [current, isPaused, reduceMotion, goTo]);

  // Slow parallax: the photo drifts down slightly slower than the page scroll.
  useEffect(() => {
    if (reduceMotion) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y > window.innerHeight * 1.4) return;
        if (mediaRef.current) mediaRef.current.style.transform = `translate3d(0, ${y * 0.32}px, 0)`;
        if (textRef.current) textRef.current.style.transform = `translate3d(0, ${y * -0.08}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(current + 1);
    }
  };

  const onTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 45) goTo(dx < 0 ? current + 1 : current - 1);
  };

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Featured Hijab Collections"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative isolate flex min-h-[calc(100svh-7.5rem)] items-center overflow-hidden bg-plum lg:min-h-[calc(100svh-8.5rem)]"
    >
      {/* Parallax slider layer */}
      <div ref={mediaRef} className="absolute inset-x-0 -top-[5%] -bottom-[20%] -z-20 will-change-transform">
        {HERO_SLIDES.map((slide, i) => {
          const isActive = i === current;
          const isPrev = i === previous;
          const isVisible = isActive || isPrev;
          const enterClass = isActive && tick > 0 ? ENTER_CLASS[slide.transition] : "";
          const motionClass = isVisible ? MOTION_CLASS[slide.transition] : "";

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 will-change-[transform,clip-path,opacity,filter] ${
                isActive ? "z-20 opacity-100" : isPrev ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
              } ${enterClass}`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                loading="eager"
                fetchPriority={i === 0 ? "high" : "auto"}
                className={`h-full w-full object-cover ${slide.objectPosition} ${motionClass}`}
              />
            </div>
          );
        })}
      </div>

      {/* Layered luxury gradients for readability */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-plum/90 via-plum/60 to-plum/20 sm:from-plum/85 sm:via-plum/45 sm:to-plum/10" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-plum/70 via-transparent to-plum/15 sm:from-plum/65" />

      <div ref={textRef} className="mx-auto w-full max-w-[1400px] px-6 pb-56 pt-10 sm:px-10 sm:pb-56 sm:pt-12 lg:px-16 lg:py-24">
        <div className="max-w-xl text-white">
          <p className="reveal mb-6 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.36em] text-blush/90">
            <span className="hairline w-12 !bg-blush/60" />
            <span key={activeSlide.id} className="mega-in">
              New Collection · {activeSlide.eyebrow}
            </span>
          </p>
          <h1 className="reveal font-display text-[3.1rem] leading-[0.98] sm:text-7xl lg:text-[5.4rem]" style={{ ["--d" as string]: "0.15s" }}>
            Elegant Hijabs <span className="italic text-blush">for Every</span> Occasion
          </h1>
          <p className="reveal mt-7 max-w-md text-[15px] leading-relaxed text-blush/90 sm:text-lg" style={{ ["--d" as string]: "0.3s" }}>
            Discover timeless modest fashion designed for everyday elegance.
          </p>
          <div className="reveal mt-10 flex flex-wrap items-center gap-4" style={{ ["--d" as string]: "0.45s" }}>
            <Btn variant="light" href="#hijabs" className="group">
              Shop Collection
              <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Btn>
            <Btn variant="outline" href="#instant" className="!border-white/70 !text-white hover:!bg-white hover:!text-plum">
              Instant Hijabs
            </Btn>
          </div>
        </div>
      </div>

      {/* Slider controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[10rem] z-20 lg:bottom-20">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-6 sm:justify-end sm:px-10 lg:px-16">
          <div className="pointer-events-auto flex w-full items-center justify-between gap-4 rounded-full border border-white/20 bg-plum/55 px-4 py-2.5 text-white shadow-[0_20px_50px_-18px_rgba(23,5,20,0.75)] backdrop-blur-md sm:w-auto sm:gap-5 sm:px-5">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-blush/90">
              <span className="tabular-nums text-white">
                {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <span className="hidden text-blush/50 md:inline">•</span>
              <span className="hidden text-blush/85 md:inline">{activeSlide.eyebrow}</span>
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose hero slide">
              {HERO_SLIDES.map((slide, i) => {
                const active = i === current;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Slide ${i + 1}: ${slide.eyebrow}`}
                    onClick={() => goTo(i)}
                    className="group py-2"
                  >
                    <span className={`relative block h-[2px] overflow-hidden rounded-full bg-white/30 transition-all duration-500 ${active ? "w-8 sm:w-10" : "w-3.5 group-hover:bg-white/60 sm:w-4"}`}>
                      {active && (
                        <span
                          key={`progress-${current}-${tick}`}
                          className={`absolute inset-0 rounded-full bg-white ${reduceMotion ? "" : "hero-progress-bar"}`}
                          style={reduceMotion ? undefined : { animationPlayState: isPaused ? "paused" : "running" }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goTo(current - 1)}
                aria-label="Previous slide"
                className="grid h-8 w-8 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-plum"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => setManualPaused((p) => !p)}
                aria-label={manualPaused ? "Resume slideshow" : "Pause slideshow"}
                aria-pressed={manualPaused}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-plum"
              >
                {manualPaused ? <Play size={13} /> : <Pause size={13} />}
              </button>
              <button
                type="button"
                onClick={() => goTo(current + 1)}
                aria-label="Next slide"
                className="grid h-8 w-8 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-plum"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="absolute inset-x-0 bottom-24 z-10 border-t border-white/15 bg-white/5 backdrop-blur-sm lg:bottom-0">
        <div className="mx-auto hidden max-w-[1400px] grid-cols-3 gap-6 px-10 py-5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/85 sm:grid lg:px-16">
          <span>Free shipping on ₹600+</span>
          <span className="text-center">Cash on delivery</span>
          <span className="text-right">Easy returns</span>
        </div>
        <div className="flex justify-center py-4 sm:hidden">
          <span className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-white/85">
            Free shipping ₹600+ <span className="text-blush/60">•</span> COD <span className="text-blush/60">•</span> Easy returns
          </span>
        </div>
      </div>
    </section>
  );
}
