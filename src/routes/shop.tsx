import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/Section";
import { ShoppingBag, Filter } from "lucide-react";
import pApples from "@/assets/product-apples.jpg";
import pHoney from "@/assets/product-honey.jpg";
import pSeedling from "@/assets/product-seedling.jpg";
import pDragon from "@/assets/product-dragonfruit.jpg";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Edenridge Farm" },
      { name: "description", content: "Order grafted seedlings, fresh produce, raw honey and farm goods direct from Edenridge." },
      { property: "og:title", content: "Shop — Edenridge Farm" },
      { property: "og:description", content: "From our soil to your home." },
      { property: "og:url", content: "/shop" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
  component: ShopPage,
});

const CATEGORIES = ["All", "Seedlings", "Fruits", "Honey", "Vegetables"] as const;

const ALL_PRODUCTS = [
  { name: "Grafted Apple Seedling", price: "KSh 450", cat: "Seedlings", img: pSeedling, featured: true },
  { name: "Dragon Fruit Seedling", price: "KSh 750", cat: "Seedlings", img: pDragon },
  { name: "Pomegranate Seedling", price: "KSh 600", cat: "Seedlings", img: pSeedling },
  { name: "Avocado Seedling (Hass)", price: "KSh 350", cat: "Seedlings", img: pSeedling },
  { name: "Fresh Eldoret Apples (5kg)", price: "KSh 1,800", cat: "Fruits", img: pApples, featured: true },
  { name: "Strawberries (1kg)", price: "KSh 800", cat: "Fruits", img: pApples },
  { name: "Raw Wildflower Honey (500g)", price: "KSh 1,200", cat: "Honey", img: pHoney, featured: true },
  { name: "Comb Honey Jar", price: "KSh 1,800", cat: "Honey", img: pHoney },
  { name: "Mixed Vegetable Basket", price: "KSh 1,500", cat: "Vegetables", img: pApples },
];

function ShopPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const filtered = cat === "All" ? ALL_PRODUCTS : ALL_PRODUCTS.filter((p) => p.cat === cat);

  return (
    <SiteLayout>
      <section className="container-edge pt-20 md:pt-28 pb-12">
        <SectionHeading
          eyebrow="Farm Shop"
          title={<>Fresh from <em className="italic text-amber">Edenridge.</em></>}
          intro="Direct-from-farm seedlings, fruits, honey and produce. Order online — pickup or delivery across Kenya."
        />
      </section>

      {/* Featured strip */}
      <section className="container-edge mb-12">
        <div className="grid md:grid-cols-3 gap-4">
          {ALL_PRODUCTS.filter(p => p.featured).map((p) => (
            <div key={p.name} className="relative h-56 rounded-3xl overflow-hidden group">
              <img src={p.img} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 to-transparent" />
              <div className="relative h-full p-6 flex flex-col justify-end text-cream">
                <div className="text-[10px] uppercase tracking-widest text-amber-soft">Featured · {p.cat}</div>
                <div className="font-serif text-2xl mt-1">{p.name}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="container-edge pb-24">
        <div className="flex items-center gap-3 mb-10 flex-wrap">
          <Filter className="h-4 w-4 text-amber" />
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2 text-sm font-medium border transition ${
                cat === c ? "bg-forest text-cream border-forest" : "bg-card text-charcoal/70 border-border hover:border-forest"
              }`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <article key={p.name} className="group rounded-3xl overflow-hidden bg-card border border-border hover:shadow-lift transition">
              <div className="aspect-square overflow-hidden bg-secondary">
                <img src={p.img} alt={p.name} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="text-[10px] uppercase tracking-[0.25em] text-amber">{p.cat}</div>
                <h3 className="mt-2 font-serif text-xl text-forest leading-snug">{p.name}</h3>
                <div className="mt-4 flex items-center justify-between">
                  <div className="font-medium text-forest text-lg">{p.price}</div>
                  <button className="inline-flex items-center gap-2 rounded-full bg-forest text-cream text-xs px-4 py-2 hover:bg-amber hover:text-forest-deep transition">
                    <ShoppingBag className="h-3 w-3" /> Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}