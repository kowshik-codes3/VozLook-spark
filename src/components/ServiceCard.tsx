import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  Icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
}

export function ServiceCard({ Icon, title, description, index = 0 }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#101010] p-7 transition-colors duration-500 hover:border-white/20"
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px circle at var(--mx,50%) var(--my,0%), rgba(123,47,247,0.18), transparent 60%)",
        }}
      />

      <div className="relative flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-white transition-colors group-hover:border-primary/40">
          <Icon className="h-5 w-5" />
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/50 transition-all duration-500 group-hover:-rotate-45 group-hover:border-white/30 group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <h3 className="mt-7 font-display text-xl font-semibold text-white">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-white/55">{description}</p>

      <div className="mt-7 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.12),transparent)]" />
    </motion.article>
  );
}
