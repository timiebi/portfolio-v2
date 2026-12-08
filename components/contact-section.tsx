"use client";

import { FadeIn, RevealLines } from "@/components/fade-in";
import { BlobArt } from "@/components/blob-art";
import { ArrowRight, ArrowUpRight, CheckIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { site } from "@/lib/site";
import { Magnetic } from "@/components/motion";
import { FormEvent, useState } from "react";

type ContactSectionProps = {
  kicker?: string;
  title?: string;
  description?: string;
};

const labelCls = "text-[0.8125rem] font-semibold tracking-[-0.005em] text-muted";
const pillAccent =
  "group relative inline-flex h-12 min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-full px-6 text-[0.9375rem] font-semibold tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow] duration-500 ease-out-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight bg-highlight text-white hover:bg-highlight-ink";

/* Soft pill-bar inputs */
const field =
  "mt-2 w-full rounded-full border-0 bg-surface-elevated px-6 py-4 text-[1.0625rem] font-medium text-foreground shadow-soft ring-1 ring-foreground/5 placeholder:font-normal placeholder:text-muted/60 outline-hidden transition-[box-shadow] duration-300 hover:ring-foreground/15 focus:ring-2 focus:ring-highlight";

const socials = [
  { label: "GitHub", href: site.social.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
  { label: "Resume", href: site.cv, Icon: FileIcon },
] as const;

export function ContactSection({
  kicker = "Contact",
  title = "Say what you need.",
  description = "Brief context beats a polished pitch. I read everything.",
}: ContactSectionProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError("Please fill out all fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to send message.");
      setIsSent(true);
      setFormData({ name: "", email: "", message: "" });
    } catch {
      // Keep the draft and offer the visitor's mail client instead of claiming it was sent
      setError("send-failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-w-0" aria-labelledby="contact-heading">
      <header className="mb-14 grid min-w-0 items-center gap-10 sm:mb-20 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          {kicker ? (
            <FadeIn y={8}>
              <p className="mb-5 flex items-center gap-2 text-[0.8125rem] font-medium text-highlight-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden />
                {kicker}
              </p>
            </FadeIn>
          ) : null}
          <h1
            id="contact-heading"
            className="min-w-0 font-display text-[clamp(3rem,8.5vw,7rem)] font-black leading-[0.9] tracking-[-0.06em] text-foreground"
          >
            <RevealLines lines={[title]} animateOnMount />
          </h1>
          <FadeIn delay={0.25}>
            <p className="mt-6 max-w-md text-pretty text-[1.0625rem] leading-[1.6] text-muted">
              {description || "A project, a role, or just a hello — tell me a little and I'll take it from there."}
            </p>
          </FadeIn>
        </div>
        <FadeIn delay={0.1} className="mx-auto hidden w-full max-w-[22rem] sm:block lg:col-span-5 lg:max-w-[24rem] lg:justify-self-end">
          <BlobArt flip />
        </FadeIn>
      </header>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          {isSent ? (
            <FadeIn>
              <div className="relative overflow-hidden rounded-[32px] bg-ink p-8 text-paper sm:p-12">
                <span className="absolute -right-16 -top-16 aspect-square w-64 rounded-full bg-highlight" aria-hidden />
                <span className="absolute bottom-10 right-24 aspect-square w-16 rounded-full bg-orange" aria-hidden />
                <div className="relative">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-paper text-ink">
                    <CheckIcon size={24} />
                  </span>
                  <p className="mt-8 font-display text-[clamp(2.2rem,5vw,3.5rem)] font-extrabold leading-[1] tracking-[-0.04em]">
                    Message sent<span className="text-highlight">.</span>
                  </p>
                  <p className="mt-4 max-w-sm text-[0.9375rem] leading-[1.6] text-paper/70">
                    Thank you for reaching out. I read every message and will get back to you as soon as there is a fit.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSent(false)}
                    className="mt-8 inline-flex h-12 items-center rounded-full border border-paper/30 px-6 text-[0.9375rem] font-semibold text-paper transition-colors hover:bg-paper hover:text-ink"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            </FadeIn>
          ) : (
            <FadeIn delay={0.05}>
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {error ? (
                  <div
                    role="alert"
                    className="rounded-2xl border border-highlight/40 bg-highlight/10 px-4 py-3 text-sm font-medium text-highlight-ink"
                  >
                    {error === "send-failed" ? (
                      <>
                        Your message couldn&apos;t be sent right now.{" "}
                        <a
                          href={`mailto:${site.email}?subject=${encodeURIComponent(`Portfolio Message from ${formData.name}`)}&body=${encodeURIComponent(
                            `From: ${formData.name} <${formData.email}>\n\nMessage:\n${formData.message}`,
                          )}`}
                          className="underline underline-offset-2"
                        >
                          Send it from your email app instead
                        </a>
                        .
                      </>
                    ) : (
                      error
                    )}
                  </div>
                ) : null}

                <div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
                  <div className="group">
                    <label htmlFor="name" className={`${labelCls} block transition-colors group-focus-within:text-highlight-ink`}>
                      Your name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={field}
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="email" className={`${labelCls} block transition-colors group-focus-within:text-highlight-ink`}>
                      Email address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={field}
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="group">
                  <label htmlFor="message" className={`${labelCls} block transition-colors group-focus-within:text-highlight-ink`}>
                    How can I help?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    maxLength={5000}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`${field} resize-none rounded-[28px] leading-[1.4]`}
                    placeholder="Tell me about your project, team, or opportunity…"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[0.875rem] text-muted">I read every message.</p>
                  <Magnetic>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`${pillAccent} h-14 px-8 disabled:translate-y-0 disabled:opacity-60`}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />
                        <span>Sending…</span>
                      </>
                    ) : (
                      <>
                        <span>Send message</span>
                        <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                  </Magnetic>
                </div>
              </form>
            </FadeIn>
          )}
        </div>

        <aside className="min-w-0 lg:col-span-5 lg:pl-8">
          <FadeIn delay={0.1}>
            <p className="text-[0.9375rem] font-semibold text-foreground">Prefer email?</p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-4 flex min-h-16 items-center gap-3 rounded-full bg-foreground p-1.5 pr-5 text-background transition-colors duration-500 hover:bg-highlight hover:text-white"
            >
              <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-background/10">
                <MailIcon size={18} />
              </span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-orange" aria-hidden />
              <span className="min-w-0 flex-1 truncate text-[0.9375rem] font-semibold tracking-[-0.015em]">{site.email}</span>
              <ArrowUpRight size={16} className="shrink-0 transition-transform duration-500 ease-out-soft group-hover:rotate-45" />
            </a>
          </FadeIn>

          <FadeIn delay={0.16} className="mt-10">
            <p className="text-[0.9375rem] font-semibold text-foreground">Find me elsewhere</p>
            <ul className="mt-4 space-y-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-16 items-center gap-4 rounded-full bg-surface-elevated p-1.5 pr-5 text-foreground ring-1 ring-foreground/10 transition-shadow duration-500 hover:ring-highlight/60"
                  >
                    <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-background text-foreground transition-colors duration-500 group-hover:bg-highlight group-hover:text-white">
                      <Icon size={18} />
                    </span>
                    <span className="text-[1rem] font-semibold tracking-[-0.02em]">{label}</span>
                    {/* Wire with two nodes — turns red on hover */}
                    <span className="relative mx-1 h-px flex-1 bg-foreground/25 transition-colors duration-500 group-hover:bg-highlight" aria-hidden>
                      <span className="absolute -top-[3px] left-0 h-[7px] w-[7px] rounded-full bg-foreground transition-colors duration-500 group-hover:bg-highlight" />
                      <span className="absolute -top-[3px] right-0 h-[7px] w-[7px] rounded-full bg-foreground transition-colors duration-500 group-hover:bg-highlight" />
                    </span>
                    <ArrowUpRight size={16} className="shrink-0 transition-transform duration-500 ease-out-soft group-hover:rotate-45" />
                  </a>
                </li>
              ))}
            </ul>
          </FadeIn>
        </aside>
      </div>
    </section>
  );
}
