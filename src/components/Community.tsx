import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ChevronLeft, ChevronRight, Star, ArrowUpRight } from "lucide-react";
import { Btn, SectionHeading, delay } from "./ui";
import { GALLERY, LOGO, REVIEWS } from "../data";

/* ---------- Customer Reviews (auto-sliding) ---------- */
export function Reviews() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = REVIEWS.length;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % total), 6000);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const go = (dir: number) => setIndex((i) => (i + dir + total) % total);

  return (
    <section className="bg-mist py-24 lg:py-32" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto max-w-[1100px] px-5 sm:px-10">
        <SectionHeading eyebrow="Customer Reviews" title={<>Words from our <span className="italic">community</span></>} />

        <div className="reveal relative mt-16 overflow-hidden rounded-[32px] bg-white shadow-[0_30px_60px_-40px_rgba(56,3,44,0.4)]">
          <div className="flex transition-transform duration-[1100ms] ease-luxe" style={{ transform: `translateX(-${index * 100}%)` }}>
            {REVIEWS.map((r) => (
              <figure key={r.name} className="grid w-full shrink-0 items-center gap-8 p-8 sm:p-12 md:grid-cols-[0.8fr_1.2fr] md:gap-12 lg:p-16">
                <div className="mx-auto grid aspect-square w-full max-w-[280px] place-items-center rounded-full bg-blush font-display text-6xl text-plum md:max-w-none">
                  {r.name.split(" ").map((part) => part[0]).join("")}
                </div>
                <div>
                  <div className="flex gap-1 text-mauve" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} size={16} className="fill-mauve" />
                    ))}
                  </div>
                  <blockquote className="mt-6 font-display text-2xl italic leading-snug text-plum sm:text-3xl">“{r.text}”</blockquote>
                  <figcaption className="mt-8">
                    <p className="text-[15px] font-semibold text-ink">{r.name}</p>
                    <p className="text-[12px] uppercase tracking-[0.18em] text-ink/50">{r.place} · Verified buyer</p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-plum/10 px-6 py-5 sm:px-10">
            <div className="flex gap-2" role="tablist" aria-label="Review slides">
              {REVIEWS.map((r, i) => (
                <button
                  key={r.name}
                  onClick={() => setIndex(i)}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show review ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-plum" : "w-2 bg-plum/25 hover:bg-plum/50"}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={() => go(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-plum/25 text-plum transition-colors hover:bg-plum hover:text-white" aria-label="Previous review">
                <ChevronLeft size={18} />
              </button>
              <button onClick={() => go(1)} className="grid h-10 w-10 place-items-center rounded-full border border-plum/25 text-plum transition-colors hover:bg-plum hover:text-white" aria-label="Next review">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Instagram-style gallery ---------- */
export function Gallery() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeading eyebrow="Follow the Story" title={<>@hijabcollections <span className="italic">in motion</span></>} />
          <Btn variant="outline" href="#instagram" className="reveal">
            Follow on Instagram <ArrowUpRight size={15} />
          </Btn>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {GALLERY.map((g, i) => (
            <a key={g.image + i} href="#instagram" className="reveal zoom-wrap group relative aspect-square overflow-hidden rounded-[18px] bg-blush" style={delay(i % 4)}>
              <img src={g.image} alt={g.alt} loading="lazy" className="zoom-img h-full w-full object-cover object-top" />
              <div className="absolute inset-0 flex items-center justify-center bg-plum/0 text-white opacity-0 transition-all duration-700 group-hover:bg-plum/35 group-hover:opacity-100">
                <span className="font-display text-xl italic">View</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Newsletter ---------- */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
  };

  return (
    <section className="bg-blush py-24 lg:py-28">
      <div className="reveal mx-auto max-w-2xl px-6 text-center">
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.32em] text-mauve">Newsletter</p>
        <h2 className="font-display text-4xl leading-[1.05] text-plum sm:text-5xl">
          Join the Hijab Collections <span className="italic">Community</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-ink/70">
          Be first to see new arrivals, Ramadan edits and private offers.
        </p>
        {done ? (
          <p className="mt-10 font-display text-2xl italic text-plum">Jazakallah Khair, welcome to the community.</p>
        ) : (
          <form onSubmit={submit} className="mx-auto mt-10 flex max-w-lg flex-col gap-3 rounded-full bg-white p-2 shadow-[0_20px_50px_-30px_rgba(56,3,44,0.4)] sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email address"
              className="min-w-0 flex-1 rounded-full bg-transparent px-6 py-3 text-[15px] text-ink placeholder:text-ink/40 focus:outline-none"
            />
            <Btn type="submit" className="!py-3">Subscribe</Btn>
          </form>
        )}
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
const FOOTER_COLS = [
  { title: "Shop", links: ["Hijabs", "Instant Hijabs", "Abayas", "Prayer Collection"] },
  { title: "Support", links: ["Contact", "Shipping", "Returns"] },
  { title: "About", links: ["Our Story"] },
  { title: "Social", links: ["Instagram", "Facebook", "WhatsApp"] },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-plum text-blush">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 py-20 sm:px-10 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:gap-10 lg:px-12">
        <div>
          <div className="inline-block rounded-2xl bg-white px-6 py-4 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.4)]">
            <img src={LOGO} alt="Hijab Collections" className="h-24 w-auto object-contain sm:h-28" />
          </div>
          <p className="mt-6 max-w-xs font-display text-2xl italic leading-snug text-white">
            Modest clothing &amp; Islamic essentials for every home.
          </p>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-blush/70">From Hijab Collections, Hyderabad. Serving the community for over 15 years.</p>
        </div>
        {FOOTER_COLS.map((col) => (
          <div key={col.title}>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white">{col.title}</h3>
            <ul className="mt-6 space-y-3.5">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#top" className="group relative inline-block text-[15px] text-blush/80 transition-colors duration-300 hover:text-white">
                    {l}
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-blush transition-all duration-500 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-6 py-7 text-[12px] text-blush/60 sm:flex-row sm:px-10 lg:px-12">
          <p>© {new Date().getFullYear()} Hijab Collections. All rights reserved.</p>
          <p>Hyderabad, India · Cash on delivery · Easy returns</p>
        </div>
      </div>
    </footer>
  );
}
