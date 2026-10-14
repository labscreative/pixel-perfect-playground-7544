import { createFileRoute, Link } from "@tanstack/react-router";
import { Cake, Gift, GraduationCap, Heart, HeartHandshake, Sparkles, Flower2, Phone, Truck, Instagram, Star } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { products } from "@/lib/products";
import { Blossom, ProductCard } from "@/components/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fresh Flower Bouquets | Amayas Blooming" },
      { name: "description", content: "Fresh rose and mixed-flower bouquets, gifted with love. Order online or on WhatsApp." },
      { property: "og:title", content: "Fresh Flower Bouquets | Amayas Blooming" },
      { property: "og:description", content: "Fresh rose and mixed-flower bouquets, gifted with love." },
    ],
  }),
  component: Index,
});

const occasions = [
  { name: "Birthday", icon: Cake },
  { name: "Anniversary", icon: Heart },
  { name: "Valentine's", icon: Sparkles },
  { name: "Graduation", icon: GraduationCap },
  { name: "Apology", icon: HeartHandshake },
  { name: "Just Because", icon: Gift },
];

const testimonials = [
  { name: "Wanjiru", text: "The roses were so fresh and beautifully wrapped. My mum cried happy tears!" },
  { name: "Brian", text: "Ordered on WhatsApp for our anniversary and it arrived right on time. Stunning." },
  { name: "Aisha", text: "Gorgeous bouquet, lovely service. Amayas is my go-to florist now." },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <img src={hero} alt="Pink rose bouquet with baby's breath" width={1600} height={1008} className="absolute inset-0 h-full w-full object-cover object-right" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <Blossom className="absolute -left-4 top-4 w-28 md:w-40" />
        <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-36">
          <h1 className="font-script text-6xl leading-none text-primary md:text-8xl">Amayas Blooming</h1>
          <p className="mt-4 max-w-md font-serif text-xl text-foreground md:text-2xl">Fresh Flowers • Bouquets • Gifted with Love</p>
          <Link to="/shop" className="mt-8 inline-flex rounded-full bg-primary px-7 py-3 font-bold text-primary-foreground shadow-soft transition hover:opacity-90">
            Shop Bouquets
          </Link>
        </div>
      </section>
      <div className="scallop-edge" />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle kicker="Our favourites" title="Featured Bouquets" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[products[0], products[5], products[6]].map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle kicker="For every moment" title="Shop by Occasion" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {occasions.map(({ name, icon: Icon }) => (
              <Link key={name} to="/shop" className="flex flex-col items-center gap-3 rounded-3xl bg-card p-5 text-center shadow-soft transition hover:-translate-y-1">
                <span className="grid size-12 place-items-center rounded-full bg-accent text-primary"><Icon /></span>
                <span className="font-semibold text-foreground">{name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle kicker="Simple & sweet" title="How Ordering Works" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Flower2, t: "Choose", d: "Pick your favourite bouquet and add a sweet extra." },
            { icon: Phone, t: "Order", d: "Checkout online or send us a message on WhatsApp." },
            { icon: Truck, t: "Delivered with love", d: "Fresh flowers at the door, right when you need them." },
          ].map(({ icon: Icon, t, d }, i) => (
            <div key={t} className="rounded-3xl border border-border bg-card p-6 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-primary text-primary-foreground"><Icon /></span>
              <p className="mt-3 text-xs font-bold text-muted-foreground">STEP {i + 1}</p>
              <h3 className="font-script text-3xl text-primary">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-secondary py-16">
        <Blossom className="absolute -right-6 bottom-0 w-32 -scale-x-100" />
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle kicker="Kind words" title="Loved by Our Customers" />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-3xl bg-card p-6 shadow-soft">
                <div className="flex gap-1 text-primary">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-primary" />)}</div>
                <blockquote className="mt-3 font-serif text-lg text-foreground">“{t.text}”</blockquote>
                <figcaption className="mt-3 text-sm font-semibold text-muted-foreground">— {t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="font-script text-5xl text-primary">Follow our blooms</h2>
        <p className="mt-2 text-muted-foreground">Fresh arrangements and behind-the-scenes, every week.</p>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-primary px-6 py-3 font-bold text-primary hover:bg-primary hover:text-primary-foreground">
          <Instagram className="size-5" /> @amayasblooming
        </a>
      </section>
    </>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
        <Heart className="size-3 fill-primary text-primary" /> {kicker} <Heart className="size-3 fill-primary text-primary" />
      </p>
      <h2 className="mt-2 text-4xl font-semibold text-primary md:text-5xl">{title}</h2>
    </div>
  );
}
