import { Link } from "@tanstack/react-router";
import { Heart, Instagram, MessageCircle } from "lucide-react";
import { formatKsh, whatsappLink, type Product } from "@/lib/products";

export function Blossom({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={`pointer-events-none text-accent ${className}`}>
      <path d="M10 110 C40 80 60 60 110 20" stroke="currentColor" strokeWidth="2" fill="none" opacity=".6" />
      {[[30, 88], [55, 62], [80, 42], [100, 26], [45, 70]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} opacity={0.85 - i * 0.08}>
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} rx="5" ry="8" cy="-7" fill="currentColor" transform={`rotate(${r})`} />
          ))}
          <circle r="2.5" className="fill-primary" />
        </g>
      ))}
    </svg>
  );
}

export function SiteHeader() {
  const link = "text-sm font-semibold text-muted-foreground hover:text-primary";
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="font-script text-3xl text-primary">Amayas Blooming</Link>
        <nav className="flex items-center gap-5">
          <Link to="/" className={link} activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>Home</Link>
          <Link to="/shop" className={link} activeProps={{ className: "text-primary" }}>Shop</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-secondary">
      <div className="scallop-edge -mt-4 rotate-180" />
      <div className="mx-auto max-w-6xl px-4 py-10 text-center">
        <p className="font-script text-4xl text-primary">Amayas Blooming</p>
        <p className="mt-1 text-sm text-muted-foreground">Fresh Flowers • Bouquets • Gifted with Love</p>
        <div className="mt-4 flex justify-center gap-4 text-primary">
          <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram /></a>
          <a href={whatsappLink("Hello Amayas Blooming!")} aria-label="WhatsApp" target="_blank" rel="noreferrer"><MessageCircle /></a>
        </div>
        <p className="mt-6 flex items-center justify-center gap-1 text-sm text-secondary-foreground">
          Fresh flowers | Made with love <Heart className="size-4 fill-primary text-primary" />
        </p>
      </div>
    </footer>
  );
}

export function WhatsAppFab({ text = "Hello Amayas Blooming! I'd like to order a bouquet." }: { text?: string }) {
  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-bold text-whatsapp-foreground shadow-soft transition hover:scale-105"
    >
      <MessageCircle className="size-5" /> Order on WhatsApp
    </a>
  );
}

export function PriceBadge({ price }: { price: number }) {
  return <span className="rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">{formatKsh(price)}</span>;
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link to="/shop/$slug" params={{ slug: p.slug }} className="group block overflow-hidden rounded-3xl bg-card shadow-soft transition hover:-translate-y-1">
      <div className="aspect-[4/5] overflow-hidden">
        <img src={p.images[0]} alt={p.name} loading="lazy" width={800} height={1000} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{p.category}</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <h3 className="font-script text-3xl text-primary">{p.name}</h3>
          <PriceBadge price={p.price} />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
      </div>
    </Link>
  );
}
