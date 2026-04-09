"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  achievements,
  openSource,
  publications,
  responsibilities,
} from "@/lib/data";
import { FiAward, FiBookOpen, FiExternalLink, FiGitBranch, FiUsers } from "react-icons/fi";

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="py-32 relative">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-accent mb-3">
            More
          </h2>
          <h3 className="text-3xl sm:text-5xl font-bold mb-12">
            Beyond the <span className="gradient-text">code</span>
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Open Source */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl bg-card border border-card-border p-8 card-hover"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-accent/10">
                <FiGitBranch className="text-accent" size={18} />
              </div>
              <h4 className="text-lg font-semibold">Open Source</h4>
            </div>
            <div className="space-y-4">
              {openSource.map((item) => (
                <a
                  key={item.title}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-foreground font-medium group-hover:text-accent transition-colors">
                        {item.title}
                      </div>
                      <div className="text-sm text-muted">{item.description}</div>
                      <div className="text-xs text-accent/60 mt-1">{item.role}</div>
                    </div>
                    <FiExternalLink
                      size={14}
                      className="text-muted/30 group-hover:text-accent transition-colors mt-1 shrink-0"
                    />
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Publications & Responsibilities */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl bg-card border border-card-border p-8 card-hover"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-violet-400/10">
                  <FiBookOpen className="text-violet-400" size={18} />
                </div>
                <h4 className="text-lg font-semibold">Publications</h4>
              </div>
              {publications.map((pub) => (
                <a
                  key={pub.title}
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="text-foreground font-medium group-hover:text-violet-400 transition-colors">
                    {pub.title}
                  </div>
                  <div className="text-sm text-muted mt-1">{pub.description}</div>
                </a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-2xl bg-card border border-card-border p-8 card-hover"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-amber-400/10">
                  <FiUsers className="text-amber-400" size={18} />
                </div>
                <h4 className="text-lg font-semibold">Leadership</h4>
              </div>
              <div className="space-y-4">
                {responsibilities.map((r) => (
                  <div key={r.title}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-foreground font-medium">{r.title}</div>
                      <span className="text-xs text-muted font-mono shrink-0">{r.period}</span>
                    </div>
                    <div className="text-sm text-muted mt-1">{r.description}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Achievements List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 rounded-2xl bg-card border border-card-border p-8 card-hover"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-emerald-400/10">
              <FiAward className="text-emerald-400" size={18} />
            </div>
            <h4 className="text-lg font-semibold">Honours & Achievements</h4>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {achievements.map((a, i) => (
              <motion.div
                key={a}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
                className="flex items-start gap-3 text-sm"
              >
                <span className="text-emerald-400 mt-0.5 shrink-0">&#10003;</span>
                <span className="text-muted">{a}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
