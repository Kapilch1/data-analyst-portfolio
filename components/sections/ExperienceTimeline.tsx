"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import FadeIn from "@/components/animations/FadeIn";
import GlassCard from "@/components/ui/GlassCard";
import { TIMELINE } from "@/lib/data";

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.4"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="section-container">
        <FadeIn>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal-blue">
            Experience
          </span>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            A track record of shipped dashboards.
          </h2>
        </FadeIn>

        <div ref={containerRef} className="relative mt-16">
          <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            style={{ scaleY }}
            className="absolute left-4 top-0 h-full w-px origin-top bg-signal-gradient md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12">
            {TIMELINE.map((item, i) => (
              <div
                key={item.role}
                className={`relative flex flex-col gap-6 pl-12 md:flex-row md:pl-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full bg-signal-cyan shadow-glow md:left-1/2 md:-translate-x-1/2" />

                <div className="md:w-1/2" />

                <FadeIn
                  direction={i % 2 === 0 ? "right" : "left"}
                  className="md:w-1/2"
                >
                  <GlassCard className={i % 2 === 0 ? "md:mr-8" : "md:ml-8"}>
                    <span className="font-mono text-xs uppercase tracking-wide text-signal-cyan">
                      {item.period}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-medium text-white">
                      {item.role}
                    </h3>
                    <p className="font-body text-sm text-signal-blue">{item.company}</p>
                    <p className="mt-3 font-body text-sm text-muted">{item.description}</p>
                    <ul className="mt-3 space-y-1.5">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex gap-2 font-body text-sm text-muted">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-violet" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </FadeIn>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
