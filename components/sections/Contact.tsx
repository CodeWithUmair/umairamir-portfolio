// components/sections/Contact.tsx
"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import {
  Mail, Github, Linkedin, Twitter, ArrowUpRight,
  Briefcase, Send, Loader2, MessageCircle,
} from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Mascot } from "@/components/shared/Mascot";
import { NotifyError, NotifySuccess } from "@/components/shared/Toaster";

const WHATSAPP_NUMBER = "923168946190";

const socials = [
  { label: "WhatsApp", value: "+92 316 8946190", href: `https://wa.me/${WHATSAPP_NUMBER}`, icon: MessageCircle, highlight: true },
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

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);
  const [cheer, setCheer] = useState(false);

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
      setForm({ name: "", email: "", subject: "", message: "" });
      NotifySuccess("Message sent! I'll get back to you within 24 hours.");
      setCheer(true);
      setTimeout(() => setCheer(false), 2600);
    } catch (err: unknown) {
      NotifyError(err instanceof Error ? err.message : "Please try again or email me directly.");
    } finally {
      setLoading(false);
    }
  };

  const wa = socials[0];
  const others = socials.slice(2);

  return (
    <section id="contact" className="bg-foreground text-background">
      <div className="wrap" style={{ paddingBlock: "clamp(56px,9vw,120px)" }}>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
          <AnimatedSection>
            <h2 className="m-0 text-[clamp(44px,8vw,96px)] leading-[0.96] tracking-[-0.04em] text-background">Got something stuck?</h2>
            <p className="mt-7 max-w-[44ch] text-[20px] leading-[1.5] text-background/80">
              Send me a message, or a voice note on WhatsApp. I&apos;ll tell you straight whether I can help, usually within a day.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a href={socials[1].href} className="btn btn-primary text-[16px]" style={{ padding: "15px 28px", borderColor: "var(--color-accent)", boxShadow: "none" }}>
                Email me
              </a>
              <a
                href={wa.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn text-[16px] text-background"
                style={{ padding: "15px 28px", borderColor: "color-mix(in srgb, var(--color-background) 55%, transparent)" }}
              >
                WhatsApp
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[13px] font-semibold uppercase tracking-[0.08em]">
              {others.map((o) => (
                <a key={o.label} href={o.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 text-background hover:text-accent">
                  {o.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="relative lg:mt-24">
            <div className="pointer-events-none absolute bottom-full right-8 hidden w-[130px] lg:block">
              <Mascot className="block h-auto w-full" onDark mood={cheer ? "cheer" : "idle"} gaze={focused ? { x: -0.7, y: 0.9 } : null} />
            </div>
            <form
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 border-2 border-background bg-background p-5 sm:p-8 text-foreground"
              style={{ borderRadius: "var(--radius-lg)", boxShadow: "6px 6px 0 0 var(--color-accent)" }}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                <SegmentedControl name="need" options={needOptions} value={form.subject} onChange={(v) => setForm((f) => ({ ...f, subject: v }))} />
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
              <button type="submit" disabled={loading} className="btn btn-primary btn-block text-[16.5px]" style={{ padding: "15px 30px" }}>
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {loading ? "Sending…" : "Send it over"}
              </button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
