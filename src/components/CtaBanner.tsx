import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { MagneticLink } from "./MagneticButton";

export function CtaBanner() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0c0c0c] px-8 py-20 md:px-16 md:py-28"
      >
        {/* Aurora wash */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-0 h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle_at_center,rgba(123,47,247,0.45),transparent_60%)] blur-3xl animate-aurora" />
          <div className="absolute -right-20 bottom-0 h-[55vh] w-[55vh] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,217,255,0.35),transparent_60%)] blur-3xl animate-aurora [animation-delay:-8s]" />
          <div
            className="absolute inset-0 opacity-20 mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative text-center">
          <p className="font-display text-xs uppercase tracking-[0.32em] text-white/50">
            Ready when you are
          </p>
          <h2 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
            Let's Build Something{" "}
            <span className="text-gradient">Extraordinary</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/60 md:text-lg">
            Share your idea, your timeline, your ambition. We'll come back with a
            plan to make it real.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticLink to="/contact" variant="primary">
              Start Your Project <ArrowUpRight className="h-4 w-4" />
            </MagneticLink>
            <MagneticLink to="/portfolio" variant="ghost">
              See Our Work
            </MagneticLink>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
