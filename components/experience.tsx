"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Building2, Calendar, MapPin, ChevronRight } from "lucide-react";

const experiences = [
  {
    company: "CarDekho Group",
    role: "Software Development Engineer Intern",
    location: "Gurugram",
    period: "Feb 2026 - Present",
    current: true,
    highlights: [
      "Built an internal analytics automation platform integrating Google Analytics API and MySQL data sources to enable real-time business insights",
      "Designed backend services to fetch, filter, and process large-scale analytics datasets, reducing manual reporting effort by 70%",
      "Implemented dynamic frontend filtering system enabling custom query generation and automated API-driven data retrieval",
      "Developed secure database connectivity workflows using VPN and role-based access controls for enterprise datasets",
      "Optimized SQL queries and data pipelines improving dashboard response time by 40%",
    ],
    tech: ["Google Analytics API", "MySQL", "Node.js", "React", "SQL Optimization"],
  },
  {
    company: "GTET (Narayana Group of Institutions)",
    role: "Software Development Engineer Intern",
    location: "Remote",
    period: "May 2025 - July 2025",
    current: false,
    highlights: [
      "Designed and developed a secure online examination platform enabling students to take exams digitally with automated evaluation workflows",
      "Implemented role-based access system allowing students, mentors, and administrators to securely access exams, results, and performance analytics",
      "Built backend modules for exam scheduling, submission handling, and result generation, supporting 200+ students simultaneously",
      "Developed performance analytics dashboards enabling students to track scores and mentors to analyze cohort performance, reducing manual evaluation effort by 80%",
      "Optimized database queries and result processing pipelines, reducing result generation time by 50%",
    ],
    tech: ["React", "Node.js", "Express.js", "MySQL", "Firebase"],
  },
];

export function Experience() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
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
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">
            Where I&apos;ve Worked
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Building real-world solutions at leading companies, from analytics platforms to examination systems.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 md:mb-16 md:w-1/2 ${
                index % 2 === 0 ? "md:pr-12" : "md:pl-12 md:ml-auto"
              }`}
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
                className={`absolute top-8 w-4 h-4 rounded-full border-4 border-background ${
                  exp.current ? "bg-primary" : "bg-muted"
                } ${
                  index % 2 === 0
                    ? "-left-2 md:left-auto md:-right-2"
                    : "-left-2"
                } md:left-auto ${index % 2 === 0 ? "md:-right-2" : "md:-left-2"}`}
              />

              {/* Card */}
              <div
                className={`ml-6 md:ml-0 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 card-3d ${
                  exp.current ? "glow" : ""
                }`}
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 className="w-4 h-4 text-primary" />
                      <h3 className="font-bold text-lg">{exp.company}</h3>
                      {exp.current && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-primary/20 text-primary rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-primary font-medium">{exp.role}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-3 mb-4">
                  {exp.highlights.map((highlight, hIndex) => (
                    <motion.li
                      key={hIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: hIndex * 0.1 }}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <ChevronRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono rounded-full bg-secondary text-muted-foreground hover:text-primary transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
