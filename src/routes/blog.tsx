import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/Section";
import { ArrowUpRight } from "lucide-react";
import blogGraft from "@/assets/blog-grafting.jpg";
import blogHoney from "@/assets/blog-honey.jpg";
import blogLive from "@/assets/blog-livestock.jpg";
import sOrchard from "@/assets/service-orchard.jpg";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Journal — Edenridge Farm" },
      { name: "description", content: "Practical guides on apple farming, grafting, beekeeping and sustainable livestock from Edenridge Farm." },
      { property: "og:title", content: "The Edenridge Journal" },
      { property: "og:description", content: "Field notes & farming wisdom from Eldoret." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

const POSTS = [
  { title: "Apple Farming in Kenya: A Practical Guide", excerpt: "Soils, varieties, irrigation and pruning calendars adapted for the highlands.", cat: "Orchard", img: sOrchard, read: "8 min" },
  { title: "Mastering Grafting: From Scion to Harvest", excerpt: "The cuts, the timing and the after-care that separate strong grafts from failed ones.", cat: "Education", img: blogGraft, read: "6 min" },
  { title: "Beekeeping for Sustainable Abundance", excerpt: "Why apiculture is the most overlooked compounding asset on a modern farm.", cat: "Apiary", img: blogHoney, read: "5 min" },
  { title: "Sahiwals on Pasture: A Field Playbook", excerpt: "Rotational grazing, mineral management and seasonal health rhythms.", cat: "Livestock", img: blogLive, read: "7 min" },
  { title: "Dragon Fruit: Kenya's Next Big Orchard Crop", excerpt: "Why dragon fruit is poised to redefine premium produce in East Africa.", cat: "Orchard", img: sOrchard, read: "5 min" },
  { title: "Sustainable Farming Without Burnout", excerpt: "Systems, seasons, and the mindset that keeps families farming for generations.", cat: "Sustainability", img: blogHoney, read: "9 min" },
];

function BlogPage() {
  const [first, ...rest] = POSTS;
  return (
    <SiteLayout>
      <section className="container-edge pt-20 md:pt-28 pb-12">
        <SectionHeading
          eyebrow="The Journal"
          title={<>Field notes from <em className="italic text-amber">Eldoret.</em></>}
          intro="Practical, opinionated farming guides — written from the soil up."
        />
      </section>

      <section className="container-edge pb-16">
        <article className="group grid lg:grid-cols-2 gap-10 items-center rounded-3xl overflow-hidden bg-card border border-border shadow-soft">
          <div className="aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden">
            <img src={first.img} alt={first.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="p-8 md:p-12">
            <div className="flex gap-3 text-[11px] uppercase tracking-[0.2em] text-amber">
              <span>Featured</span><span className="text-charcoal/30">·</span><span>{first.cat}</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl text-forest leading-tight">{first.title}</h2>
            <p className="mt-4 text-charcoal/70 leading-relaxed">{first.excerpt}</p>
            <div className="mt-6 inline-flex items-center gap-2 text-forest font-medium">Read article <ArrowUpRight className="h-4 w-4" /></div>
          </div>
        </article>
      </section>

      <section className="container-edge pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((p) => (
            <article key={p.title} className="group cursor-pointer">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden">
                <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-5">
                <div className="flex gap-3 text-[11px] uppercase tracking-[0.2em] text-amber">
                  <span>{p.cat}</span><span className="text-charcoal/30">·</span><span className="text-charcoal/50">{p.read}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl text-forest leading-snug group-hover:text-amber transition">{p.title}</h3>
                <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{p.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}