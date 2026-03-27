"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Server, Layers, Brain, Wrench } from "lucide-react";

const skills = [
  {
    category: "Languages",
    icon: Code2,
    items: ["C++", "Python", "SQL", "JavaScript"],
  },
  {
    category: "Frontend",
    icon: Layers,
    items: ["React.js", "HTML", "CSS", "REST API Integration"],
  },
  {
    category: "Backend",
    icon: Server,
    items: ["Node.js", "Express.js", "API Development"],
  },
  {
    category: "Databases",
    icon: Database,
    items: ["MySQL", "SQLite", "Query Optimization"],
  },
  {
    category: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "Linux", "Firebase", "Postman"],
  },
  {
    category: "Concepts",
    icon: Brain,
    items: ["DSA", "OOP", "System Design", "DBMS"],
  },
];

export function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">
            Crafting Digital Experiences
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Software Engineering undergraduate at BIT Mesra with hands-on experience building scalable web applications, analytics platforms, and data-driven tools. Passionate about solving real-world engineering problems using clean, efficient, and scalable code.
          </p>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors group card-3d">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                    Birla Institute of Technology, Mesra
                  </h3>
                  <p className="text-muted-foreground text-sm mb-2">
                    B.Tech in Computer Science and Engineering
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-primary font-mono">CGPA: 7.5/10</span>
                    <span className="text-muted-foreground">Nov 2022 - Apr 2026</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors group card-3d">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-secondary text-muted-foreground">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                    Dolphin Public School, Muzaffarpur
                  </h3>
                  <p className="text-muted-foreground text-sm mb-2">
                    Higher Secondary Education (CBSE)
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-muted-foreground">Class XII: 75%</span>
                    <span className="text-muted-foreground">Class X: 92.6%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-xl font-semibold mb-8 text-center">Technical Skills</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5 card-3d"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <skill.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold">{skill.category}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-sm rounded-full bg-secondary text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-card to-primary/5 border border-border"
        >
          <h3 className="text-xl font-semibold mb-4">Notable Achievements</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              <span className="text-muted-foreground">
                Solved <span className="text-foreground font-medium">150+ DSA problems</span> across LeetCode and GeeksforGeeks
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              <span className="text-muted-foreground">
                <span className="text-foreground font-medium">Deloitte Data Analytics Certification</span> - Data interpretation and analytical problem solving
              </span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
