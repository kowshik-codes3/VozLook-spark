import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight, Check, Loader2 } from "lucide-react";
import { AuroraBackground } from "../components/AuroraBackground";
import { MagneticButton } from "../components/MagneticButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Start a Project — VozLook Studios" },
      {
        name: "description",
        content:
          "Tell us about your project. We typically respond within one business day and book new work for the following quarter.",
      },
      { property: "og:title", content: "Start a Project — VozLook Studios" },
      {
        property: "og:description",
        content: "Share your idea — we'll come back with a plan.",
      },
    ],
  }),
  component: ContactPage,
});

const budgets = ["< $5k", "$5k — $15k", "$15k — $40k", "$40k+"];
const interests = [
  "Web",
  "App",
  "Brand",
  "UI/UX",
  "Photography",
  "Video",
  "Marketing",
];

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("");

  const toggle = (s: string) =>
    setSelected((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const body = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      company: formData.get("company") as string,
      site: formData.get("site") as string,
      message: formData.get("message") as string,
      services: selected,
      budget,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      setSent(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-12">
        <AuroraBackground />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <p className="font-display text-xs uppercase tracking-[0.32em] text-white/45">
            Start a Project
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1] tracking-tight text-white">
            Let's build something <span className="text-gradient">together.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/60">
            Tell us a little about you, your brand and what you're hoping to ship.
            We typically reply within one business day.
          </p>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={onSubmit}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0c] p-8 md:p-12"
          >
            <div className="pointer-events-none absolute -top-32 -right-32 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(123,47,247,0.25),transparent_60%)] blur-3xl" />

            {sent ? (
              <div className="relative grid place-items-center py-20 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-[linear-gradient(135deg,#7b2ff7,#00d9ff)] shadow-glow">
                  <Check className="h-7 w-7 text-white" strokeWidth={3} />
                </span>
                <h2 className="mt-6 font-display text-3xl font-semibold text-white">
                  Thanks — we got it.
                </h2>
                <p className="mt-3 max-w-md text-white/60">
                  A member of the studio will reach out within one business day to
                  set up an intro call.
                </p>
              </div>
            ) : (
              <div className="relative grid gap-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <Field label="Your name" name="name" placeholder="Jane Doe" required />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="you@brand.com"
                    required
                  />
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  <Field label="Company / Brand" name="company" placeholder="Studio Co." />
                  <Field label="Website (optional)" name="site" placeholder="brand.com" />
                </div>

                <div>
                  <label className="mb-3 block font-display text-xs uppercase tracking-[0.22em] text-white/45">
                    I'm interested in
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((i) => {
                      const active = selected.includes(i);
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => toggle(i)}
                          className={`rounded-full border px-4 py-2 text-sm transition ${
                            active
                              ? "border-transparent bg-[linear-gradient(135deg,#7b2ff7,#00d9ff)] text-white"
                              : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {i}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="mb-3 block font-display text-xs uppercase tracking-[0.22em] text-white/45">
                    Estimated budget
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => {
                      const active = budget === b;
                      return (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          className={`rounded-full border px-4 py-2 text-sm transition ${
                            active
                              ? "border-white/40 bg-white/[0.08] text-white"
                              : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {b}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block font-display text-xs uppercase tracking-[0.22em] text-white/45">
                    Tell us about your project
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Goals, timeline, anything that helps us understand the work…"
                    className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-white/30"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2">
                  {error && (
                    <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-3 text-sm text-red-400">
                      {error}
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs text-white/40">
                      By submitting, you agree to be contacted about your inquiry.
                    </p>
                    <MagneticButton type="submit" variant="primary" disabled={loading}>
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                        </>
                      ) : (
                        <>
                          Send Inquiry <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </MagneticButton>
                  </div>
                </div>
              </div>
            )}
          </motion.form>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid content-start gap-4"
          >
            <InfoCard
              Icon={Mail}
              label="Email"
              value="hello@vozlookstudios.com"
              href="mailto:hello@vozlookstudios.com"
            />
            <InfoCard
              Icon={Phone}
              label="Phone"
              value="+1 (000) 000 — 0000"
              href="tel:+10000000000"
            />
            <InfoCard
              Icon={MapPin}
              label="Studio"
              value="Working worldwide · Remote-first"
            />

            <div className="mt-2 rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(123,47,247,0.16),rgba(0,217,255,0.04))] p-8">
              <p className="font-display text-xs uppercase tracking-[0.22em] text-white/55">
                Response time
              </p>
              <p className="mt-3 font-display text-2xl font-semibold text-white">
                Within one business day.
              </p>
              <p className="mt-3 text-sm text-white/60">
                We're a small team and we read every message ourselves —
                no chatbots, no funnels.
              </p>
            </div>
          </motion.aside>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block font-display text-xs uppercase tracking-[0.22em] text-white/45"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-3.5 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-white/30"
      />
    </div>
  );
}

function InfoCard({
  Icon,
  label,
  value,
  href,
}: {
  Icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const Inner = (
    <div className="flex items-center gap-4">
      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-white">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="font-display text-xs uppercase tracking-[0.22em] text-white/40">
          {label}
        </p>
        <p className="mt-1 text-base text-white">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a
      href={href}
      className="block rounded-3xl border border-white/10 bg-[#0c0c0c] p-6 transition hover:border-white/30"
    >
      {Inner}
    </a>
  ) : (
    <div className="rounded-3xl border border-white/10 bg-[#0c0c0c] p-6">
      {Inner}
    </div>
  );
}
