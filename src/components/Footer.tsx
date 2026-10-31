import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Linkedin, Github, Mail, Phone, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

const services = [
  "Web Development",
  "App Development",
  "Brand Identity",
  "Graphic Design",
  "Photography",
  "Video Editing",
  "UI/UX Design",
  "Digital Marketing",
];

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-white/[0.06] bg-[#070707]">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(123,47,247,0.18),transparent_60%)] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pb-12 pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              A premium digital creative studio crafting brands, products, and
              experiences for ambitious teams across the world.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Github, label: "GitHub" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.2em] text-white/40">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-white/70 transition hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.2em] text-white/40">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-white/70 transition hover:text-white"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.2em] text-white/40">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-white/40" />
                <a href="mailto:hello@vozlookstudios.com" className="hover:text-white">
                  hello@vozlookstudios.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-white/40" />
                <span>+1 (000) 000 — 0000</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm text-white transition hover:border-white/40"
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} VozLook Studios. All rights reserved.</p>
          <p className="tracking-[0.2em]">CRAFTED WITH CARE · DESIGNED TO LAST</p>
        </div>
      </div>
    </footer>
  );
}
