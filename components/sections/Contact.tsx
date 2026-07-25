"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Send, Loader2, CheckCircle2, XCircle } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import GlassCard from "@/components/ui/GlassCard";
import { sendContactEmail, type ContactFormData } from "@/lib/emailjs";
import { SITE } from "@/lib/constants";

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [formState, setFormState] = useState<FormState>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setFormState("loading");
    try {
      await sendContactEmail(data);
      setFormState("success");
      reset();
    } catch (err) {
      console.error(err);
      setFormState("error");
    } finally {
      setTimeout(() => setFormState("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="section-container">
        <FadeIn>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal-blue">
            Contact
          </span>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            Have a dataset that needs a story?
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <FadeIn direction="right" className="space-y-5">
            <GlassCard glow={false} className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 text-signal-blue">
                <Mail size={18} />
              </div>
              <div>
                <p className="font-body text-xs text-muted">Email</p>
                <p className="font-body text-sm text-white">{SITE.email}</p>
              </div>
            </GlassCard>
            <GlassCard glow={false} className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 text-signal-violet">
                <Phone size={18} />
              </div>
              <div>
                <p className="font-body text-xs text-muted">Phone</p>
                <p className="font-body text-sm text-white">{SITE.phone}</p>
              </div>
            </GlassCard>
            <GlassCard glow={false} className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 text-signal-cyan">
                <Linkedin size={18} />
              </div>
              <div>
                <p className="font-body text-xs text-muted">LinkedIn</p>
                <a
                  href={SITE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-white hover:text-signal-blue"
                >
                  Connect with me
                </a>
              </div>
            </GlassCard>
            <GlassCard glow={false} className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 text-white">
                <Github size={18} />
              </div>
              <div>
                <p className="font-body text-xs text-muted">GitHub</p>
                <a
                  href={SITE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-white hover:text-signal-blue"
                >
                  View my repositories
                </a>
              </div>
            </GlassCard>

            <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
              <iframe
                title="Location map"
                src={SITE.mapEmbedUrl}
                width="100%"
                height="180"
                style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(0.85)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <GlassCard glow={false} className="p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-body text-xs text-muted">Name</label>
                    <input
                      {...register("name", { required: true })}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-body text-sm text-white outline-none transition-colors focus:border-signal-blue"
                      placeholder="Jane Doe"
                    />
                    {errors.name && (
                      <p className="mt-1 font-body text-xs text-red-400">Name is required</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1.5 block font-body text-xs text-muted">Email</label>
                    <input
                      type="email"
                      {...register("email", { required: true })}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-body text-sm text-white outline-none transition-colors focus:border-signal-blue"
                      placeholder="jane@company.com"
                    />
                    {errors.email && (
                      <p className="mt-1 font-body text-xs text-red-400">Email is required</p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block font-body text-xs text-muted">Subject</label>
                  <input
                    {...register("subject", { required: true })}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-body text-sm text-white outline-none transition-colors focus:border-signal-blue"
                    placeholder="Dashboard project inquiry"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-body text-xs text-muted">Message</label>
                  <textarea
                    rows={5}
                    {...register("message", { required: true })}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-body text-sm text-white outline-none transition-colors focus:border-signal-blue"
                    placeholder="Tell me about your data..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={formState === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-signal-gradient px-6 py-3.5 font-body text-sm font-medium text-white shadow-glow disabled:opacity-70"
                >
                  {formState === "loading" && <Loader2 size={16} className="animate-spin" />}
                  {formState === "success" && <CheckCircle2 size={16} />}
                  {formState === "error" && <XCircle size={16} />}
                  {formState === "idle" && <Send size={16} />}
                  {formState === "loading" && "Sending..."}
                  {formState === "success" && "Message sent!"}
                  {formState === "error" && "Something went wrong"}
                  {formState === "idle" && "Send Message"}
                </motion.button>
              </form>
            </GlassCard>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
