import { createFileRoute } from "@tanstack/react-router";
import { AuroraBackground } from "../components/AuroraBackground";
import { ProjectCard } from "../components/ProjectCard";
import { CtaBanner } from "../components/CtaBanner";
import { projects } from "../lib/site-data";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — VozLook Studios" },
      {
        name: "description",
        content:
          "Selected projects from VozLook Studios — branding, product, web and creative work for ambitious teams.",
      },
      { property: "og:title", content: "Portfolio — VozLook Studios" },
      {
        property: "og:description",
        content: "A look at the work we're proud of, and the brands we've built it for.",
      },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-20">
        <AuroraBackground />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <p className="font-display text-xs uppercase tracking-[0.32em] text-white/45">
            Selected Work
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1] tracking-tight text-white">
            Recent projects, <span className="text-gradient">shipped with care.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/60">
            A curated view of brands, products and experiences we've crafted recently.
            Each project is approached as a long-term partnership.
          </p>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
