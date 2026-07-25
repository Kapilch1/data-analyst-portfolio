"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, BarChart3 } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import TiltCard from "@/components/ui/TiltCard";
import { PROJECTS, type Project } from "@/lib/data";

const CATEGORIES: Array<Project["category"] | "All"> = [
  "All",
  "Dashboards",
  "Automation",
  "Machine Learning",
];

export default function Projects() {
  const [filter, setFilter] = useState<Project["category"] | "All">("All");

  const filtered = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="section-container">
        <FadeIn>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal-violet">
            Projects
          </span>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            Dashboards and automations, shipped.
          </h2>
        </FadeIn>

        <FadeIn delay={0.15} className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 font-body text-sm transition-all duration-300 ${
                filter === cat
                  ? "bg-signal-gradient text-white shadow-glow"
                  : "glass text-muted hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </FadeIn>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                layout
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1.5 backdrop-blur-xl transition-shadow duration-500 hover:shadow-glow">
                  <div
                    className={`flex h-40 items-center justify-center rounded-xl bg-gradient-to-br ${project.accent} opacity-90`}
                  >
                    <BarChart3 size={36} className="text-white/90" />
                  </div>
                  <div className="p-5">
                    <span className="font-mono text-[11px] uppercase tracking-wide text-signal-cyan">
                      {project.category}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-medium text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-[11px] text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-full glass px-4 py-2 font-body text-xs text-white transition-colors hover:text-signal-blue"
                      >
                        <Github size={14} />
                        Code
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-full bg-signal-gradient px-4 py-2 font-body text-xs text-white shadow-glow"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
