import { ArrowRight, Lock, Truck, Award, Feather, Users } from "lucide-react";
import { SectionHeading, Stars, delay, money } from "./ui";
import { BESTSELLERS, PRAYER, WHY } from "../data";
import type { Product } from "../data";

/* ---------- Prayer Collection ---------- */
export function Prayer() {
  return (
    <section id="prayer" className="bg-blush py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <SectionHeading
          eyebrow="Prayer Collection"
          title={<>Calm, <span className="italic">graceful</span> devotion</>}
          text="Full-coverage prayer hijabs, dresses and Umrah essentials, soft to the touch and made to be worn with ease."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3 lg:gap-8">
          {PRAYER.map((p, i) => (
            <a
              key={p.title}
              href={p.href}
              className="reveal lift group flex flex-col overflow-hidden rounded-[26px] bg-white"
              style={delay(i)}
            >
              <div className="zoom-wrap aspect-[4/5] bg-mist">
                <img src={p.image} alt={p.title} loading="lazy" className="zoom-img h-full w-full object-cover object-top" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-3xl text-plum">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/65">{p.note}</p>
                <div className="mt-6 flex items-center justify-between border-t border-plum/10 pt-5">
                  <span className="text-[15px] font-semibold text-ink">From {money(p.price)}</span>
                  <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-plum">
                    Explore <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Best Sellers (infinite marquee) ---------- */
function MarqueeCard({ p }: { p: Product }) {
  return (
    <article className="group w-[240px] shrink-0 sm:w-[270px]">
      <div className="zoom-wrap aspect-[3/4] overflow-hidden rounded-[22px] bg-blush">
        <img src={p.image} alt={p.name} loading="lazy" className="zoom-img h-full w-full object-cover object-top" />
      </div>
      <div className="px-1 pt-4">
        <h3 className="font-display text-xl leading-tight text-plum">{p.name}</h3>
        <div className="mt-2 flex items-center justify-between">
          <Stars rating={p.rating} />
          <span className="text-[15px] font-semibold text-ink">{money(p.price)}</span>
        </div>
      </div>
    </article>
  );
}

export function BestSellers() {
  const loop = [...BESTSELLERS, ...BESTSELLERS];
  return (
    <section id="bestsellers" className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <SectionHeading eyebrow="Best Sellers" title={<>Loved by our <span className="italic">customers</span></>} />
      </div>
      <div className="marquee-paused mt-16 overflow-hidden">
        <div className="marquee-track flex w-max gap-6 pl-6 lg:gap-8">
          {loop.map((p, i) => (
            <MarqueeCard key={`${p.id}-${i}`} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Why Choose Us ---------- */
const WHY_ICONS = [Award, Feather, Truck, Lock, Users];

export function WhyChoose() {
  return (
    <section className="border-y border-plum/10 bg-mist py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="reveal">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-mauve">Why Choose Us</p>
          <h2 className="font-display text-4xl leading-[1.05] text-plum sm:text-5xl">
            Trusted since <span className="italic">the beginning</span>
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink/70">
            Over 15 years of offline trust in Hyderabad, now shared with customers across India.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => {
            const Icon = WHY_ICONS[i];
            return (
              <li key={w.title} className="reveal flex gap-4" style={delay(i % 3)}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-mauve/30 text-plum">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-display text-xl text-plum">{w.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink/65">{w.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
