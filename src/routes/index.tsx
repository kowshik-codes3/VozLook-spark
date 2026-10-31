import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, X, ChevronDown } from "lucide-react";
import { AuroraBackground } from "../components/AuroraBackground";
import { Floating3D } from "../components/Floating3D";
import { MagneticLink } from "../components/MagneticButton";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { ServiceCard } from "../components/ServiceCard";
import { ProjectCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";
import { CtaBanner } from "../components/CtaBanner";
import { services, projects } from "../lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VozLook Studios — Premium Digital Creative Agency" },
      {
        name: "description",
        content:
          "We help ambitious brands grow through stunning design, creative storytelling, modern websites, and unforgettable digital experiences.",
      },
      { property: "og:title", content: "VozLook Studios — Premium Digital Creative Agency" },
      {
        property: "og:description",
        content:
          "Web, App, Brand, UI/UX, Photography, Video & Marketing — crafted for ambitious brands.",
      },
    ],
  }),
  component: Home,
});

const stats = [
  { value: 11, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 10, suffix: "+", label: "Creative Services" },
  { value: 5, suffix: "+", label: "Industries Served" },
];

const comparison = [
  { feature: "Custom Solutions", traditional: false, vozlook: true },
  { feature: "Modern Technology", traditional: false, vozlook: true },
  { feature: "Fast Delivery", traditional: false, vozlook: true },
  { feature: "Premium Design", traditional: false, vozlook: true },
  { feature: "Long-term Support", traditional: false, vozlook: true },
];

function Home() {
  return (
    <>
      <Hero />
      <TrustSection />
      <ServicesPreview />
      <WhyVozlook />
      <FeaturedProjects />
      <CtaBanner />
    </>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pt-28">
      <AuroraBackground />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-white/70 backdrop-blur"
          >
            <span className="relative grid h-2 w-2 place-items-center">
              <span className="absolute h-2 w-2 rounded-full bg-[#00d9ff] animate-pulse-ring" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#00d9ff]" />
            </span>
            Now booking — Q3 2026
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-tight text-white"
          >
            VozLook <span className="text-gradient">Studios</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-6 max-w-xl font-display text-2xl font-medium leading-tight text-white/85 md:text-3xl"
          >
            Crafting Digital Experiences That{" "}
            <span className="text-gradient">Inspire, Engage &amp; Grow.</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/55 md:text-lg"
          >
            We help ambitious brands grow through stunning design, creative
            storytelling, modern websites, and unforgettable digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticLink to="/portfolio" variant="primary">
              Explore Portfolio <ArrowUpRight className="h-4 w-4" />
            </MagneticLink>
            <MagneticLink to="/contact" variant="ghost">
              Book a Consultation
            </MagneticLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.22em] text-white/40"
          >
            <span>Awwwards-grade craft</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>Built for performance</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>Designed in-house</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
        >
          <Floating3D />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.32em] text-white/40"
      >
        <span>Scroll</span>
        <span className="relative grid h-9 w-5 place-items-start rounded-full border border-white/20 pt-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-scroll-dot" />
        </span>
        <ChevronDown className="h-3 w-3" />
      </motion.div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-end">
        <SectionHeading
          eyebrow="Trusted Studio"
          title={
            <>
              Trusted by Businesses,{" "}
              <span className="text-gradient">Creators</span> &amp;{" "}
              <span className="text-gradient">Growing Brands.</span>
            </>
          }
          description="From early-stage startups to established names, teams choose VozLook to elevate how their brand looks, feels and performs in the world."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#101010] p-6"
            >
              <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[radial-gradient(circle_at_center,rgba(123,47,247,0.35),transparent_60%)] blur-2xl" />
              <AnimatedCounter value={s.value} suffix={s.suffix} />
              <p className="mt-3 text-sm text-white/55">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="What We Do"
          title={
            <>
              Premium services for{" "}
              <span className="text-gradient">ambitious brands.</span>
            </>
          }
          description="A complete creative studio under one roof — strategy, design, code and motion working together as one team."
        />
        <Link
          to="/services"
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm text-white hover:border-white/40"
        >
          View all services
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-rotate-45" />
        </Link>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <ServiceCard
            key={s.title}
            Icon={s.Icon}
            title={s.title}
            description={s.description}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}

function WhyVozlook() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="Why VozLook"
        center
        title={
          <>
            The difference is in the{" "}
            <span className="text-gradient">details.</span>
          </>
        }
        description="A clear-eyed comparison of how most agencies work — and how we choose to."
      />

      <div className="relative mx-auto mt-16 grid max-w-5xl gap-5 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/[0.06] bg-[#0c0c0c] p-8"
        >
          <p className="font-display text-xs uppercase tracking-[0.28em] text-white/35">
            The Old Way
          </p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-white/80">
            Traditional Agencies
          </h3>
          <ul className="mt-8 space-y-4">
            {comparison.map((c) => (
              <li key={c.feature} className="flex items-center gap-4 text-white/55">
                <span className="grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-white/40">
                  <X className="h-3.5 w-3.5" />
                </span>
                <span className="line-through decoration-white/20">{c.feature}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(123,47,247,0.16),rgba(0,217,255,0.05))] p-8 shadow-glow"
        >
          <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,rgba(123,47,247,0.45),transparent_60%)] blur-3xl" />
          <p className="font-display text-xs uppercase tracking-[0.28em] text-white/60">
            The VozLook Way
          </p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-white">
            VOZLOOK STUDIOS
          </h3>
          <ul className="mt-8 space-y-4">
            {comparison.map((c) => (
              <li key={c.feature} className="flex items-center gap-4 text-white">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[linear-gradient(135deg,#7b2ff7,#00d9ff)] text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="font-medium">{c.feature}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              Featured projects, <span className="text-gradient">recently shipped.</span>
            </>
          }
        />
        <Link
          to="/portfolio"
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm text-white hover:border-white/40"
        >
          See all projects
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-rotate-45" />
        </Link>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {projects.slice(0, 4).map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
