import { useEffect } from "react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { Heart, Star, X, ShoppingBag, Eye } from "lucide-react";
import { useShop } from "../context/ShopContext";
import type { Product } from "../data";

export const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const delay = (i: number): CSSProperties => ({ ["--d" as string]: `${i * 0.1}s` });

function spawnRipple(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const wave = document.createElement("span");
  wave.className = "ripple-wave";
  wave.style.width = wave.style.height = `${size}px`;
  wave.style.left = `${e.clientX - rect.left - size / 2}px`;
  wave.style.top = `${e.clientY - rect.top - size / 2}px`;
  el.appendChild(wave);
  window.setTimeout(() => wave.remove(), 700);
}

type BtnProps = {
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
};

const variants = {
  solid: "bg-plum text-white hover:bg-mauve border border-plum hover:border-mauve",
  outline: "bg-transparent text-plum border border-plum hover:bg-plum hover:text-white",
  light: "bg-white text-plum border border-white hover:bg-blush hover:border-blush",
};

/** Premium pill button with a soft ripple and gentle lift. */
export function Btn({ children, variant = "solid", href, onClick, className = "", type = "button", ariaLabel }: BtnProps) {
  const base = `ripple-host group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[13px] font-semibold tracking-[0.14em] uppercase transition-all duration-500 ease-luxe hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${className}`;
  if (href) {
    return (
      <a href={href} className={base} aria-label={ariaLabel} onClick={spawnRipple}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={base} aria-label={ariaLabel} onClick={(e) => { spawnRipple(e); onClick?.(); }}>
      {children}
    </button>
  );
}

export function Stars({ rating, count }: { rating: number; count?: number }) {
  return (
    <div className="flex items-center gap-1.5 text-[12px] text-ink/70">
      <div className="flex text-mauve" aria-label={`Rated ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((s) => (
          <Star key={s} size={13} className={s <= Math.round(rating) ? "fill-mauve" : "fill-transparent text-mauve/40"} />
        ))}
      </div>
      <span>{rating.toFixed(1)}</span>
      {count !== undefined && <span className="text-ink/50">({count})</span>}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  tone = "dark",
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
}) {
  const isLight = tone === "light";
  return (
    <div className={`reveal max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}>
      <p className={`mb-4 text-[11px] font-semibold uppercase tracking-[0.32em] ${isLight ? "text-blush/80" : "text-mauve"}`}>{eyebrow}</p>
      <h2 className={`font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl ${isLight ? "text-white" : "text-plum"}`}>{title}</h2>
      {text && <p className={`mt-5 text-[15px] leading-relaxed sm:text-base ${isLight ? "text-blush/85" : "text-ink/70"}`}>{text}</p>}
    </div>
  );
}

export function ProductCard({ p, index = 0, compact = false }: { p: Product; index?: number; compact?: boolean }) {
  const { wishlist, toggleWishlist, openQuickView, addToCart } = useShop();
  const liked = wishlist.has(p.id);
  return (
    <article
      className="reveal lift group flex h-full flex-col overflow-hidden rounded-[22px] bg-white"
      style={delay(index % 4)}
    >
      <div className="zoom-wrap relative aspect-[3/4] bg-blush">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="zoom-img h-full w-full object-cover object-top"
        />
        {p.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-plum px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
            {p.badge}
          </span>
        )}
        <button
          onClick={() => toggleWishlist(p)}
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={liked}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-plum shadow-sm backdrop-blur transition-transform duration-300 hover:scale-110"
        >
          <Heart size={17} className={liked ? "fill-plum" : ""} />
        </button>
        <button
          onClick={() => openQuickView(p)}
          className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-center gap-2 rounded-full bg-white/95 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-plum opacity-0 shadow-md transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 max-md:translate-y-0 max-md:opacity-100"
        >
          <Eye size={15} /> Quick View
        </button>
      </div>
      <div className={`flex flex-1 flex-col ${compact ? "p-4" : "p-5"}`}>
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-mauve">{p.category}</p>
        <h3 className={`mt-2 font-display leading-tight text-plum ${compact ? "text-lg" : "text-[1.35rem]"}`}>{p.name}</h3>
        {!compact && <div className="mt-2"><Stars rating={p.rating} count={p.reviews} /></div>}
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-[17px] font-semibold text-ink">{money(p.price)}</span>
            {p.compareAt && <span className="text-[13px] text-ink/40 line-through">{money(p.compareAt)}</span>}
          </div>
        </div>
        <Btn variant="outline" onClick={() => addToCart(p)} className="mt-4 w-full !px-4 !py-3 !text-[11px]">
          <ShoppingBag size={15} /> Add to Cart
        </Btn>
      </div>
    </article>
  );
}

/** Quick view modal, driven by ShopContext. */
export function QuickView() {
  const { quickView, closeQuickView, addToCart, toggleWishlist, wishlist } = useShop();

  useEffect(() => {
    if (!quickView) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeQuickView();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [quickView, closeQuickView]);

  if (!quickView) return null;
  const liked = wishlist.has(quickView.id);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={quickView.name}>
      <button className="absolute inset-0 bg-plum/50 backdrop-blur-sm mega-in" onClick={closeQuickView} aria-label="Close quick view" />
      <div className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:grid-cols-2 sm:rounded-[28px] mega-in">
        <div className="aspect-[4/5] bg-blush sm:aspect-auto">
          <img src={quickView.image} alt={quickView.name} className="h-full w-full object-cover object-top" />
        </div>
        <div className="flex flex-col p-7 sm:p-10">
          <button onClick={closeQuickView} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-blush text-plum sm:right-6 sm:top-6" aria-label="Close">
            <X size={18} />
          </button>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-mauve">{quickView.category}</p>
          <h3 className="mt-3 pr-10 font-display text-3xl leading-tight text-plum sm:text-4xl">{quickView.name}</h3>
          <div className="mt-4"><Stars rating={quickView.rating} count={quickView.reviews} /></div>
          <p className="mt-6 text-2xl font-semibold text-ink">{money(quickView.price)}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-ink/70">
            Soft, breathable and finished with care. Free delivery on orders over ₹600, cash on delivery available.
          </p>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Btn onClick={() => addToCart(quickView)} className="w-full">
              <ShoppingBag size={16} /> Add to Cart
            </Btn>
            <Btn variant="outline" onClick={() => toggleWishlist(quickView)} className="w-full">
              <Heart size={16} className={liked ? "fill-plum" : ""} /> {liked ? "Saved to Wishlist" : "Add to Wishlist"}
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}
