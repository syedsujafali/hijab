import { Heart, Home, LayoutGrid, ShoppingBag } from "lucide-react";
import { ShopProvider, useShop } from "./context/ShopContext";
import { useReveal } from "./hooks/useReveal";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { BestSellers, Prayer, WhyChoose } from "./components/Prayer";
import { Abayas, Categories, Featured, InstantSpotlight } from "./components/Collections";
import { Footer, Gallery, Newsletter, Reviews } from "./components/Community";
import { QuickView } from "./components/ui";

function MobileDock() {
  const { cartCount, wishlist } = useShop();
  const items = [
    { icon: Home, label: "Home", href: "#top" },
    { icon: LayoutGrid, label: "Shop", href: "#categories" },
    { icon: Heart, label: "Wishlist", href: "#wishlist", count: wishlist.size },
    { icon: ShoppingBag, label: "Bag", href: "#cart", count: cartCount },
  ];
  return (
    <nav className="fixed inset-x-4 bottom-4 z-40 lg:hidden" aria-label="Quick navigation">
      <ul className="mx-auto flex max-w-sm items-center justify-between rounded-full border border-white/60 bg-plum/95 px-3 py-2 text-blush shadow-[0_20px_40px_-12px_rgba(56,3,44,0.6)] backdrop-blur-xl">
        {items.map(({ icon: Icon, label, href, count }) => (
          <li key={label}>
            <a href={href} className="relative flex min-w-[64px] flex-col items-center gap-1 rounded-full px-3 py-2 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors hover:text-white">
              <Icon size={19} strokeWidth={1.6} />
              {label}
              {!!count && (
                <span className="absolute right-2 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-mauve px-1 text-[9px] text-white">{count}</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Toast() {
  const { toast } = useShop();
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed left-1/2 top-24 z-[90] -translate-x-1/2 rounded-full bg-plum px-6 py-3 text-[13px] text-white shadow-2xl transition-all duration-500 ease-luxe ${
        toast ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
      }`}
    >
      {toast}
    </div>
  );
}

function Storefront() {
  useReveal();

  return (
    <div className="min-h-screen bg-white pb-28 lg:pb-0">
      <Header />
      <main>
        <Hero />
        <Categories />
        <Featured />
        <InstantSpotlight />
        <Abayas />
        <Prayer />
        <BestSellers />
        <WhyChoose />
        <Reviews />
        <Gallery />
        <Newsletter />
      </main>
      <Footer />
      <MobileDock />
      <Toast />
      <QuickView />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <Storefront />
    </ShopProvider>
  );
}
