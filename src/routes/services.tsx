import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { AuroraBackground } from "../components/AuroraBackground";
import { CtaBanner } from "../components/CtaBanner";
import { services } from "../lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — VozLook Studios" },
      {
        name: "description",
        content:
          "Web, App, Brand Identity, Graphic Design, Photography, Video Editing, UI/UX and Digital Marketing — a full-service studio for ambitious brands.",
      },
      { property: "og:title", content: "Services — VozLook Studios" },
      {
        property: "og:description",
        content:
          "Eight in-house disciplines that work together to grow ambitious brands.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-20">
        <AuroraBackground />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <p className="font-display text-xs uppercase tracking-[0.32em] text-white/45">
            Services
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1] tracking-tight text-white">
            One studio. <span className="text-gradient">Eight disciplines.</span> One standard.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/60">
            Everything you need to launch, evolve and grow a brand —
            without juggling five different agencies.
          </p>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.05 }}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#0d0d0d] p-8 transition-colors duration-500 hover:border-white/20"
            >
              <div className="flex items-start gap-6">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-white transition-colors group-hover:border-primary/40">
                  <s.Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-display text-xs uppercase tracking-[0.22em] text-white/40">
                    0{i + 1}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-white md:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">
                    {s.description}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {s.long}
                  </p>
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
