"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Mail, Github, Linkedin, Twitter, ArrowUpRight,
  Briefcase, Send,
} from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { NotifyError, NotifySuccess } from "../shared/Toaster";

const socials = [
  { label: "Email", value: "codewithumair867@gmail.com", href: "mailto:codewithumair867@gmail.com", icon: Mail },
  { label: "GitHub", value: "github.com/CodeWithUmair", href: "https://github.com/CodeWithUmair", icon: Github },
  { label: "LinkedIn", value: "linkedin.com/in/umair-amir", href: "https://www.linkedin.com/in/umair-amir/", icon: Linkedin },
  { label: "Twitter / X", value: "@Umair__Amir", href: "https://x.com/Umair__Amir", icon: Twitter },
  { label: "Upwork", value: "Hire me on Upwork", href: "https://www.upwork.com/freelancers/~01388f266c44797260?viewMode=1", icon: Briefcase },
];

const budgets = ["< $500", "$500–$2k", "$2k–$5k", "$5k–$15k", "$15k+", "Let's discuss"];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", budget: "", message: "" });
  const [loading, setLoading] = useState(false);

  const set = (k: keyof typeof form) =>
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

  const inputBase: React.CSSProperties = {
    width: "100%",
    background: "var(--color-card)",
    border: "1px solid var(--color-border)",
    borderRadius: "12px",
    padding: "13px 16px",
    fontSize: "0.9rem",
    color: "var(--color-foreground)",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    (e.target.style.borderColor = "var(--color-border-strong)");
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    (e.target.style.borderColor = "var(--color-border)");

  const labelStyle: React.CSSProperties = {
    fontSize: "0.72rem",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "var(--color-muted-foreground)",
    display: "block",
    marginBottom: "8px",
  };

  return (
    <section id="contact" className="section-pad border-t" style={{ borderColor: "var(--color-border)" }}>
      <div className="wrap">
        {/* Header */}
        <div className="mb-14">
          <AnimatedSection>
            <p className="section-label mb-3">Contact</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight" style={{ color: "var(--color-foreground)" }}>
              Got a project? Let&apos;s get it built.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <p className="mt-4 max-w-xl leading-relaxed" style={{ color: "var(--color-muted-foreground)" }}>
              Fill in the form and I&apos;ll get back to you within 24 hours. Or reach out
              directly via any of the channels on the right.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* ── LEFT: Form ── */}
          <div className="lg:col-span-7">
            <AnimatedSection>
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label style={labelStyle}>Name *</label>
                    <input type="text" placeholder="Your name" value={form.name} onChange={set("name")} onFocus={onFocus} onBlur={onBlur} required style={inputBase} />
                  </div>
                  <div>
                    <label style={labelStyle}>Email *</label>
                    <input type="email" placeholder="you@company.com" value={form.email} onChange={set("email")} onFocus={onFocus} onBlur={onBlur} required style={inputBase} />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label style={labelStyle}>Subject</label>
                  <input type="text" placeholder="What's this about?" value={form.subject} onChange={set("subject")} onFocus={onFocus} onBlur={onBlur} style={inputBase} />
                </div>

                {/* Budget pills */}
                <div>
                  <label style={labelStyle}>Budget (optional)</label>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, budget: f.budget === b ? "" : b }))}
                        className="px-4 py-2 rounded-full text-sm transition-all duration-200"
                        style={{
                          border: "1px solid",
                          borderColor: form.budget === b ? "var(--color-accent)" : "var(--color-border)",
                          background: form.budget === b ? "var(--color-accent)" : "transparent",
                          color: form.budget === b ? "var(--color-accent-foreground)" : "var(--color-muted-foreground)",
                          fontWeight: form.budget === b ? 600 : 400,
                        }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label style={labelStyle}>Message *</label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project — what you're building, what you need, and when you want to start."
                    value={form.message}
                    onChange={set("message")}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    required
                    style={{ ...inputBase, resize: "vertical", minHeight: "130px", lineHeight: "1.6" }}
                  />
                </div>

                {/* Submit */}
                <Button type="submit" size="lg" loading={loading} className="w-full rounded-full font-semibold">
                  {!loading && <Send size={17} />}
                  {loading ? "Sending…" : "Send Message"}
                </Button>
              </form>
            </AnimatedSection>
          </div>

          {/* ── RIGHT: Social cards ── */}
          <div className="lg:col-span-5">
            <div className="space-y-2.5">
              {socials.map((s, i) => {
                const Icon = s.icon;
                return (
                  <AnimatedSection key={s.label} delay={i * 0.07} direction="right">
                    <a
                      href={s.href}
                      target={s.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 p-4 rounded-xl border transition-all duration-200"
                      style={{ background: "var(--color-card)", borderColor: "var(--color-border)" }}
                      onMouseEnter={e => { e.currentTarget.style.background = "var(--color-card-hover)"; e.currentTarget.style.borderColor = "var(--color-border-strong)"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "var(--color-card)"; e.currentTarget.style.borderColor = "var(--color-border)"; }}
                    >
                      <div className="w-9 h-9 rounded-full border flex items-center justify-center shrink-0"
                        style={{ borderColor: "var(--color-border)", color: "var(--color-muted-foreground)" }}>
                        <Icon size={15} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs mb-0.5" style={{ color: "var(--color-muted-foreground)" }}>{s.label}</p>
                        <p className="text-sm font-medium truncate" style={{ color: "var(--color-foreground)" }}>{s.value}</p>
                      </div>
                      <ArrowUpRight size={14}
                        className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        style={{ color: "var(--color-muted-foreground)" }}
                      />
                    </a>
                  </AnimatedSection>
                );
              })}

              {/* Availability */}
              <AnimatedSection delay={0.42}>
                <div className="mt-4 flex items-center gap-3 px-4 py-3 rounded-xl border"
                  style={{ borderColor: "var(--color-border)", background: "var(--color-card)" }}>
                  <span className="w-2 h-2 rounded-full animate-pulse shrink-0" style={{ background: "var(--color-accent)" }} />
                  <p className="text-sm" style={{ color: "var(--color-muted-foreground)" }}>
                    Currently available for new projects
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}