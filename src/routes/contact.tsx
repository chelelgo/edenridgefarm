import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/Section";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Edenridge Farm" },
      { name: "description", content: "Visit, order or partner with Edenridge Farm in Eldoret, Kenya." },
      { property: "og:title", content: "Contact Edenridge Farm" },
      { property: "og:description", content: "We're growing in Eldoret. Come say hello." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="container-edge pt-20 md:pt-28 pb-16">
        <SectionHeading
          eyebrow="Get in Touch"
          title={<>Let's grow <em className="italic text-amber">together.</em></>}
          intro="Orders, partnerships, farm visits or workshops — we'd love to hear from you."
        />
      </section>

      <section className="container-edge pb-24 grid lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          {[
            { icon: MapPin, label: "Location", value: "Eldoret, Uasin Gishu County, Kenya" },
            { icon: Phone, label: "Phone", value: "+254 700 000 000" },
            { icon: MessageCircle, label: "WhatsApp", value: "Chat with our team", href: "https://wa.me/254700000000" },
            { icon: Mail, label: "Email", value: "hello@edenridgefarm.co.ke", href: "mailto:hello@edenridgefarm.co.ke" },
          ].map((c) => (
            <a key={c.label} href={c.href ?? "#"} className="flex gap-5 items-start p-6 rounded-2xl border border-border bg-card hover:shadow-lift transition group">
              <div className="h-12 w-12 rounded-xl bg-amber/15 text-amber grid place-items-center shrink-0 group-hover:bg-amber group-hover:text-forest-deep transition">
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-charcoal/50">{c.label}</div>
                <div className="font-serif text-xl text-forest mt-1">{c.value}</div>
              </div>
            </a>
          ))}

          <div className="rounded-3xl overflow-hidden border border-border h-72">
            <iframe
              title="Edenridge Farm location"
              src="https://www.google.com/maps?q=Eldoret%20Kenya&output=embed"
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="rounded-3xl border border-border bg-card p-8 md:p-10 shadow-soft space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Name" name="name" />
            <Field label="Email" name="email" type="email" />
          </div>
          <Field label="Phone" name="phone" />
          <div>
            <label className="text-xs uppercase tracking-widest text-charcoal/60">Interest</label>
            <select className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber">
              <option>Place an order</option>
              <option>Farm visit</option>
              <option>Workshop / training</option>
              <option>Sponsorship / partnership</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-charcoal/60">Message</label>
            <textarea rows={5} className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber" />
          </div>
          <button className="w-full rounded-full bg-forest text-cream py-4 text-sm font-medium hover:bg-amber hover:text-forest-deep transition">
            Send message
          </button>
        </form>
      </section>
    </SiteLayout>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-widest text-charcoal/60">{label}</label>
      <input id={name} name={name} type={type}
        className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber" />
    </div>
  );
}