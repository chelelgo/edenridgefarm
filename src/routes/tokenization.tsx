import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/Section";
import { ArrowRight, Check, TreePine, Hexagon, Beef } from "lucide-react";
import tokenImg from "@/assets/tokenization.jpg";

export const Route = createFileRoute("/tokenization")({
  head: () => ({
    meta: [
      { title: "Sponsor a Tree — Edenridge Roots" },
      { name: "description", content: "Tokenized agricultural sponsorship. Back orchards, hives and livestock — share in the harvest." },
      { property: "og:title", content: "Edenridge Roots — Tokenized Farming" },
      { property: "og:description", content: "Own a share of abundance." },
      { property: "og:url", content: "/tokenization" },
    ],
    links: [{ rel: "canonical", href: "/tokenization" }],
  }),
  component: TokenPage,
});

const TIERS = [
  { tier: "Sapling", price: "KSh 2,500", note: "1 grafted apple tree, 3-year cycle, quarterly updates.", perks: ["Tree certificate", "Quarterly photos", "5% of harvest"], icon: TreePine },
  { tier: "Grove", price: "KSh 15,000", note: "6 fruit trees + 1 beehive. A balanced micro-ecosystem.", perks: ["Named grove", "Honey share (2 jars/yr)", "Farm visit"], featured: true, icon: Hexagon },
  { tier: "Ridge", price: "KSh 75,000", note: "A full orchard plot — long-term, high-impact stewardship.", perks: ["Plot deed (NFT)", "Annual yield share", "Co-branded labels"], icon: Beef },
];

function TokenPage() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <img src={tokenImg} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/85 to-forest-deep/95" />
        <div className="relative container-edge py-32 md:py-44 text-cream">
          <div className="text-xs uppercase tracking-[0.3em] text-amber-soft">Edenridge Roots</div>
          <h1 className="mt-6 font-serif text-5xl md:text-7xl max-w-3xl leading-[1.05] text-balance">
            Sponsor a tree. <em className="italic text-amber-soft">Grow with us.</em>
          </h1>
          <p className="mt-6 text-lg text-cream/80 max-w-xl">
            A new way to participate in African agriculture. Sponsor trees, hives or livestock —
            track their growth on-chain and share in the abundance they create.
          </p>
        </div>
      </section>

      <section className="container-edge py-24 md:py-32">
        <SectionHeading
          eyebrow="How It Works"
          title={<>Three steps to <em className="italic text-amber">abundance.</em></>}
          align="center"
        />
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { n: "01", t: "Choose a tier", d: "Pick a sponsorship that fits — from a single sapling to a full orchard ridge." },
            { n: "02", t: "We plant & nurture", d: "Our team plants, tends, and tracks your sponsorship with quarterly progress reports." },
            { n: "03", t: "Share the harvest", d: "Receive your share — produce, honey, or yield — and watch the farm grow." },
          ].map((s) => (
            <div key={s.n} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <div className="font-serif text-5xl text-amber">{s.n}</div>
              <div className="mt-6 font-serif text-2xl text-forest">{s.t}</div>
              <p className="mt-3 text-charcoal/70 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/40 py-24 md:py-32">
        <div className="container-edge">
          <SectionHeading eyebrow="Tiers" title={<>Pick your <em className="italic text-amber">root.</em></>} align="center" />
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {TIERS.map((t) => (
              <div key={t.tier}
                className={`relative rounded-3xl p-8 shadow-soft transition hover:-translate-y-1 ${
                  t.featured
                    ? "gradient-leaf text-cream border border-amber/40"
                    : "bg-card border border-border text-charcoal"
                }`}>
                {t.featured && (
                  <div className="absolute -top-3 left-8 rounded-full bg-amber px-4 py-1 text-[10px] uppercase tracking-widest text-forest-deep font-medium">
                    Most popular
                  </div>
                )}
                <t.icon className={`h-8 w-8 ${t.featured ? "text-amber-soft" : "text-amber"}`} />
                <div className={`mt-6 text-xs uppercase tracking-[0.25em] ${t.featured ? "text-amber-soft" : "text-amber"}`}>{t.tier}</div>
                <div className={`mt-2 font-serif text-4xl ${t.featured ? "text-cream" : "text-forest"}`}>{t.price}</div>
                <p className={`mt-3 text-sm ${t.featured ? "text-cream/75" : "text-charcoal/70"}`}>{t.note}</p>
                <ul className="mt-6 space-y-2">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm">
                      <Check className={`h-4 w-4 ${t.featured ? "text-amber-soft" : "text-amber"}`} />
                      <span className={t.featured ? "text-cream/90" : "text-charcoal/80"}>{p}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact"
                  className={`mt-8 inline-flex items-center justify-center gap-2 w-full rounded-full px-5 py-3 text-sm font-medium transition ${
                    t.featured ? "bg-amber text-forest-deep hover:brightness-110" : "bg-forest text-cream hover:bg-forest-deep"
                  }`}>
                  Sponsor now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}