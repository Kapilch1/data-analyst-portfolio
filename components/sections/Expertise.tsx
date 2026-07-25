"use client";

import FadeIn from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import GlassCard from "@/components/ui/GlassCard";
import { EXPERTISE } from "@/lib/data";

export default function Expertise() {
  return (
    <section id="expertise" className="relative py-28 md:py-36">
      <div className="section-container">
        <FadeIn>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal-violet">
            Expertise
          </span>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            The full stack of a modern data analyst.
          </h2>
        </FadeIn>

        <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <GlassCard className="group h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 text-signal-blue transition-colors duration-300 group-hover:text-signal-cyan">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </GlassCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
