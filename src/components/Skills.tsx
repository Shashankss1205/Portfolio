"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/lib/data";

const categoryConfig: Record<string, { label: string; color: string }> = {
  languages: { label: "Languages", color: "from-cyan-400/20 to-cyan-400/5 border-cyan-400/20 text-cyan-300" },
  ml: { label: "ML & AI", color: "from-violet-400/20 to-violet-400/5 border-violet-400/20 text-violet-300" },
  tools: { label: "Tools & Platforms", color: "from-amber-400/20 to-amber-400/5 border-amber-400/20 text-amber-300" },
  areas: { label: "Domains", color: "from-emerald-400/20 to-emerald-400/5 border-emerald-400/20 text-emerald-300" },
};

function SkillCategory({
  categoryKey,
  items,
  index,
}: {
  categoryKey: string;
  items: string[];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const config = categoryConfig[categoryKey];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="rounded-2xl bg-card border border-card-border p-6 card-hover"
    >
      <h4 className="text-sm font-mono tracking-widest uppercase text-muted mb-4">
        {config.label}
      </h4>
      <div className="flex flex-wrap gap-2">
        {items.map((skill, i) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.3, delay: index * 0.1 + i * 0.03 }}
            className={`inline-block px-3 py-1.5 text-sm rounded-lg bg-gradient-to-b border ${config.color}`}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 relative">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-accent mb-3">
            Tech Stack
          </h2>
          <h3 className="text-3xl sm:text-5xl font-bold mb-12">
            Tools of the <span className="gradient-text">trade</span>
          </h3>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {Object.entries(skills).map(([key, items], i) => (
            <SkillCategory key={key} categoryKey={key} items={items} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
