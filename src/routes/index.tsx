import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Apple, Sprout, Beef, Hexagon, GraduationCap, Leaf, Quote } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading, SectionEyebrow } from "@/components/Section";
import heroImg from "@/assets/hero-orchard.jpg";
import storyImg from "@/assets/story-family.jpg";
import sOrchard from "@/assets/service-orchard.jpg";
import sSeedlings from "@/assets/service-seedlings.jpg";
import sLivestock from "@/assets/service-livestock.jpg";
import sHoney from "@/assets/service-honey.jpg";
import pApples from "@/assets/product-apples.jpg";
import pHoney from "@/assets/product-honey.jpg";
import pSeedling from "@/assets/product-seedling.jpg";
import pDragon from "@/assets/product-dragonfruit.jpg";
import tokenImg from "@/assets/tokenization.jpg";
import communityImg from "@/assets/community.jpg";
import blogGraft from "@/assets/blog-grafting.jpg";
import blogHoney from "@/assets/blog-honey.jpg";
import blogLive from "@/assets/blog-livestock.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Edenridge Farm — A Farm of Abundance | Eldoret, Kenya" },
      { name: "description", content: "Premium orchards, livestock, apiculture and seedlings from Eldoret. Shop fresh produce, sponsor a tree, and learn modern sustainable farming." },
      { property: "og:title", content: "Edenridge Farm — A Farm of Abundance" },
      { property: "og:description", content: "Growing abundance. Sharing knowledge." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const services = [
  { icon: Apple, title: "Orchards", desc: "Apples, avocados, bananas, pomegranates, kiwi, strawberries & guavas grown the Eldoret way.", img: sOrchard },
  { icon: Sprout, title: "Seedlings", desc: "Grafted apple, dragon fruit and future seedlings — nursery-raised for resilience.", img: sSeedlings },
  { icon: Beef, title: "Livestock", desc: "Sahiwal cows, goats, sheep, poultry and guinea fowl — humanely raised.", img: sLivestock },
  { icon: Hexagon, title: "Apiculture", desc: "Pure raw honey from sustainable beehives across the farm.", img: sHoney },
];

const products = [
  { name: "Raw Wildflower Honey", price: "KSh 1,200", tag: "Apiary", img: pHoney },
  { name: "Grafted Apple Seedling", price: "KSh 450", tag: "Nursery", img: pSeedling },
  { name: "Fresh Eldoret Apples (5kg)", price: "KSh 1,800", tag: "Orchard", img: pApples },
  { name: "Dragon Fruit Seedling", price: "KSh 750", tag: "Nursery", img: pDragon },
];

const posts = [
  { title: "Apple Farming in Kenya: A Practical Guide", cat: "Orchard", img: blogGraft, read: "8 min" },
  { title: "Mastering Grafting: From Scion to Harvest", cat: "Education", img: blogGraft, read: "6 min" },
  { title: "Beekeeping for Sustainable Abundance", cat: "Apiary", img: blogHoney, read: "5 min" },
  { title: "Healthy Sahiwals: Pasture Management 101", cat: "Livestock", img: blogLive, read: "7 min" },
];

function Home() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Edenridge orchard at golden hour" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/60 via-forest-deep/30 to-forest-deep/80" />
        </div>

        <div className="relative container-edge pt-32 pb-28 md:pt-44 md:pb-40">
          <div className="max-w-3xl text-cream animate-fade-up">
            <SectionEyebrow>Eldoret, Kenya · Est. Family Farm</SectionEyebrow>
            <h1 className="mt-6 font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.02] text-cream text-balance">
              Growing abundance through <em className="italic text-amber-soft">modern</em> farming.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-cream/85 max-w-xl leading-relaxed">
              Fruits · Vegetables · Livestock · Apiculture. A living ecosystem of legacy,
              sustainability and community — rooted in the highlands of Eldoret.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/shop"
                className="group inline-flex items-center gap-2 rounded-full bg-amber px-7 py-4 text-sm font-medium text-forest-deep shadow-lift hover:brightness-110 transition">
                Shop Seedlings <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-cream/40 bg-cream/5 backdrop-blur px-7 py-4 text-sm font-medium text-cream hover:bg-cream/10 transition">
                Explore Edenridge
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg">
              {[
                { k: "12+", v: "Crop varieties" },
                { k: "300+", v: "Beehives" },
                { k: "100%", v: "Family-run" },
              ].map((s) => (
                <div key={s.v} className="border-l border-cream/20 pl-4">
                  <div className="font-serif text-3xl md:text-4xl text-amber-soft">{s.k}</div>
                  <div className="text-xs uppercase tracking-wider text-cream/60 mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="container-edge py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative">
            <img src={storyImg} alt="Family farming in Eldoret" loading="lazy"
              className="w-full aspect-[4/5] object-cover rounded-3xl shadow-lift" />
            <div className="absolute -bottom-8 -right-4 md:-right-8 bg-cream rounded-2xl p-6 shadow-lift max-w-[260px] border border-border">
              <Quote className="h-6 w-6 text-amber" />
              <p className="mt-3 font-serif text-lg text-forest leading-snug italic">
                "The land remembers care — and gives back tenfold."
              </p>
              <div className="mt-3 text-xs uppercase tracking-widest text-charcoal/50">Edenridge family</div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Our Story"
              title={<>A family-driven farm <em className="italic text-amber">of abundance.</em></>}
              intro="Edenridge began as a single orchard in the highlands of Eldoret. Today it is a living ecosystem — apple trees, grazing Sahiwals, humming beehives, and a community of farmers learning, growing and sharing together."
            />
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {[
                { t: "Sustainable", d: "Regenerative practices that nourish soil & wildlife." },
                { t: "Community", d: "Empowering local farmers through education and trade." },
                { t: "Legacy", d: "Building a multi-generational agricultural movement." },
                { t: "Quality", d: "Premium produce from seed to harvest." },
              ].map((b) => (
                <div key={b.t} className="border-t border-border/80 pt-4">
                  <div className="font-serif text-xl text-forest">{b.t}</div>
                  <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{b.d}</p>
                </div>
              ))}
            </div>
            <Link to="/about" className="mt-10 inline-flex items-center gap-2 text-forest font-medium hover:text-amber transition">
              Read our full story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-secondary/40 py-24 md:py-32">
        <div className="container-edge">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <SectionHeading
              eyebrow="What We Grow"
              title={<>An ecosystem, <em className="italic text-amber">not a monoculture.</em></>}
            />
            <p className="lg:max-w-sm text-charcoal/70">
              Five pillars working together — orchards, nursery, livestock, apiary and education.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <article key={s.title}
                className="group relative overflow-hidden rounded-3xl bg-card border border-border shadow-soft hover:shadow-lift transition-all duration-500 hover:-translate-y-1">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={s.img} alt={s.title} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-amber"><s.icon className="h-5 w-5" />
                    <span className="text-xs uppercase tracking-[0.2em]">Pillar</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl text-forest">{s.title}</h3>
                  <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{s.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-border bg-card p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-6 justify-between shadow-soft">
            <div className="flex gap-4 items-start">
              <div className="h-12 w-12 rounded-2xl bg-amber/15 grid place-items-center text-amber"><GraduationCap className="h-6 w-6" /></div>
              <div>
                <h4 className="font-serif text-2xl text-forest">Farming Education</h4>
                <p className="text-sm text-charcoal/70 mt-1">Grafting, planting, livestock care & beekeeping — taught at the farm and online.</p>
              </div>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm text-cream hover:bg-forest-deep transition">
              Book a workshop <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SHOP */}
      <section className="container-edge py-24 md:py-32">
        <div className="flex justify-between items-end mb-14 gap-6 flex-wrap">
          <SectionHeading
            eyebrow="Farm Shop"
            title={<>From our soil <em className="italic text-amber">to your home.</em></>}
          />
          <Link to="/shop" className="text-sm font-medium text-forest hover:text-amber inline-flex items-center gap-2">
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <article key={p.name}
              className="group rounded-3xl overflow-hidden bg-card border border-border hover:shadow-lift transition">
              <div className="aspect-square overflow-hidden bg-secondary">
                <img src={p.img} alt={p.name} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="text-[10px] uppercase tracking-[0.25em] text-amber">{p.tag}</div>
                <h3 className="mt-2 font-serif text-lg text-forest leading-snug">{p.name}</h3>
                <div className="mt-4 flex items-center justify-between">
                  <div className="font-medium text-forest">{p.price}</div>
                  <button className="rounded-full bg-forest text-cream text-xs px-4 py-2 hover:bg-amber hover:text-forest-deep transition">
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TOKENIZATION */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <img src={tokenImg} alt="" className="h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/95 via-forest-deep/80 to-forest-deep/50" />
        </div>
        <div className="relative container-edge text-cream">
          <div className="max-w-2xl">
            <SectionEyebrow>Edenridge Roots · Tokenized Farming</SectionEyebrow>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl text-cream text-balance leading-[1.05]">
              Sponsor a tree. <em className="italic text-amber-soft">Own a share of abundance.</em>
            </h2>
            <p className="mt-6 text-lg text-cream/80 leading-relaxed max-w-xl">
              Become part of the Edenridge ecosystem. Sponsor orchards, beehives and livestock —
              track their growth, share in the harvest, and help expand sustainable agriculture across Kenya.
            </p>

            <div className="mt-10 grid sm:grid-cols-3 gap-4 max-w-xl">
              {[
                { tier: "Sapling", price: "KSh 2,500", note: "1 apple tree · 3 yrs" },
                { tier: "Grove", price: "KSh 15,000", note: "6 trees + 1 hive" },
                { tier: "Ridge", price: "KSh 75,000", note: "Orchard plot" },
              ].map((t, i) => (
                <div key={t.tier} className={`rounded-2xl p-5 border ${i === 1 ? "bg-amber text-forest-deep border-amber" : "bg-cream/5 border-cream/15"}`}>
                  <div className={`text-xs uppercase tracking-widest ${i === 1 ? "text-forest-deep/70" : "text-amber"}`}>{t.tier}</div>
                  <div className="font-serif text-2xl mt-1">{t.price}</div>
                  <div className={`text-xs mt-2 ${i === 1 ? "text-forest-deep/70" : "text-cream/60"}`}>{t.note}</div>
                </div>
              ))}
            </div>

            <Link to="/tokenization"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-amber text-forest-deep px-7 py-4 text-sm font-medium hover:brightness-110 transition shadow-lift">
              Learn how it works <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="container-edge py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Community"
              title={<>People <em className="italic text-amber">growing together.</em></>}
              intro="Edenridge is a meeting place — for farmers learning to graft, for families visiting the orchards, for entrepreneurs reimagining African agriculture."
            />
            <div className="mt-10 space-y-6">
              {[
                { name: "Wanjiru K.", role: "Workshop graduate", q: "I tripled my apple yield in one season after Edenridge's grafting class." },
                { name: "James M.", role: "Tree sponsor", q: "Watching my sapling become a producing tree has been the most grounding thing I've done." },
              ].map((t) => (
                <div key={t.name} className="border-l-2 border-amber pl-5">
                  <p className="font-serif italic text-lg text-forest leading-snug">"{t.q}"</p>
                  <div className="mt-2 text-xs uppercase tracking-widest text-charcoal/60">{t.name} · {t.role}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden shadow-lift">
              <img src={communityImg} alt="Edenridge community workshop" loading="lazy"
                className="w-full aspect-[16/11] object-cover" />
              <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 bg-cream/95 backdrop-blur rounded-2xl p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-widest text-amber">Upcoming</div>
                  <div className="font-serif text-lg text-forest">Grafting & Orchard Care · Open Workshop</div>
                </div>
                <Link to="/contact" className="shrink-0 rounded-full bg-forest text-cream text-xs px-4 py-2 hover:bg-amber hover:text-forest-deep transition">Reserve</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNAL / BLOG */}
      <section className="bg-secondary/40 py-24 md:py-32">
        <div className="container-edge">
          <div className="flex justify-between items-end gap-6 mb-14 flex-wrap">
            <SectionHeading
              eyebrow="The Journal"
              title={<>Field notes & <em className="italic text-amber">farming wisdom.</em></>}
            />
            <Link to="/blog" className="text-sm font-medium text-forest hover:text-amber inline-flex items-center gap-2">
              All articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {posts.map((p) => (
              <article key={p.title} className="group cursor-pointer">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                  <img src={p.img} alt={p.title} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-5">
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-amber">
                    <span>{p.cat}</span><span className="text-charcoal/30">·</span><span className="text-charcoal/50">{p.read}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl text-forest leading-snug group-hover:text-amber transition">{p.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-edge py-24 md:py-32">
        <div className="relative rounded-[2rem] gradient-leaf p-10 md:p-16 lg:p-20 text-cream overflow-hidden grain">
          <Leaf className="absolute -top-8 -right-8 h-64 w-64 text-amber/10 rotate-12" />
          <div className="relative max-w-2xl">
            <h2 className="font-serif text-4xl md:text-6xl text-cream leading-[1.05] text-balance">
              Join the <em className="italic text-amber-soft">abundance.</em>
            </h2>
            <p className="mt-5 text-cream/80 text-lg max-w-lg">
              Get seasonal harvest updates, farming guides and early access to seedling drops.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md">
              <input type="email" required placeholder="you@email.com"
                className="flex-1 rounded-full bg-cream/10 border border-cream/20 px-5 py-4 text-sm placeholder:text-cream/40 focus:outline-none focus:ring-2 focus:ring-amber" />
              <button className="rounded-full bg-amber text-forest-deep px-7 py-4 text-sm font-medium hover:brightness-110 transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
