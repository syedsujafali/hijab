import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X, ArrowUpRight } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { LOGO, NAV } from "../data";
import type { NavItem } from "../data";

export function Header() {
  const { cartCount, wishlist } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-plum text-blush">
        <p className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.18em] sm:text-xs">
          <span>Free shipping on ₹600+</span>
          <span className="hidden text-mauve sm:inline">◆</span>
          <span className="hidden sm:inline">Cash on delivery available</span>
          <span className="hidden text-mauve sm:inline">◆</span>
          <span className="hidden sm:inline">Easy returns</span>
        </p>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ease-luxe ${
          scrolled
            ? "bg-white/95 shadow-[0_10px_40px_-28px_rgba(56,3,44,0.45)] backdrop-blur-xl"
            : "bg-white"
        }`}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="mx-auto flex h-24 max-w-[1400px] items-center justify-between gap-4 px-4 sm:h-26 sm:px-8 lg:h-30">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full text-plum transition-colors hover:bg-blush lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          {/* Logo */}
          <a href="#top" className="flex shrink-0 items-center py-1" aria-label="Hijab Collections home">
            <img src={LOGO} alt="Hijab Collections" className="h-20 w-auto object-contain sm:h-22 lg:h-26" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:block" aria-label="Main">
            <ul className="flex items-center gap-4 xl:gap-7 2xl:gap-9">
              {NAV.map((item) => (
                <DesktopNavItem
                  key={item.label}
                  item={item}
                  open={openMenu === item.label}
                  onOpen={() => setOpenMenu(item.items ? item.label : null)}
                  onClose={() => setOpenMenu(null)}
                  onNavigate={closeAll}
                />
              ))}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen((s) => !s)}
              className="grid h-11 w-11 place-items-center rounded-full text-plum transition-colors hover:bg-blush"
              aria-label="Search"
              aria-expanded={searchOpen}
            >
              <Search size={20} />
            </button>
            <a href="#account" className="hidden h-11 w-11 place-items-center rounded-full text-plum transition-colors hover:bg-blush sm:grid" aria-label="Account">
              <User size={20} />
            </a>
            <a href="#wishlist" className="relative grid h-11 w-11 place-items-center rounded-full text-plum transition-colors hover:bg-blush" aria-label={`Wishlist, ${wishlist.size} items`}>
              <Heart size={20} />
              {wishlist.size > 0 && <Badge>{wishlist.size}</Badge>}
            </a>
            <a href="#cart" className="relative grid h-11 w-11 place-items-center rounded-full text-plum transition-colors hover:bg-blush" aria-label={`Cart, ${cartCount} items`}>
              <ShoppingBag size={20} />
              {cartCount > 0 && <Badge>{cartCount}</Badge>}
            </a>
          </div>
        </div>

        {/* Search bar */}
        <div className={`overflow-hidden border-t border-plum/10 transition-all duration-500 ease-luxe ${searchOpen ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`}>
          <form className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-4" onSubmit={(e) => e.preventDefault()}>
            <Search size={18} className="text-mauve" />
            <input
              type="search"
              placeholder="Search hijabs, instant hijabs, abayas, prayer wear…"
              className="w-full bg-transparent text-[15px] text-ink placeholder:text-ink/40 focus:outline-none"
              aria-label="Search products"
            />
          </form>
        </div>

        {/* Mega menu panel */}
        {NAV.filter((n) => n.items).map((n) =>
          openMenu === n.label ? <MegaPanel key={n.label} item={n} onNavigate={closeAll} /> : null,
        )}
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-plum/40 backdrop-blur-sm transition-opacity duration-500 lg:hidden ${mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`fixed inset-y-0 left-0 z-[70] flex w-[88%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-500 ease-luxe lg:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between border-b border-plum/10 px-6 py-4">
          <img src={LOGO} alt="Hijab Collections" className="h-18 w-auto object-contain sm:h-20" />
          <button onClick={() => setMobileOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-blush text-plum" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul>
            {NAV.map((item) => {
              const expanded = mobileExpanded === item.label;
              if (!item.items) {
                return (
                  <li key={item.label}>
                    <a href={item.href} onClick={closeAll} className="flex items-center justify-between rounded-2xl px-4 py-4 font-display text-2xl text-plum transition-colors hover:bg-blush">
                      {item.label}
                    </a>
                  </li>
                );
              }
              return (
                <li key={item.label} className="border-b border-plum/5 last:border-0">
                  <button
                    onClick={() => setMobileExpanded(expanded ? null : item.label)}
                    className="flex w-full items-center justify-between rounded-2xl px-4 py-4 font-display text-2xl text-plum transition-colors hover:bg-blush"
                    aria-expanded={expanded}
                  >
                    {item.label}
                    <ChevronDown size={20} className={`text-mauve transition-transform duration-500 ${expanded ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`grid transition-all duration-500 ease-luxe ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <ul className="overflow-hidden px-4">
                      {item.items.map((sub) => (
                        <li key={sub.label}>
                          <a href={sub.href} onClick={closeAll} className="block py-2.5 pl-3 text-[15px] text-ink/75 hover:text-mauve">
                            {sub.label}
                          </a>
                        </li>
                      ))}
                      <li>
                        <a href={item.href} onClick={closeAll} className="mt-1 inline-flex items-center gap-1 py-3 pl-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-plum">
                          View all {item.label} <ArrowUpRight size={14} />
                        </a>
                      </li>
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="grid grid-cols-2 gap-3 border-t border-plum/10 p-5">
          <a href="#account" onClick={closeAll} className="flex items-center justify-center gap-2 rounded-full border border-plum py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-plum">
            <User size={16} /> Account
          </a>
          <a href="#wishlist" onClick={closeAll} className="flex items-center justify-center gap-2 rounded-full bg-plum py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
            <Heart size={16} /> Wishlist
          </a>
        </div>
      </aside>
    </>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-mauve px-1 text-[10px] font-semibold text-white">
      {children}
    </span>
  );
}

function DesktopNavItem({
  item,
  open,
  onOpen,
  onClose,
  onNavigate,
}: {
  item: NavItem;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onNavigate: () => void;
}) {
  const hasMenu = !!item.items;
  const linkClass = `relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-[12px] font-medium uppercase tracking-[0.11em] transition-colors duration-300 xl:text-[13px] xl:tracking-[0.14em] ${
    open ? "text-mauve" : "text-plum hover:text-mauve"
  } after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-mauve after:transition-transform after:duration-500 hover:after:scale-x-100 ${open ? "after:scale-x-100" : ""}`;

  return (
    <li onMouseEnter={hasMenu ? onOpen : onClose} className="py-6">
      <a
        href={item.href}
        className={linkClass}
        aria-haspopup={hasMenu ? "true" : undefined}
        aria-expanded={hasMenu ? open : undefined}
        onFocus={hasMenu ? onOpen : undefined}
        onClick={onNavigate}
      >
        {item.label}
        {hasMenu && <ChevronDown size={14} className={`transition-transform duration-500 ${open ? "rotate-180" : ""}`} />}
      </a>
    </li>
  );
}

function MegaPanel({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const items = item.items ?? [];
  const cols = items.length > 6 ? 3 : items.length > 3 ? 2 : 1;
  const chunked: typeof items[] = [];
  const per = Math.ceil(items.length / cols);
  for (let i = 0; i < items.length; i += per) chunked.push(items.slice(i, i + per));

  return (
    <div className="mega-in absolute inset-x-0 top-full z-40 hidden border-t border-plum/10 bg-white/95 shadow-[0_40px_80px_-40px_rgba(56,3,44,0.35)] backdrop-blur-xl lg:block">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_340px] gap-12 px-8 py-12 xl:grid-cols-[1fr_400px]">
        <div>
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-mauve">{item.label}</p>
          <div className="grid gap-x-12 gap-y-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
            {chunked.map((col, ci) => (
              <ul key={ci} className="space-y-1">
                {col.map((sub) => (
                  <li key={sub.label}>
                    <a
                      href={sub.href}
                      onClick={onNavigate}
                      className="group flex items-center gap-3 rounded-xl py-2.5 font-display text-[1.25rem] text-plum transition-all duration-300 hover:translate-x-1 hover:text-mauve"
                    >
                      <span className="h-px w-0 bg-mauve transition-all duration-500 group-hover:w-4" />
                      {sub.label}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <a href={item.href} onClick={onNavigate} className="mt-8 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-plum hover:text-mauve">
            Shop all {item.label} <ArrowUpRight size={15} />
          </a>
        </div>
        {item.feature && (
          <a href={item.href} onClick={onNavigate} className="zoom-wrap group relative block overflow-hidden rounded-[22px] bg-blush">
            <img src={item.feature.image} alt={item.feature.title} className="zoom-img aspect-[4/3] w-full object-cover object-top" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum/85 to-transparent p-6 pt-16 text-white">
              <p className="font-display text-2xl">{item.feature.title}</p>
              <p className="mt-1 text-sm text-blush/90">{item.feature.caption}</p>
            </div>
          </a>
        )}
      </div>
    </div>
  );
}
