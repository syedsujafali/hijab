import { ArrowRight, Sparkles } from "lucide-react";
import { Btn, ProductCard, SectionHeading, delay, money } from "./ui";
import { CATEGORIES, FEATURED, INSTANT_SPOTLIGHT } from "../data";

/* ---------- Shop by Category ---------- */
export function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10 lg:py-32">
      <SectionHeading eyebrow="The Edit" title={<>Shop by <span className="italic">Category</span></>} text="From everyday hijabs to prayer essentials, explore the Hijab Collections range." />
      <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
        {CATEGORIES.map((c, i) => (
          <a
            key={c.title}
            href={c.href}
            className={`reveal group relative block overflow-hidden rounded-[24px] bg-blush shadow-[0_18px_40px_-26px_rgba(56,3,44,0.55)] sm:rounded-[28px] ${i === 0 || i === 5 ? "aspect-[4/5] lg:aspect-[3/4]" : "aspect-[4/5]"}`}
            style={delay(i % 3)}
          >
            <div className="zoom-wrap absolute inset-0">
              <img src={c.image} alt={c.title} loading="lazy" className="zoom-img h-full w-full object-cover object-top" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/20 to-transparent transition-opacity duration-700 group-hover:from-plum/95" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
              <p className="font-display text-2xl leading-none sm:text-4xl">{c.title}</p>
              <p className="mt-2 max-w-xs text-[12px] leading-relaxed text-blush/90 sm:text-sm">{c.note}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                Explore
                <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------- Featured Collection ---------- */
export function Featured() {
  return (
    <section id="hijabs" className="bg-mist py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="reveal max-w-xl">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-mauve">Featured Collection</p>
            <h2 className="font-display text-4xl leading-[1.05] text-plum sm:text-5xl lg:text-6xl">
              Hijabs made for <span className="italic">every day</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/70">Premium fabrics, soft drape and printed finishes chosen by our Hyderabad team.</p>
          </div>
          <Btn variant="outline" href="#hijabs" className="reveal">
            View all hijabs <ArrowRight size={15} />
          </Btn>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-14">
          {FEATURED.map((p, i) => (
            <ProductCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Instant Hijab Spotlight (overlapping editorial) ---------- */
export function InstantSpotlight() {
  return (
    <section id="instant" className="relative overflow-hidden py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10 lg:px-16">
        <div className="reveal flex flex-col justify-center lg:pr-10">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-mauve">
            <Sparkles size={14} /> Instant Hijab Spotlight
          </p>
          <h2 className="font-display text-4xl leading-[1.04] text-plum sm:text-5xl lg:text-[4.2rem]">
            Wrap, pin <span className="italic">&amp;</span> go.
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/70 sm:text-base">
            Instant hijabs that stay in place all day with a soft, breathable finish. Choose from our Kuwaiti, premium, cotton and kids styles.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {["Kuwaiti", "Premium", "Cotton", "Kids"].map((t) => (
              <span key={t} className="rounded-full border border-plum/25 px-4 py-2 text-[12px] font-medium uppercase tracking-[0.14em] text-plum">
                {t}
              </span>
            ))}
          </div>
          <div className="mt-12">
            <Btn href="#instant">Shop Instant Hijabs</Btn>
          </div>
        </div>

        <div className="relative grid grid-cols-2 gap-5 sm:gap-7 lg:gap-0">
          {INSTANT_SPOTLIGHT.map((item, i) => {
            const offsets = ["lg:mt-0", "lg:mt-28 lg:-ml-16", "lg:-mt-10 lg:-ml-10", "lg:mt-20 lg:-ml-14"];
            const z = ["z-10", "z-20", "z-10", "z-30"][i];
            return (
              <figure
                key={item.title}
                className={`reveal group relative ${offsets[i]} ${z} ${i % 2 === 1 ? "mt-10 sm:mt-16 lg:mt-0" : ""}`}
                style={delay(i)}
              >
                <div className="zoom-wrap relative aspect-[3/4] overflow-hidden rounded-[26px] bg-blush shadow-[0_30px_60px_-30px_rgba(56,3,44,0.5)] lg:w-[88%]">
                  <img src={item.image} alt={`${item.title} instant hijab`} loading="lazy" className="zoom-img h-full w-full object-cover object-top" />
                </div>
                <figcaption className="absolute -bottom-5 left-3 right-3 rounded-2xl bg-white px-5 py-4 shadow-[0_18px_40px_-20px_rgba(56,3,44,0.35)] sm:left-6 sm:right-auto sm:min-w-[210px] lg:left-auto lg:right-0 lg:-bottom-6">
                  <p className="font-display text-xl leading-none text-plum">{item.title}</p>
                  <p className="mt-1.5 text-[12px] text-ink/60">{item.note}</p>
                  <p className="mt-2 text-[13px] font-semibold text-mauve">From {money(item.price)}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Abaya Collection (split lifestyle) ---------- */
export function Abayas() {
  return (
    <section id="abayas" className="bg-plum text-white">
      <div className="mx-auto grid max-w-[1500px] items-stretch lg:grid-cols-2">
        <div className="img-reveal relative min-h-[520px] overflow-hidden lg:min-h-[760px]">
          <img
            src="/images/abayas/abaya-afreen.webp"
            alt="Model wearing a flowing black abaya with a matching hijab"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum/40 to-transparent lg:bg-gradient-to-r" />
        </div>
        <div className="reveal flex flex-col justify-center px-6 py-20 sm:px-12 lg:px-20 lg:py-28">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.34em] text-blush/80">Abaya Collection</p>
          <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            Quiet luxury, <span className="italic text-blush">modestly</span> cut.
          </h2>
          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-blush/85 sm:text-base">
            Relaxed silhouettes, soft drape and considered details, for work, family gatherings and everyday wear.
          </p>
          <div className="mt-10 grid max-w-md grid-cols-2 gap-6 border-y border-white/15 py-7">
            <div>
              <p className="font-display text-3xl">Adults</p>
              <p className="mt-1 text-[12px] uppercase tracking-[0.18em] text-blush/70">Everyday &amp; occasion</p>
            </div>
            <div>
              <p className="font-display text-3xl">Kids</p>
              <p className="mt-1 text-[12px] uppercase tracking-[0.18em] text-blush/70">Matching comfort</p>
            </div>
          </div>
          <div className="mt-10">
            <Btn variant="light" href="#abayas">
              Shop Abayas <ArrowRight size={15} />
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
