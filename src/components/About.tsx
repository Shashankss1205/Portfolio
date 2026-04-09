"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { personalInfo, stats, education } from "@/lib/data";

function StatCard({ stat, index }: { stat: { label: string; value: string }; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center p-6 rounded-2xl bg-card border border-card-border card-hover"
    >
      <div className="text-3xl sm:text-4xl font-bold gradient-text">{stat.value}</div>
      <div className="mt-2 text-sm text-muted">{stat.label}</div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-accent mb-3">
            About Me
          </h2>
          <h3 className="text-3xl sm:text-5xl font-bold mb-8">
            Turning research into{" "}
            <span className="gradient-text">real-world impact</span>
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 space-y-6"
          >
            <p className="text-lg text-muted leading-relaxed">
              {personalInfo.bio}
            </p>
            <p className="text-muted leading-relaxed">
              I&apos;ve worked across American Express, Google Summer of Code, Linux Foundation, 
              Summer of Bitcoin, Code for GovTech, and Blue Yonder — spanning NLP, Computer Vision, 
              RAG systems, and data science. I also built{" "}
              <a
                href="https://github.com/CodeGraphContext/CodeGraphContext"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                CodeGraphContext
              </a>
              , an open-source tool with 3K+ stars that indexes code into knowledge graphs for AI assistants.
            </p>

            {/* Education */}
            <div className="mt-8 pt-8 border-t border-white/5">
              <h4 className="text-sm font-mono tracking-widest uppercase text-muted mb-4">
                Education
              </h4>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                  >
                    <div>
                      <span className="text-foreground font-medium">{edu.degree}</span>
                      <span className="text-muted"> — {edu.institution}</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted shrink-0">
                      <span className="text-accent font-mono">{edu.cgpa}</span>
                      <span className="text-muted/50">{edu.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
