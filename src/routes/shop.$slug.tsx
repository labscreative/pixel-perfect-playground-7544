import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, MessageCircle, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { addOns, formatKsh, products, whatsappLink } from "@/lib/products";
import { PriceBadge } from "@/components/site";

export const Route = createFileRoute("/shop/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    const title = p ? `${p.name} Bouquet | Amayas Blooming` : "Bouquet not found | Amayas Blooming";
    const desc = p ? `${p.description} ${formatKsh(p.price)}.` : "This bouquet is unavailable.";
    return { meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }] };
  },
  notFoundComponent: () => (
    <div className="py-24 text-center">
      <p className="font-script text-5xl text-primary">Bouquet not found</p>
      <Link to="/shop" className="mt-4 inline-block font-semibold text-primary underline">Back to shop</Link>
    </div>
  ),
  component: ProductPage,
});

const times = ["9am – 12pm", "12pm – 3pm", "3pm – 6pm"];

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const [img, setImg] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(times[0]);

  const extras = addOns.filter((a) => selected.includes(a.id));
  const total = p.price + extras.reduce((s, a) => s + a.price, 0);
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const orderText = [
    `Hello Amayas Blooming! I'd like to order:`,
    `💐 ${p.name} – ${formatKsh(p.price)}`,
    ...extras.map((a) => `+ ${a.name} – ${formatKsh(a.price)}`),
    message && `Gift message: "${message}"`,
    date && `Delivery: ${date}, ${time}`,
    `Total: ${formatKsh(total)}`,
  ].filter(Boolean).join("\n");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link to="/shop" className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-primary">
        <ArrowLeft className="size-4" /> All bouquets
      </Link>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div>
          <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-soft">
            <img src={p.images[img]} alt={p.name} width={800} height={1000} className="h-full w-full object-cover" />
          </div>
          <div className="mt-3 flex gap-3">
            {p.images.map((src, i) => (
              <button key={i} onClick={() => setImg(i)} aria-label={`View image ${i + 1}`} className={`size-20 overflow-hidden rounded-2xl border-2 ${img === i ? "border-primary" : "border-transparent"}`}>
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{p.category}</p>
          <h1 className="font-script text-6xl text-primary">{p.name}</h1>
          <div className="mt-3"><PriceBadge price={p.price} /></div>
          <p className="mt-4 font-serif text-xl text-foreground">{p.description}</p>

          <h2 className="mt-8 text-2xl font-semibold text-primary">Add a little extra</h2>
          <div className="mt-3 space-y-2">
            {addOns.map((a) => {
              const on = selected.includes(a.id);
              return (
                <button key={a.id} onClick={() => toggle(a.id)} className={`flex w-full items-center justify-between rounded-2xl border-2 px-4 py-3 text-left transition ${on ? "border-primary bg-secondary" : "border-border bg-card"}`}>
                  <span className="flex items-center gap-3">
                    <span className={`grid size-5 place-items-center rounded-full border-2 ${on ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{on && <Check className="size-3" />}</span>
                    {a.name}
                  </span>
                  <span className="font-semibold text-primary">+{formatKsh(a.price)}</span>
                </button>
              );
            })}
          </div>
          {selected.includes("card") && (
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your gift card message…" maxLength={200} className="mt-3 w-full rounded-2xl border border-input bg-card p-3" rows={3} />
          )}

          <h2 className="mt-8 text-2xl font-semibold text-primary">Delivery</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <input type="date" value={date} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setDate(e.target.value)} aria-label="Delivery date" className="rounded-2xl border border-input bg-card px-3 py-3" />
            <select value={time} onChange={(e) => setTime(e.target.value)} aria-label="Delivery time" className="rounded-2xl border border-input bg-card px-3 py-3">
              {times.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
            <span className="text-muted-foreground">Total</span>
            <span className="text-2xl font-bold text-primary">{formatKsh(total)}</span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <a href={whatsappLink(orderText)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-soft hover:opacity-90">
              <MessageCircle className="size-5" /> Order Now
            </a>
            <button onClick={() => toast("Cart & checkout are coming next 💐")} className="flex items-center justify-center gap-2 rounded-full border-2 border-primary px-6 py-3 font-bold text-primary hover:bg-secondary">
              <ShoppingBag className="size-5" /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
