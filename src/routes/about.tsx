import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Lightbulb,
  Search,
  ClipboardList,
  Palette,
  Code2,
  TestTube2,
  Rocket,
  TrendingUp,
  Sparkles,
  Zap,
  Eye,
  Award,
  Heart,
  Users,
  Target,
  Compass,
  X,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { AuroraBackground } from "../components/AuroraBackground";
import { SectionHeading } from "../components/SectionHeading";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { MagneticLink } from "../components/MagneticButton";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — VozLook Studios" },
      {
        name: "description",
        content:
          "VozLook Studios is a creative digital agency turning ideas into impactful brands, products and experiences through design, technology and AI.",
      },
      { property: "og:title", content: "About VozLook Studios" },
      {
        property: "og:description",
        content:
          "Meet the studio crafting brands, products and experiences for ambitious teams worldwide.",
      },
    ],
  }),
  component: AboutPage,
});

/* ---------- Data ---------- */

const journey = [
  { Icon: Lightbulb, title: "Idea", body: "Every project begins with a spark — a problem worth solving or a brand worth building." },
  { Icon: Search, title: "Research", body: "We study the market, audience and competitors to ground every decision in evidence." },
  { Icon: ClipboardList, title: "Planning", body: "Roadmaps, scope and milestones — clear plans that protect quality and timelines." },
  { Icon: Palette, title: "Creative Design", body: "Brand systems, interfaces and visuals crafted with intent, taste and consistency." },
  { Icon: Code2, title: "Development", body: "Performant, accessible builds engineered with modern tools and care for detail." },
  { Icon: TestTube2, title: "Testing", body: "QA, accessibility audits and performance tuning before anything reaches your users." },
  { Icon: Rocket, title: "Launch", body: "A confident go-live with monitoring, analytics and a clear post-launch checklist." },
  { Icon: TrendingUp, title: "Long-Term Growth", body: "Ongoing iteration, optimization and partnership — because launch is just the start." },
];

const valuesList = [
  { Icon: Sparkles, title: "Creativity", body: "Original thinking and distinctive visual language in every piece of work we ship." },
  { Icon: Zap, title: "Innovation", body: "We embrace new tools, AI workflows and emerging tech to stay ahead of the curve." },
  { Icon: Eye, title: "Transparency", body: "Honest communication, clear pricing and shared dashboards from day one." },
  { Icon: Award, title: "Quality", body: "Pixel-perfect craft, robust engineering and standards we refuse to compromise." },
  { Icon: Heart, title: "Passion", body: "We care deeply about the work — it shows in every interaction and detail." },
  { Icon: Users, title: "Client Success", body: "Your growth is our north star. We measure ourselves by the outcomes we deliver." },
];

const comparison = [
  { bad: "Generic Templates", good: "Tailor-Made Solutions" },
  { bad: "Slow Delivery", good: "Fast Delivery" },
  { bad: "Limited Creativity", good: "Creative Thinking" },
  { bad: "Poor Communication", good: "Premium UI/UX" },
  { bad: "Old Technology", good: "AI-Powered Workflows" },
  { bad: "No AI", good: "Long-Term Partnership" },
];

const process = [
  { n: "01", title: "Discovery", body: "Understand goals, audience and business challenges." },
  { n: "02", title: "Strategy", body: "Build a roadmap for success." },
  { n: "03", title: "Creative Design", body: "Design elegant visual experiences." },
  { n: "04", title: "Development", body: "Develop fast, scalable, responsive digital products." },
  { n: "05", title: "Testing", body: "Quality assurance and optimization." },
  { n: "06", title: "Launch", body: "Deploy with confidence." },
  { n: "07", title: "Support", body: "Continuous improvement and long-term partnership." },
];

const stats = [
  { value: 11, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Happy Clients" },
  { value: 10, suffix: "+", label: "Creative Services" },
  { value: 5, suffix: "+", label: "Industries" },
  { value: 24, suffix: "/7", label: "Support" },
];

const expertise = [
  { label: "Brand Identity", value: 95 },
  { label: "Web Development", value: 98 },
  { label: "UI/UX Design", value: 96 },
  { label: "Photography", value: 92 },
  { label: "Video Editing", value: 93 },
  { label: "AI Solutions", value: 97 },
  { label: "Digital Marketing", value: 94 },
];

/* ---------- Page ---------- */

function AboutPage() {
  return (
    <>
      <AboutIntro />
      <Journey />
      <MissionVision />
      <Values />
      <WhyChoose />
      <Process />
      <Stats />
      <Expertise />
      <Culture />
      <ClientFirst />
    </>
  );
}

/* ---------- Sections ---------- */

function AboutIntro() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
      <AuroraBackground />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-xs uppercase tracking-[0.32em] text-white/45"
          >
            <span className="mr-3 inline-block h-px w-8 align-middle bg-gradient-to-r from-transparent to-white/50" />
            About Us
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="mt-6 font-display text-[clamp(2.5rem,6.2vw,5.25rem)] font-semibold leading-[1.02] tracking-tight text-white"
          >
            We Create Experiences,
            <br />
            <span className="text-gradient">Not Just Designs.</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 space-y-5 text-base leading-relaxed text-white/65 md:text-lg"
          >
            <p>
              VOZLOOK STUDIOS is a creative digital agency dedicated to transforming
              ideas into impactful digital experiences. We combine creativity,
              strategy, technology and artificial intelligence to help businesses
              build memorable brands and meaningful connections with their audiences.
            </p>
            <p>
              Every project is approached with innovation, attention to detail and
              a relentless commitment to excellence.
            </p>
          </motion.div>
        </div>

        <AbstractVisual />
      </div>
    </section>
  );
}

function AbstractVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="relative mx-auto aspect-square w-full max-w-[520px]"
    >
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-6 rounded-full border border-white/5" />

      {/* Glowing orbs */}
      <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(123,47,247,0.7),transparent_65%)] blur-2xl animate-aurora" />
      <div className="absolute left-[10%] bottom-[5%] h-[55%] w-[55%] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,217,255,0.55),transparent_65%)] blur-2xl animate-aurora [animation-delay:-6s]" />
      <div className="absolute right-[5%] top-[10%] h-[40%] w-[40%] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.35),transparent_65%)] blur-3xl animate-aurora [animation-delay:-12s]" />

      {/* Floating glass cards */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass absolute left-[8%] top-[18%] rounded-2xl px-4 py-3 shadow-elegant"
      >
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-[#7b2ff7]" />
          <span className="font-display text-xs uppercase tracking-[0.2em] text-white/80">
            Design
          </span>
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="glass absolute right-[6%] top-[42%] rounded-2xl px-4 py-3 shadow-elegant"
      >
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-[#00d9ff]" />
          <span className="font-display text-xs uppercase tracking-[0.2em] text-white/80">
            Code
          </span>
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="glass absolute bottom-[12%] left-[22%] rounded-2xl px-4 py-3 shadow-elegant"
      >
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-[#ffd700]" />
          <span className="font-display text-xs uppercase tracking-[0.2em] text-white/80">
            AI
          </span>
        </div>
      </motion.div>

      {/* Center core */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(123,47,247,0.5), rgba(0,217,255,0.5), rgba(255,215,0,0.4), rgba(123,47,247,0.5))",
          filter: "blur(2px)",
        }}
      />
      <div className="glass absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-glow" />
    </motion.div>
  );
}

function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 30%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28 md:py-40">
      <SectionHeading
        eyebrow="Our Story"
        title={<>Our <span className="text-gradient">Journey</span></>}
        description="The eight stages every great project moves through — and how we obsess over each one."
        center
      />

      <div ref={ref} className="relative mt-20">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 h-full w-px bg-white/[0.06] md:left-1/2 md:-translate-x-1/2" />
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-6 top-0 w-px bg-gradient-to-b from-[#7b2ff7] via-[#00d9ff] to-[#ffd700] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-14 md:space-y-20">
          {journey.map((step, i) => {
            const left = i % 2 === 0;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={`relative grid grid-cols-[3rem_1fr] gap-6 md:grid-cols-2 md:gap-16 ${
                  left ? "" : "md:[&>*:first-child]:order-2"
                }`}
              >
                <div className={`md:${left ? "text-right" : "text-left"} ${left ? "md:pr-12" : "md:pl-12"} md:col-start-${left ? "1" : "2"}`}>
                  <div className="hidden md:block">
                    <Step step={step} align={left ? "right" : "left"} />
                  </div>
                </div>
                {/* Dot */}
                <div className="absolute left-6 top-2 -translate-x-1/2 md:left-1/2">
                  <motion.div
                    whileInView={{ scale: [0, 1.3, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative grid h-6 w-6 place-items-center rounded-full border border-white/20 bg-[#050505] shadow-glow"
                  >
                    <div className="h-2 w-2 rounded-full bg-gradient-to-br from-[#7b2ff7] to-[#00d9ff]" />
                  </motion.div>
                </div>
                {/* Mobile content */}
                <div className="md:hidden">
                  <Step step={step} align="left" />
                </div>
                {/* Desktop spacer */}
                <div className="hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Step({
  step,
  align,
}: {
  step: (typeof journey)[number];
  align: "left" | "right";
}) {
  const { Icon } = step;
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group glass rounded-3xl p-6 shadow-card transition-shadow duration-500 hover:shadow-glow"
    >
      <div className={`flex items-center gap-3 ${align === "right" ? "md:flex-row-reverse" : ""}`}>
        <div className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors group-hover:border-[#7b2ff7]/50">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-display text-xl font-semibold text-white">{step.title}</h3>
      </div>
      <p className={`mt-3 text-sm leading-relaxed text-white/60 ${align === "right" ? "md:text-right" : ""}`}>
        {step.body}
      </p>
    </motion.div>
  );
}

function MissionVision() {
  const items = [
    {
      Icon: Target,
      label: "Mission",
      body: "To empower businesses with creative solutions that combine design excellence, cutting-edge technology and AI innovation.",
      glow: "rgba(123,47,247,0.4)",
    },
    {
      Icon: Compass,
      label: "Vision",
      body: "To become one of the world's most trusted creative digital agencies — delivering unforgettable digital experiences and meaningful business growth.",
      glow: "rgba(0,217,255,0.4)",
    },
  ];
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0c0c0c] p-10 md:p-14"
          >
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: `radial-gradient(circle at center, ${it.glow}, transparent 65%)` }}
            />
            <div className="relative">
              <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white">
                <it.Icon className="h-6 w-6" />
              </div>
              <p className="mt-8 font-display text-xs uppercase tracking-[0.32em] text-white/45">
                {it.label}
              </p>
              <p className="mt-4 font-display text-2xl leading-snug text-white md:text-3xl">
                {it.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="Our Values"
        title={<>Principles that shape <span className="text-gradient">every project.</span></>}
        center
      />
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {valuesList.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#0e0e0e] p-8 transition-colors duration-500 hover:border-white/15"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute -inset-1 rounded-3xl bg-[radial-gradient(circle_at_50%_0%,rgba(123,47,247,0.25),transparent_60%)]" />
            </div>
            <div className="relative">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-white transition-all duration-500 group-hover:border-[#7b2ff7]/60 group-hover:shadow-glow">
                <v.Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold text-white">
                {v.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{v.body}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="Why Choose VozLook"
        title={<>The <span className="text-gradient">difference</span> is in the details.</>}
        center
      />
      <div className="mt-16 grid gap-4 md:grid-cols-2 md:gap-8">
        {/* Headers */}
        <div className="hidden md:block">
          <div className="rounded-2xl border border-white/[0.06] bg-[#0a0a0a] px-6 py-4 text-center">
            <p className="font-display text-sm uppercase tracking-[0.28em] text-white/40">
              Traditional Agencies
            </p>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="rounded-2xl border border-[#7b2ff7]/30 bg-[linear-gradient(135deg,rgba(123,47,247,0.15),rgba(0,217,255,0.1))] px-6 py-4 text-center">
            <p className="font-display text-sm uppercase tracking-[0.28em] text-white">
              VOZLOOK STUDIOS
            </p>
          </div>
        </div>

        {comparison.map((row, i) => (
          <ComparisonRow key={i} index={i} bad={row.bad} good={row.good} />
        ))}
      </div>
    </section>
  );
}

function ComparisonRow({ bad, good, index }: { bad: string; good: string; index: number }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, delay: index * 0.06 }}
        className="flex items-center gap-4 rounded-2xl border border-white/[0.05] bg-[#0a0a0a] px-6 py-5"
      >
        <div className="grid h-9 w-9 flex-none place-items-center rounded-full border border-white/10 bg-white/[0.02] text-white/40">
          <X className="h-4 w-4" />
        </div>
        <span className="text-base text-white/55 md:text-lg">{bad}</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, delay: index * 0.06 + 0.05 }}
        className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[linear-gradient(135deg,rgba(123,47,247,0.08),rgba(0,217,255,0.05))] px-6 py-5 transition-all duration-500 hover:border-[#7b2ff7]/40 hover:shadow-glow"
      >
        <div className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[linear-gradient(135deg,#7b2ff7,#00d9ff)] text-white">
          <Check className="h-4 w-4" />
        </div>
        <span className="text-base font-medium text-white md:text-lg">{good}</span>
      </motion.div>
    </>
  );
}

function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 30%"],
  });
  const lineW = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="Our Process"
        title={<>From discovery to <span className="text-gradient">long-term support.</span></>}
        center
      />

      <div ref={ref} className="relative mt-20">
        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="relative">
          <div className="absolute left-0 right-0 top-12 hidden h-px bg-white/[0.06] lg:block" />
          <motion.div
            style={{ width: lineW }}
            className="absolute left-0 top-12 hidden h-px bg-gradient-to-r from-[#7b2ff7] via-[#00d9ff] to-[#ffd700] lg:block"
          />

          <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 lg:mx-0 lg:grid lg:grid-cols-7 lg:gap-4 lg:overflow-visible lg:px-0">
            {process.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="relative w-[78vw] flex-none snap-center sm:w-[44vw] md:w-[32vw] lg:w-auto"
              >
                {/* Dot */}
                <div className="relative z-10 mx-auto hidden h-6 w-6 place-items-center rounded-full border border-white/20 bg-[#050505] shadow-glow lg:grid">
                  <div className="h-2 w-2 rounded-full bg-gradient-to-br from-[#7b2ff7] to-[#00d9ff]" />
                </div>
                <div className="glass mt-0 rounded-2xl p-6 transition-all duration-500 hover:border-[#7b2ff7]/30 hover:shadow-glow lg:mt-8">
                  <span className="font-display text-xs uppercase tracking-[0.28em] text-gradient">
                    Step {p.n}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{p.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/[0.07] bg-[#0a0a0a] p-10 md:p-16"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[60%] w-[60%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(123,47,247,0.25),transparent_65%)] blur-3xl" />
        </div>
        <div className="relative grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <AnimatedCounter value={s.value} suffix={s.suffix} />
              <p className="mt-3 font-display text-xs uppercase tracking-[0.28em] text-white/50">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <SectionHeading
          eyebrow="Our Expertise"
          title={<>Disciplines we've <span className="text-gradient">mastered.</span></>}
          description="A senior, multidisciplinary team — fluent across the full creative and technical stack."
        />
        <div className="space-y-6">
          {expertise.map((e, i) => (
            <SkillBar key={e.label} label={e.label} value={e.value} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillBar({ label, value, delay }: { label: string; value: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay }}
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-base text-white md:text-lg">{label}</span>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: delay + 0.4 }}
          className="font-display text-sm tabular-nums text-white/60"
        >
          {value}%
        </motion.span>
      </div>
      <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.2, delay: delay + 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-[linear-gradient(90deg,#7b2ff7,#00d9ff)] shadow-glow"
        />
      </div>
    </motion.div>
  );
}

function Culture() {
  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      {/* Floating geometric decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[15%] h-20 w-20 rounded-3xl border border-white/10 animate-float-slow" />
        <div className="absolute right-[10%] top-[25%] h-14 w-14 rounded-full border border-[#7b2ff7]/30 animate-float-slower" />
        <div className="absolute left-[14%] bottom-[18%] h-12 w-12 rotate-45 border border-[#00d9ff]/30 animate-float-slow [animation-delay:-4s]" />
        <div className="absolute right-[15%] bottom-[12%] h-24 w-24 rounded-full border border-white/5 animate-float-slower [animation-delay:-8s]" />
        <div className="absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(123,47,247,0.18),transparent_65%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-xs uppercase tracking-[0.32em] text-white/45"
        >
          Team Culture
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl"
        >
          Built by Passion.
          <br />
          <span className="text-gradient">Driven by Innovation.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg"
        >
          Our team believes that every pixel, every interaction and every line of
          code contributes to a memorable digital experience. We collaborate closely
          with our clients, continuously learn emerging technologies and always
          strive for perfection.
        </motion.p>
      </div>
    </section>
  );
}

function ClientFirst() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0c0c0c] px-8 py-20 md:px-16 md:py-28"
      >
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
            Client First
          </p>
          <h2 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
            Your Success Is <span className="text-gradient">Our Priority.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base text-white/60 md:text-lg">
            We don't simply deliver projects. We build long-term partnerships focused
            on measurable growth, innovation and continuous improvement.
          </p>
          <div className="mt-10 flex justify-center">
            <MagneticLink to="/contact" variant="primary">
              Start Your Project <ArrowUpRight className="h-4 w-4" />
            </MagneticLink>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
