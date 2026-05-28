import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/Section";
import { ArrowRight } from "lucide-react";
import storyImg from "@/assets/story-family.jpg";
import heroImg from "@/assets/hero-orchard.jpg";
import communityImg from "@/assets/community.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Edenridge Farm" },
      { name: "description", content: "A family-driven agribusiness in Eldoret combining orchards, livestock, apiculture and education." },
      { property: "og:title", content: "Our Story — Edenridge Farm" },
      { property: "og:description", content: "From a single orchard to a thriving ecosystem of abundance." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-forest-deep/60" />
        <div className="relative container-edge h-full flex flex-col justify-end pb-16 text-cream">
          <div className="text-xs uppercase tracking-[0.3em] text-amber-soft">Our Story</div>
          <h1 className="mt-4 font-serif text-5xl md:text-7xl max-w-3xl leading-[1.05] text-balance">
            Rooted in Eldoret. <em className="italic text-amber-soft">Reaching for abundance.</em>
          </h1>
        </div>
      </section>

      <section className="container-edge py-24 md:py-32 grid lg:grid-cols-2 gap-16 items-start">
        <div className="lg:sticky lg:top-32">
          <img src={storyImg} alt="" className="rounded-3xl aspect-[4/5] object-cover w-full shadow-lift" loading="lazy" />
        </div>
        <div className="space-y-10">
          <SectionHeading
            eyebrow="The Family"
            title={<>A farm built on <em className="italic text-amber">patience.</em></>}
            intro="Edenridge Farm began with a simple belief: that the highlands of Eldoret could grow something extraordinary if tended with care, knowledge and time."
          />
          <div className="prose-lg text-charcoal/75 leading-relaxed space-y-6">
            <p>From a single grafted apple sapling, the farm has grown into a living ecosystem — orchards heavy with fruit, pastures grazed by Sahiwal cattle, beehives humming through wildflower meadows, and a nursery that supplies seedlings to farmers across Kenya.</p>
            <p>We farm regeneratively. We share what we learn. And we believe agriculture is the most powerful platform for community, legacy and long-term prosperity in modern Africa.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 pt-6">
            {[
              { k: "2018", v: "First orchard planted" },
              { k: "12+", v: "Crop varieties" },
              { k: "300+", v: "Beehives" },
              { k: "500+", v: "Farmers trained" },
            ].map((s) => (
              <div key={s.v} className="border-t border-border pt-4">
                <div className="font-serif text-4xl text-forest">{s.k}</div>
                <div className="text-xs uppercase tracking-widest text-charcoal/60 mt-1">{s.v}</div>
              </div>
            ))}
          </div>

          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-forest text-cream px-6 py-3 text-sm hover:bg-amber hover:text-forest-deep transition">
            Visit the farm <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="relative">
        <img src={communityImg} alt="" className="w-full h-[60vh] object-cover" loading="lazy" />
      </section>
    </SiteLayout>
  );
}