import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../lib/site-data";

interface Props {
  project: Project;
  index?: number;
  large?: boolean;
}

export function ProjectCard({ project, index = 0, large = false }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#0d0d0d] ${
        large ? "lg:col-span-2" : ""
      }`}
    >
      {/* Preview */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ background: project.gradient }}
      >
        {/* Layered abstract shapes */}
        <div className="absolute inset-0">
          <div
            className="absolute -left-10 -top-10 h-56 w-56 rounded-full blur-3xl"
            style={{ background: project.accent }}
          />
          <div className="absolute right-6 bottom-6 h-40 w-40 rounded-full border border-white/20 backdrop-blur-2xl" />
          <div className="absolute left-1/3 top-1/3 h-28 w-28 rotate-12 rounded-2xl border border-white/30 bg-white/5 backdrop-blur-xl" />
          <div
            className="absolute inset-0 mix-blend-overlay opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
        </div>
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/30 bg-black/30 px-3 py-1 text-[11px] uppercase tracking-[0.15em] text-white backdrop-blur"
              >
                {t}
              </span>
            ))}
          </div>
          <motion.span
            whileHover={{ rotate: -45 }}
            className="grid h-12 w-12 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:-rotate-45"
            aria-hidden
          >
            <ArrowUpRight className="h-5 w-5" />
          </motion.span>
        </div>
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Meta */}
      <div className="p-7">
        <p className="font-display text-xs uppercase tracking-[0.22em] text-white/40">
          {project.category}
        </p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-white md:text-3xl">
          {project.title}
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55">
          {project.description}
        </p>
        <button
          type="button"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
        >
          View Case Study
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-rotate-45" />
        </button>
      </div>
    </motion.article>
  );
}
