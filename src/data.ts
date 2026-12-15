export const LOGO = "/images/branding/hijab-collections-logo.webp";

export type HeroTransition = "curtain" | "blur-drift" | "iris" | "silk-glide";

export type HeroSlide = {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  objectPosition: string;
  transition: HeroTransition;
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "satin-plum",
    image: "/images/hero/hero-satin-plum.jpg",
    alt: "Model wearing a deep plum silk-satin hijab and cream silk blouse in a sunlit courtyard archway",
    eyebrow: "Satin & Silk Edit",
    objectPosition: "object-[70%_12%] lg:object-[center_18%]",
    transition: "curtain",
  },
  {
    id: "modal-blush",
    image: "/images/hero/hero-modal-blush.jpg",
    alt: "Model wearing a dusty mauve crinkle-modal hijab and ivory linen ensemble in soft studio light",
    eyebrow: "Everyday Modal & Crinkle",
    objectPosition: "object-[72%_12%] lg:object-[center_18%]",
    transition: "blur-drift",
  },
  {
    id: "abaya-editorial",
    image: "/images/hero/hero-abaya-editorial.jpg",
    alt: "Woman walking in a flowing deep plum embroidered abaya and matching georgette hijab along sunlit limestone arches",
    eyebrow: "Abaya Atelier",
    objectPosition: "object-[73%_8%] lg:object-[center_14%]",
    transition: "iris",
  },
  {
    id: "silk-drape",
    image: "/images/hero/hero-silk-drape.jpg",
    alt: "Draped luxury hijabs in deep plum, dusty mauve, champagne ivory, and blush satin over a travertine stone pedestal",
    eyebrow: "Signature Fabrics",
    objectPosition: "object-[68%_45%] lg:object-center",
    transition: "silk-glide",
  },
];

export type Product = {
  id: string;
  name: string;
  price: number;
  compareAt?: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  category: string;
};

export type MenuItem = { label: string; href: string };

export type NavItem = {
  label: string;
  href: string;
  feature?: { image: string; title: string; caption: string };
  items?: MenuItem[];
};

const C = "#collections";

// Mega menu structure follows the client's handwritten category sketch exactly.
export const NAV: NavItem[] = [
  { label: "Home", href: "#top" },
  {
    label: "Hijabs",
    href: "#hijabs",
    feature: {
      image: "/images/hijabs/hijab-cotton-hosiery.webp",
      title: "The Stole Edit",
      caption: "Lightweight drape in everyday fabrics",
    },
    items: [
      { label: "Hosiery", href: C },
      { label: "Satin", href: C },
      { label: "Cotton", href: C },
      { label: "Georgette", href: C },
      { label: "Shimmer", href: C },
    ],
  },
  {
    label: "Instant Hijabs",
    href: "#instant",
    feature: {
      image: "/images/instant-hijabs/instant-black.webp",
      title: "Instant Hijabs",
      caption: "Ready to wear in seconds",
    },
    items: [
      { label: "Kuwaiti", href: C },
      { label: "MMA Hijab", href: C },
      { label: "Printed Cotton", href: C },
      { label: "Premium Hijab", href: C },
      { label: "Kids Hijab", href: C },
    ],
  },
  {
    label: "Abayas",
    href: "#abayas",
    feature: {
      image: "/images/abayas/abaya-afreen.webp",
      title: "Abaya Atelier",
      caption: "Graceful silhouettes for every day",
    },
    items: [
      { label: "Adults", href: C },
      { label: "Kids", href: C },
    ],
  },
  {
    label: "Girls Clothing",
    href: "#girls",
    feature: {
      image: "/images/girls-clothing/girls-instant-hijab.webp",
      title: "Little Ones, Modestly Dressed",
      caption: "Comfortable sets for girls",
    },
    items: [
      { label: "Kurti Palazzo Set", href: C },
      { label: "Farshi Sets", href: C },
      { label: "Long Frocks", href: C },
    ],
  },
  {
    label: "Prayer Collection",
    href: "#prayer",
    feature: {
      image: "/images/prayer-collection/prayer-floral-hijab.webp",
      title: "Prayer Collection",
      caption: "Soft, breathable, full coverage",
    },
    items: [
      { label: '40" Prayer Hijab', href: C },
      { label: '50" Prayer Hijab', href: C },
      { label: "Sleeved Prayer Hijab", href: C },
      { label: "Long Sleeved Prayer Hijab", href: C },
      { label: "Prayer Dress", href: C },
      { label: "Kids Prayer Set", href: C },
      { label: "Umrah Hijab", href: C },
    ],
  },
  {
    label: "Accessories",
    href: "#accessories",
    feature: {
      image: "/images/accessories/underscarf-bonnet.webp",
      title: "Finishing Touches",
      caption: "Pins, caps, gloves and more",
    },
    items: [
      { label: "Tube Caps", href: C },
      { label: "Tie Back Caps", href: C },
      { label: "Sleeve Extenders", href: C },
      { label: "Gloves", href: C },
      { label: "Socks", href: C },
      { label: "Ninja Caps", href: C },
      { label: "Hijab Pins", href: C },
      { label: "Magnetic Pins", href: C },
      { label: "Niqabs", href: C },
    ],
  },
  { label: "Contact", href: "#contact" },
];

export const CATEGORIES = [
  { title: "Hijabs", note: "Hosiery · Satin · Cotton · Georgette · Shimmer", image: "/images/hijabs/hijab-satin.webp", href: "#hijabs" },
  { title: "Instant Hijabs", note: "Kuwaiti · MMA · Printed Cotton · Premium", image: "/images/instant-hijabs/instant-black.webp", href: "#instant" },
  { title: "Abayas", note: "Adults & kids", image: "/images/abayas/abaya-afreen.webp", href: "#abayas" },
  { title: "Prayer Collection", note: "Namaz hijabs, dresses & Umrah", image: "/images/prayer-collection/prayer-floral-hijab.webp", href: "#prayer" },
  { title: "Accessories", note: "Caps, pins, gloves & niqabs", image: "/images/accessories/underscarf-bonnet.webp", href: "#accessories" },
  { title: "Girls Clothing", note: "Kurti sets, farshi & frocks", image: "/images/girls-clothing/girls-instant-hijab.webp", href: "#girls" },
];

export const FEATURED: Product[] = [
  { id: "f1", name: "Georgette Stole – Soft Drape", price: 320, image: "/images/hijabs/hijab-georgette.webp", rating: 4.8, reviews: 214, category: "Georgette", badge: "Bestseller" },
  { id: "f2", name: "Satin Stole – Luxe Sheen", price: 500, image: "/images/hijabs/hijab-satin.webp", rating: 4.9, reviews: 132, category: "Satin" },
  { id: "f3", name: "Shimmer Stole – Evening Edit", price: 320, compareAt: 400, image: "/images/hijabs/hijab-modal.webp", rating: 4.7, reviews: 96, category: "Shimmer", badge: "Sale" },
  { id: "f4", name: "Kuwaiti Printed Instant Hijab", price: 350, image: "/images/instant-hijabs/instant-black.webp", rating: 4.8, reviews: 401, category: "Instant", badge: "Bestseller" },
  { id: "f5", name: "Crinkled Instant Hijab – Maroon", price: 720, image: "/images/instant-hijabs/instant-crinkle.webp", rating: 4.6, reviews: 58, category: "Premium Instant" },
  { id: "f6", name: "Floral Lace Namaz Hijab", price: 650, image: "/images/prayer-collection/prayer-floral-hijab.webp", rating: 4.9, reviews: 287, category: "Prayer" },
  { id: "f7", name: "Mona Semi-Stitched Hijab – Rosy Bloom", price: 450, image: "/images/hijabs/hijab-floral-print.webp", rating: 4.7, reviews: 73, category: "Cotton" },
  { id: "f8", name: "Printed Moss Crepe Instant Hijab", price: 750, image: "/images/hijabs/hijab-cotton-hosiery.webp", rating: 4.8, reviews: 142, category: "Instant" },
];

export const INSTANT_SPOTLIGHT = [
  { title: "Kuwaiti", price: 350, note: "Classic printed everyday wrap", image: "/images/instant-hijabs/instant-black.webp" },
  { title: "Premium Instant", price: 720, note: "Crinkled texture, refined finish", image: "/images/instant-hijabs/instant-crinkle.webp" },
  { title: "Cotton Instant", price: 750, note: "Printed moss crepe, breathable", image: "/images/hijabs/hijab-cotton-hosiery.webp" },
  { title: "Kids Instant", price: 350, note: "Soft, easy fit for little ones", image: "/images/girls-clothing/girls-instant-hijab.webp" },
];

export const PRAYER = [
  { title: "Prayer Hijabs", note: "Full coverage, lace borders & printed cotton", price: 550, image: "/images/prayer-collection/prayer-floral-hijab.webp", href: "#prayer" },
  { title: "Prayer Dresses", note: "Jilbabs & gowns with sleeves", price: 1090, image: "/images/prayer-collection/prayer-black-jilbab.webp", href: "#prayer" },
  { title: "Umrah Collection", note: "Ladies ihram sets & essentials", price: 2650, image: "/images/prayer-collection/ladies-ihram.webp", href: "#prayer" },
];

export const BESTSELLERS: Product[] = [
  { id: "b1", name: "Satin Stole – Champagne Sheen", price: 500, image: "/images/hijabs/hijab-satin.webp", rating: 4.9, reviews: 132, category: "Satin" },
  { id: "b2", name: "Floral Printed Namaz Hijab", price: 650, image: "/images/prayer-collection/prayer-floral-hijab.webp", rating: 4.8, reviews: 287, category: "Prayer" },
  { id: "b3", name: "Printed Moss Crepe Instant", price: 750, image: "/images/instant-hijabs/instant-crinkle.webp", rating: 4.8, reviews: 142, category: "Instant" },
  { id: "b4", name: "Plain Black Namaz Jilbab", price: 1090, image: "/images/prayer-collection/prayer-black-jilbab.webp", rating: 4.9, reviews: 96, category: "Prayer" },
  { id: "b5", name: "Georgette Stole – Dusk Tones", price: 320, image: "/images/hijabs/hijab-georgette.webp", rating: 4.7, reviews: 214, category: "Georgette" },
  { id: "b6", name: "Mona Hijab – Rosy Bloom", price: 450, image: "/images/hijabs/hijab-floral-print.webp", rating: 4.7, reviews: 73, category: "Cotton" },
  { id: "b7", name: "Printed Denim Instant Hijab", price: 750, image: "/images/hijabs/hijab-printed-denim.webp", rating: 4.6, reviews: 110, category: "Instant" },
  { id: "b8", name: "Ladies Ihram Set – Cotton", price: 2650, image: "/images/prayer-collection/ladies-ihram.webp", rating: 4.8, reviews: 58, category: "Umrah" },
];

export const WHY = [
  { title: "Premium Quality", text: "Finished by hand and checked for stitch, print and drape." },
  { title: "Comfortable Fabrics", text: "Breathable cottons, soft georgettes and lightweight satins." },
  { title: "Fast Shipping", text: "Dispatched across India, with free delivery on orders ₹600+." },
  { title: "Secure Payments", text: "Cash on delivery and trusted payment options at checkout." },
  { title: "Trusted by Thousands", text: "Over 15 years of serving the Hyderabad community." },
];

export const REVIEWS = [
  { name: "Ayesha K.", place: "Hyderabad", rating: 5, text: "The georgette stoles drape so beautifully. Packaging felt like a gift and the fabric is exactly as pictured." },
  { name: "Fatima R.", place: "Bengaluru", rating: 5, text: "I've bought instant hijabs for years. These are comfortable all day, and the prints stay vibrant after washing." },
  { name: "Zainab H.", place: "Mumbai", rating: 5, text: "Ordered the prayer hijab and the Umrah set for my mother. Lovely quality, and they arrived within four days." },
];

export const GALLERY = [
  { image: "/images/hijabs/hijab-satin.webp", alt: "Satin hijab in a rich jewel tone" },
  { image: "/images/hijabs/hijab-georgette.webp", alt: "Soft georgette hijabs in a range of colors" },
  { image: "/images/abayas/abaya-afreen.webp", alt: "Model wearing an elegant modest abaya set" },
  { image: "/images/instant-hijabs/instant-black.webp", alt: "Black instant hijab styling" },
  { image: "/images/hijabs/hijab-modal.webp", alt: "Neutral modal hijab drape" },
  { image: "/images/prayer-collection/prayer-floral-hijab.webp", alt: "Floral prayer hijab with full coverage" },
  { image: "/images/accessories/hijab-pins.webp", alt: "Decorative hijab pins arranged in a box" },
  { image: "/images/prayer-collection/ladies-ihram.webp", alt: "Ladies' white ihram set" },
];
