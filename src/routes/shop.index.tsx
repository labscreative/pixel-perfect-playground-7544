import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { products, type Category } from "@/lib/products";
import { ProductCard } from "@/components/site";

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "Shop Rose & Mixed Bouquets | Amayas Blooming" },
      { name: "description", content: "Browse fresh rose bouquets and mixed flower bouquets from KSh 1,200." },
      { property: "og:title", content: "Shop Bouquets | Amayas Blooming" },
      { property: "og:description", content: "Fresh rose and mixed flower bouquets from KSh 1,200." },
    ],
  }),
  component: Shop,
});

const filters: ("All" | Category)[] = ["All", "Rose Bouquets", "Mixed Flower Bouquets"];

function Shop() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [sort, setSort] = useState("featured");
  const list = useMemo(() => {
    const l = products.filter((p) => filter === "All" || p.category === filter);
    if (sort === "low") return [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [filter, sort]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center font-script text-6xl text-primary">Our Bouquets</h1>
      <p className="mt-2 text-center text-muted-foreground">Hand-wrapped fresh every morning.</p>
      <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === f ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-accent"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-input bg-card px-3 py-2 text-foreground">
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>
    </div>
  );
}
