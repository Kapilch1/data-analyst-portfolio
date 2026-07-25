"use client";

import { Award, ExternalLink } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import GlassCard from "@/components/ui/GlassCard";
import { CERTIFICATIONS } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28 md:py-36">
      <div className="section-container">
        <FadeIn>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal-cyan">
            Certifications
          </span>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            Credentials backing the craft.
          </h2>
        </FadeIn>

        <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <StaggerItem key={cert.title}>
              <GlassCard className="group h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 text-signal-violet">
                  <Award size={22} />
                </div>
                <h3 className="mt-4 font-display text-base font-medium leading-snug text-white">
                  {cert.title}
                </h3>
                <div className="mt-2 flex items-center justify-between">
                  <p className="font-body text-sm text-muted">
                    {cert.issuer} · {cert.date}
                  </p>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-signal-blue"
                    aria-label={`View credential for ${cert.title}`}
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
