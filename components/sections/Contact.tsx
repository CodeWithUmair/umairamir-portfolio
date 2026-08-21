// components/sections/Contact.tsx
"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import {
  Mail, Github, Linkedin, Twitter, ArrowUpRight,
  Briefcase, Send, Loader2,
} from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { NotifyError, NotifySuccess } from "@/components/shared/Toaster";

const socials = [
  { label: "Email", value: "codewithumair867@gmail.com", href: "mailto:codewithumair867@gmail.com", icon: Mail },
  { label: "GitHub", value: "github.com/CodeWithUmair", href: "https://github.com/CodeWithUmair", icon: Github },
  { label: "LinkedIn", value: "linkedin.com/in/umair-amir", href: "https://www.linkedin.com/in/umair-amir/", icon: Linkedin },
  { label: "Twitter / X", value: "@Umair__Amir", href: "https://x.com/Umair__Amir", icon: Twitter },
  { label: "Upwork", value: "Hire me on Upwork", href: "https://www.upwork.com/freelancers/~01388f266c44797260?viewMode=1", icon: Briefcase },
];

const needOptions = [
  { label: "AI agents", value: "AI agents" },
  { label: "RAG pipeline", value: "RAG pipeline" },
  { label: "RWA / Web3", value: "RWA / Web3" },
  { label: "Full stack app", value: "Full stack app" },
  { label: "Full time role", value: "Full time role" },
];

const budgetOptions = [
  { label: "Under $2k", value: "Under $2k" },
  { label: "$2k to $5k", value: "$2k to $5k" },
  { label: "$5k to $15k", value: "$5k to $15k" },
  { label: "$15k plus", value: "$15k plus" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", budget: "", message: "" });
  const [loading, setLoading] = useState(false);

  const set = (k: "name" | "email" | "message") =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setForm({ name: "", email: "", subject: "", budget: "", message: "" });
      NotifySuccess("Message sent! I'll get back to you within 24 hours.");
    } catch (err: unknown) {
      NotifyError(err instanceof Error ? err.message : "Please try again or email me directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-pad bg-surface border-t-2 border-foreground">
      <div className="wrap">
        <AnimatedSection className="max-w-2xl mb-13">
          <p className="section-label mb-4">Contact</p>
          <h2 className="text-[clamp(38px,4.2vw,60px)] leading-[1.02] tracking-[-0.03em]">
            Tell me the problem. I will tell you how I would build it.
          </h2>
          <p className="mt-5 text-lg text-foreground/78 leading-relaxed">
            Hiring for a role or scoping a build, either way you get a
            straight answer within 24 hours. No sales call needed first.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-8 lg:gap-16 items-start">
          {/* ── Form ── */}
          <AnimatedSection delay={0.08}>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 border-2 border-foreground bg-card p-9 shadow-brutal"
              style={{ borderRadius: "var(--radius-lg)" }}
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="field">
                  <label>Name</label>
                  <input className="input" type="text" placeholder="Your name" value={form.name} onChange={set("name")} required />
                </div>
                <div className="field">
                  <label>Email</label>
                  <input className="input" type="email" placeholder="you@company.com" value={form.email} onChange={set("email")} required />
                </div>
              </div>

              <div className="field">
                <label>What do you need?</label>
                <SegmentedControl
                  name="need"
                  options={needOptions}
                  value={form.subject}
                  onChange={(v) => setForm((f) => ({ ...f, subject: v }))}
                />
              </div>

              <div className="field">
                <label>Budget</label>
                <SegmentedControl
                  name="budget"
                  options={budgetOptions}
                  value={form.budget}
                  onChange={(v) => setForm((f) => ({ ...f, budget: v }))}
                />
              </div>

              <div className="field">
                <label>The problem</label>
                <textarea
                  className="input"
                  placeholder="What are you trying to build, and what is in the way?"
                  style={{ minHeight: 130 }}
                  value={form.message}
                  onChange={set("message")}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary btn-block text-[16.5px]"
                style={{ padding: "15px 30px" }}
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {loading ? "Sending…" : "Send it over"}
              </button>
            </form>
          </AnimatedSection>

          {/* ── Social links + availability ── */}
          <AnimatedSection delay={0.14} className="flex flex-col gap-3.5">
            {socials.map((s) => {
              const isUpwork = s.label === "Upwork";
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between gap-4 border-2 border-foreground p-5 transition-all duration-150 hover:translate-x-0.75 hover:translate-y-0.75 ${isUpwork ? "bg-accent text-accent-foreground shadow-brutal hover:shadow-brutal-sm" : "bg-card text-foreground shadow-brutal-sm hover:shadow-none"
                    }`}
                  style={{ borderRadius: "var(--radius-md)" }}
                >
                  <span className="min-w-0">
                    <span className={`block text-xs uppercase tracking-wide font-mono ${isUpwork ? "opacity-80" : "text-foreground/55"}`}>
                      {s.label}
                    </span>
                    <span className="block font-heading text-[17px] font-bold mt-1 truncate">{s.value}</span>
                  </span>
                  <ArrowUpRight size={19} className={isUpwork ? "shrink-0" : "shrink-0 text-accent"} />
                </a>
              );
            })}

            <div className="flex items-center gap-2.5 px-6 py-4 text-[14.5px] text-foreground/62">
              <span className="w-2.25 h-2.25 rounded-full bg-accent animate-pulse" />
              Replying within 24 hours, Karachi time
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
