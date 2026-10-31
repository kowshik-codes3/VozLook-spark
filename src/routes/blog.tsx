import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AuroraBackground } from "../components/AuroraBackground";
import { CtaBanner } from "../components/CtaBanner";
import { posts } from "../lib/site-data";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Journal — VozLook Studios" },
      {
        name: "description",
        content:
          "Essays and notes from VozLook Studios on design, brand, engineering and the craft of shipping premium digital work.",
      },
      { property: "og:title", content: "VozLook Studios — Journal" },
      {
        property: "og:description",
        content:
          "Field notes on design, strategy and engineering from the VozLook team.",
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-12">
        <AuroraBackground />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <p className="font-display text-xs uppercase tracking-[0.32em] text-white/45">
            Journal
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1] tracking-tight text-white">
            Notes from <span className="text-gradient">the studio.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/60">
            Essays, case studies and field notes on design, brand strategy
            and engineering — written by the people doing the work.
          </p>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-20">
        {/* Featured */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="group grid overflow-hidden rounded-3xl border border-white/[0.07] bg-[#0d0d0d] lg:grid-cols-2"
        >
          <div
            className="relative aspect-[16/10] lg:aspect-auto"
            style={{ background: featured.gradient }}
          >
            <div className="absolute -left-10 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute bottom-6 right-6 h-32 w-32 rounded-2xl border border-white/20 backdrop-blur-xl" />
            <div
              className="absolute inset-0 mix-blend-overlay opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "26px 26px",
              }}
            />
          </div>
          <div className="flex flex-col justify-center p-10">
            <p className="font-display text-xs uppercase tracking-[0.22em] text-white/40">
              Featured · {featured.category}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white md:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/60">
              {featured.excerpt}
            </p>
            <div className="mt-7 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/40">
              <span>{featured.date}</span>
              <span>{featured.read}</span>
            </div>
            <button
              type="button"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm text-white transition hover:border-white/40"
            >
              Read article <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </motion.article>

        {/* Rest */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group overflow-hidden rounded-3xl border border-white/[0.07] bg-[#0d0d0d]"
            >
              <div
                className="relative aspect-[16/9]"
                style={{ background: p.gradient }}
              >
                <div className="absolute right-4 top-4 h-20 w-20 rounded-xl border border-white/20 backdrop-blur-xl" />
                <div
                  className="absolute inset-0 mix-blend-overlay opacity-30"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                  }}
                />
              </div>
              <div className="p-7">
                <p className="font-display text-xs uppercase tracking-[0.22em] text-white/40">
                  {p.category}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {p.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/40">
                  <span>{p.date}</span>
                  <span>{p.read}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
